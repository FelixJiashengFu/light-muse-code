// Opt-in, offline acceptance test: run with `npm run test:resume`. Uses the real
// installed Muse binary with its echo provider in a disposable home. The
// original writer exits before a desktop host even exists. No account needed.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { homedir, tmpdir } from 'node:os'
import { setTimeout as sleep } from 'node:timers/promises'
import { MspConnection, uuidv7 } from '../lib/msp.js'
import { resolveDesktopLaunch, createDesktopHost } from '../desktop/host.mjs'

const route = path => '/plugins/dsh-muse-code/' + path

test('真实 Muse · 退出原进程后恢复原 ID，继续回合，再次重启并读取两轮历史', { timeout: 300_000 }, async t => {
	const plan = resolveDesktopLaunch()
	assert.equal(plan?.kind, 'binary', 'Install Muse CLI or point MUSE_BIN to its native executable')
	const root = mkdtempSync(join(tmpdir(), 'muse-resume-'))
	const workspace = join(root, 'workspace 中文')
	const stateDir = join(root, 'state')
	const catalog = join(root, '.local/share/muse/model-catalog')
	const original = { ...process.env }
	const keep = new Set('systemroot windir systemdrive programfiles programfiles(x86) programdata path comspec pathext processor_architecture os userdomain username number_of_processors lang lc_all'.split(' '))
	for (const key in process.env) if (!keep.has(key.toLowerCase())) delete process.env[key]
	Object.assign(process.env, {
		HOME: root, USERPROFILE: root, MUSE_HOME: join(root, '.muse'), MUSE_BIN: plan.argv[0],
		APPDATA: join(root, 'AppData/Roaming'), LOCALAPPDATA: join(root, 'AppData/Local'),
		TMPDIR: join(root, 'tmp'), TEMP: join(root, 'tmp'), TMP: join(root, 'tmp')
	})
	let child, host, writer
	t.after(async () => {
		await host?.dispose()
		if (child?.exitCode === null) await writer.stop()
		for (const key in process.env) if (!(key in original)) delete process.env[key]
		Object.assign(process.env, original)
		rmSync(root, { recursive: true, force: true, maxRetries: 4 })
	})
	assert.equal(homedir(), root)
	for (const dir of [workspace, catalog, process.env.APPDATA, process.env.LOCALAPPDATA, process.env.MUSE_HOME, process.env.TMP]) {
		mkdirSync(dir, { recursive: true })
	}
	writeFileSync(join(catalog, 'echo.json'), JSON.stringify({ rows: [
		{ model_id: 'echo', is_default: true, cost: { input: '0', output: '0' } }
	] }))
	let completed
	const done = new Promise(resolve => { completed = resolve })
	writer = new MspConnection({
		argv: [...plan.argv, '--provider', 'echo', '--trust-workspace'], cwd: workspace,
		spawn: ({ argv, cwd }) => {
			child = spawn(argv[0], argv.slice(1), { cwd, windowsHide: true, stdio: 'pipe' })
			child.stdin.on('error', () => {})
			return {
				stdin: child.stdin, stdout: child.stdout, stderr: child.stderr,
				done: new Promise(resolve => child.on('close', exitCode => resolve({ exitCode }))),
				terminate() { child.kill() }
			}
		},
		onNotification(method, payload) { if (method === 'turn/completed') completed(payload) }
	})
	const init = await writer.connect()
	assert.ok(resolve(init.museHome).startsWith(root), 'Muse must use the disposable test home')
	assert.notEqual(init.sessionDurability, 'ephemeral')
	const { session } = await writer.request('session/start', { workspaceRoot: workspace, commandId: uuidv7(), approvalMode: 'onRequest' })
	assert.equal(session.providerId, 'echo')
	const id = session.sessionId
	const first = 'first-' + uuidv7()
	const second = 'second-' + uuidv7()
	await writer.request('turn/start', { commandId: uuidv7(), sessionId: id, input: [{ type: 'text', text: first }] })
	assert.equal((await done).terminal, 'completed')
	await writer.stop()
	await writer.handle.done
	assert.equal(child.exitCode !== null || !!child.signalCode, true)
	t.diagnostic('Original echo writer exited. Muse ' + init.serverInfo.version + ', MSP ' + init.schema.version)

	const call = async (path, body) => {
		const r = await host.request(route(path), body)
		assert.equal(r.ok, true, path + ' ' + (r.error ?? ''))
		return r
	}
	const open = async () => {
		host = createDesktopHost({ stateDir, workspace })
		assert.equal((await call('state')).snapshot.enabled, false)
		const listed = await call('sessions', { action: 'list', workspace })
		const picked = listed.sessions.find(s => s.id === id)
		assert.ok(picked, 'the original session should be listed without a Muse Code local copy')
		assert.equal(picked.providerId, 'echo')
		const target = { workspace, id, providerId: picked.providerId }
		const preview = await call('sessions', { ...target, action: 'preview' })
		assert.ok(preview.entry.messages.some(m => m.text === first))
		assert.equal((await call('state')).snapshot.enabled, false)
		const { snapshot } = await call('sessions', { ...target, action: 'resume', confirm: true, expectedSessionId: null })
		assert.equal(snapshot.session.sessionId, id)
		assert.equal(snapshot.session.providerId, 'echo')
		assert.equal(snapshot.session.resumed, true)
		return snapshot
	}
	const before = await open()
	assert.equal(before.session.turnCount, 1)
	assert.equal(before.items.filter(m => m.text === first).length, 1)
	assert.ok(before.items.some(m => m.text === 'echo: ' + first))
	await call('prompt', { text: second })
	for (let i = 0; i < 500; i++) {
		const { snapshot } = await call('state')
		if (snapshot.status === 'idle' && snapshot.items.some(m => m.text === 'echo: ' + second)) break
		await sleep(80)
	}
	await host.dispose()
	const after = await open()
	assert.equal(after.session.turnCount, 2)
	assert.deepEqual(after.items.filter(m => m.kind === 'userMessage').map(m => m.text), [first, second])
	assert.deepEqual(after.items.filter(m => m.kind === 'agentMessage').map(m => m.text), ['echo: ' + first, 'echo: ' + second])
	assert.equal(after.budget.spentUsd, 0)
	t.diagnostic('Original session ID unchanged across two cold resumes. Two exact user messages and two echo replies.')
})
