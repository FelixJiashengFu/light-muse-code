import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { createInterface } from 'node:readline'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..', '..', '..')
const SERVER_PATH = resolve(HERE, '..', 'dist', 'server.mjs')
const FAKE_MUSE = join(ROOT, 'test', 'fake-muse-serve.mjs')

function makeFixture(t, { cost = '0.01' } = {}) {
	const root = mkdtempSync(join(tmpdir(), 'light-muse-mcp-'))
	const dataDir = join(root, 'data')
	const workspace = join(root, 'project')
	const pidFile = join(root, 'fake.pid')
	const script = join(root, 'fake-muse.mjs')
	const bin = process.platform === 'win32' ? join(root, 'muse.cmd') : script
	const catalog = join(root, '.local', 'share', 'muse', 'model-catalog')
	for (const dir of [dataDir, workspace, catalog]) mkdirSync(dir, { recursive: true })
	writeFileSync(join(catalog, 'test.json'), JSON.stringify({
		rows: [
			{
				model_id: 'muse-spark-1.3-contributor',
				is_default: true,
				is_current: true,
				context_limit: 1007997,
				output_limit: 128000,
				cost: { input: '0.1', output: '0.2', cached: '0.01' },
				reasoning_effort_variants: [{ tier: 'low' }, { tier: 'high' }]
			}
		]
	}))
	writeFileSync(script, `#!/usr/bin/env node
import { writeFileSync } from 'node:fs'
if (process.argv[2] === '--version') { console.log('Muse Code 1.5.5 (1.5.5-test)'); process.exit(0) }
if (process.argv[2] === 'usage') { console.log(JSON.stringify({ tier: 'test', remaining: 1 })); process.exit(0) }
if (process.argv[2] === 'sessions') { console.log(JSON.stringify({ sessions: [] })); process.exit(0) }
writeFileSync(${JSON.stringify(pidFile)}, String(process.pid))
await import(${JSON.stringify(pathToFileURL(FAKE_MUSE).href)})
`, { mode: 0o700 })
	if (bin !== script) writeFileSync(bin, `@echo off\r\n"${process.execPath}" "${script}" %*\r\n`)

	const child = spawn(process.execPath, [SERVER_PATH, `--data-dir=${dataDir}`], {
		env: {
			...process.env,
			HOME: root,
			USERPROFILE: root,
			MUSE_BIN: bin,
			MUSE_FAKE_SERVE: '1',
			MUSE_FAKE_COST_USD: cost,
			MUSE_FAKE_MODEL_ID: 'muse-spark-1.3-contributor',
			META_API_KEY: ''
		},
		stdio: ['pipe', 'pipe', 'pipe']
	})
	let stderr = ''
	child.stderr.setEncoding('utf8')
	child.stderr.on('data', chunk => { stderr += chunk })

	const rl = createInterface({ input: child.stdout })
	const pending = new Map()
	let nextId = 1
	rl.on('line', line => {
		let frame
		try {
			frame = JSON.parse(line)
		} catch (err) {
			assert.fail(`Non-JSON line written to stdout: ${line} (${err.message})`)
		}
		const waiter = pending.get(frame.id)
		if (waiter) {
			pending.delete(frame.id)
			if (frame.error) waiter.reject(new Error(`${frame.error.code}: ${frame.error.message}`))
			else waiter.resolve(frame.result)
		}
	})

	const rpc = (method, params = {}) => new Promise((resolveRpc, rejectRpc) => {
		const id = nextId++
		pending.set(id, { resolve: resolveRpc, reject: rejectRpc })
		child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n')
	})
	const notify = (method, params = {}) => {
		child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n')
	}
	const callTool = (name, args = {}) => rpc('tools/call', { name, arguments: args })

	t.after(async () => {
		try { child.stdin.end() } catch { /* closed */ }
		await Promise.race([
			new Promise(res => child.once('close', res)),
			new Promise(res => setTimeout(() => { child.kill('SIGKILL'); res() }, 4000))
		])
		rl.close()
		rmSync(root, { recursive: true, force: true })
	})

	return {
		root, dataDir, workspace, pidFile, child,
		getStderr: () => stderr,
		rpc, notify, callTool
	}
}

test('MCP App 握手、单文件 UI 资源、entrypoints 与工具可见性完整', async t => {
	const f = makeFixture(t)
	const init = await f.rpc('initialize', {
		protocolVersion: '2025-06-18',
		capabilities: {},
		clientInfo: { name: 'test-client', version: '1.0.0' }
	})
	assert.equal(init.serverInfo.name, 'light-muse-code')
	assert.ok(init.capabilities.tools)
	assert.ok(init.capabilities.resources)
	f.notify('notifications/initialized')

	const resList = await f.rpc('resources/list')
	const appRes = resList.resources.find(r => r.uri === 'ui://light-muse-code/app.html')
	assert.ok(appRes, 'UI resource declared')
	assert.equal(appRes.mimeType, 'text/html;profile=mcp-app')

	const resRead = await f.rpc('resources/read', { uri: 'ui://light-muse-code/app.html' })
	const html = resRead.contents[0].text
	assert.ok(html.includes('<div id="root"></div>'))
	assert.ok(html.includes('https://github.com/FelixJiashengFu/light-muse-code'))
	assert.ok(html.includes('mc-star'))
	assert.ok(!/<script\s+src=/i.test(html), 'no external scripts allowed')
	assert.ok(Buffer.byteLength(html, 'utf8') < 10 * 1024 * 1024, 'under 10 MiB limit')

	const toolList = await f.rpc('tools/list')
	const byName = new Map(toolList.tools.map(tool => [tool.name, tool]))
	const openTool = byName.get('open_muse_code')
	assert.ok(openTool)
	assert.equal(openTool._meta?.ui?.resourceUri, 'ui://light-muse-code/app.html')
	const entrypoints = openTool._meta?.['com.google.antigravity/ui']?.entrypoints ?? []
	assert.ok(entrypoints.some(e => e.type === 'aux_pane' && e.hideFloatingComposer === true))
	assert.ok(entrypoints.some(e => e.type === 'global'))

	for (const modelTool of ['muse_open', 'muse_status', 'muse_prompt', 'muse_read', 'muse_interrupt', 'muse_sessions']) {
		assert.ok(byName.has(modelTool), `missing model tool ${modelTool}`)
		assert.notDeepEqual(byName.get(modelTool)._meta?.ui?.visibility, ['app'])
	}
	for (const forbidden of ['muse_approve', 'muse_answer', 'muse_reset_budget', 'muse_set_cap', 'muse_set_auth', 'muse_disable_sandbox']) {
		assert.equal(byName.has(forbidden), false, `security boundary violated: ${forbidden} exposed`)
	}
	for (const appTool of ['mc_request', 'mc_poll_events', 'mc_host_info', 'mc_export_markdown']) {
		assert.deepEqual(byName.get(appTool)?._meta?.ui?.visibility, ['app'], `${appTool} must be app-only`)
	}

	const opened = await f.callTool('open_muse_code', {})
	assert.equal(opened.isError, undefined)
	assert.equal(opened.structuredContent.enabled, false)
	assert.equal(existsSync(f.pidFile), false, 'server never auto-starts Muse on boot')

	const badGet = await f.callTool('mc_request', { method: 'GET', path: '/plugins/dsh-muse-code/secret' })
	assert.equal(badGet.structuredContent.ok, false)
	const badPost = await f.callTool('mc_request', { method: 'POST', path: '/plugins/dsh-muse-code/events', body: {} })
	assert.equal(badPost.structuredContent.ok, false)
	const bigPost = await f.callTool('mc_request', {
		method: 'POST',
		path: '/plugins/dsh-muse-code/prompt',
		body: { text: 'x'.repeat(70_000) }
	})
	assert.equal(bigPost.structuredContent.ok, false)
	assert.match(bigPost.structuredContent.error, /64 KiB/)
})

test('MCP App 实时长轮询、对话、等待完成、花费统计、CLI 诊断及退出回收', async t => {
	const f = makeFixture(t, { cost: '0.02' })
	await f.rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } })
	f.notify('notifications/initialized')

	const initPoll = await f.callTool('mc_poll_events', { sinceSeq: 0, timeoutMs: 1000 })
	assert.equal(initPoll.structuredContent.reset, true)
	assert.ok(initPoll.structuredContent.snapshot)
	const baseSeq = initPoll.structuredContent.seq

	const ws = await f.callTool('mc_request', {
		method: 'POST',
		path: '/plugins/dsh-muse-code/workspace',
		body: { path: f.workspace }
	})
	assert.equal(ws.structuredContent.ok, true)
	assert.deepEqual(ws.structuredContent.snapshot.recentWorkspaces, [f.workspace])

	const cliInfo = await f.callTool('mc_request', { method: 'GET', path: '/plugins/dsh-muse-code/cli-info' })
	assert.equal(cliInfo.structuredContent.ok, true)
	assert.equal(cliInfo.structuredContent.cli.version, '1.5.5')

	const started = await f.callTool('muse_open', {})
	assert.equal(started.isError, undefined, JSON.stringify(started))
	assert.ok(existsSync(f.pidFile), 'fake Muse child spawned')
	const childPid = Number(readFileSync(f.pidFile, 'utf8'))

	const prompted = await f.callTool('muse_prompt', { text: 'hello from antigravity' })
	assert.equal(prompted.isError, undefined, JSON.stringify(prompted))

	const read = await f.callTool('muse_read', { waitMs: 5000, limit: 20 })
	assert.equal(read.isError, undefined)
	assert.ok(read.content[0].text.includes('hello from antigravity') || read.structuredContent.status !== 'running')

	const eventsPoll = await f.callTool('mc_poll_events', { sinceSeq: baseSeq, timeoutMs: 1500 })
	assert.equal(eventsPoll.structuredContent.reset, false)
	assert.ok(eventsPoll.structuredContent.events.length > 0, 'real-time events captured')

	const status = await f.callTool('muse_status', {})
	assert.equal(status.structuredContent.budget.spentUsd, 0.02)
	assert.equal(status.structuredContent.budget.sessionCount, 1)
	assert.equal(status.structuredContent.budget.topSessions[0].spentUsd, 0.02)
	assert.equal(status.structuredContent.cliVersion, '1.5.5')

	const exp = await f.callTool('mc_export_markdown', {
		title: '导出测试',
		messages: [{ kind: 'userMessage', text: 'hi' }, { kind: 'agentMessage', text: 'world' }]
	})
	assert.match(exp.structuredContent.markdown, /# 导出测试/)
	assert.match(exp.structuredContent.filename, /\.md$/)

	const reload = await f.callTool('mc_request', {
		method: 'POST',
		path: '/plugins/dsh-muse-code/budget',
		body: { action: 'reload-catalog' }
	})
	assert.equal(reload.structuredContent.ok, true)
	assert.equal(reload.structuredContent.budget.catalogOk, true)

	// Closing stdin must terminate the spawned child cleanly (no orphan PID).
	f.child.stdin.end()
	await new Promise(res => f.child.once('close', res))
	await new Promise(res => setTimeout(res, 250))
	let alive = true
	try { process.kill(childPid, 0) } catch { alive = false }
	assert.equal(alive, false, `orphan Muse child ${childPid} must be reaped`)
})

test('MCP App 并发长轮询即时唤醒与超限强制停机锁定', async t => {
	const f = makeFixture(t, { cost: '9.99' })
	await f.rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } })
	f.notify('notifications/initialized')

	const initial = await f.callTool('mc_poll_events', { sinceSeq: 0, timeoutMs: 1000 })
	const startSeq = initial.structuredContent.seq

	// Start long-poll BEFORE mutating workspace; it must wake up promptly on snapshot.
	const startedAt = Date.now()
	const pollPromise = f.callTool('mc_poll_events', { sinceSeq: startSeq, timeoutMs: 8000 })
	await new Promise(res => setTimeout(res, 60))
	const ws = await f.callTool('mc_request', {
		method: 'POST',
		path: '/plugins/dsh-muse-code/workspace',
		body: { path: f.workspace }
	})
	assert.equal(ws.structuredContent.ok, true)
	const pollRes = await pollPromise
	const elapsed = Date.now() - startedAt
	assert.equal(pollRes.structuredContent.reset, false)
	assert.ok(pollRes.structuredContent.events.some(e => e.type === 'snapshot'), 'long-poll received snapshot event')
	assert.ok(elapsed < 2000, `long-poll should wake promptly, took ${elapsed}ms`)

	const opened = await f.callTool('muse_open', {})
	assert.equal(opened.isError, undefined, JSON.stringify(opened))
	const childPid = Number(readFileSync(f.pidFile, 'utf8'))

	const prompted = await f.callTool('muse_prompt', { text: 'burn budget' })
	assert.equal(prompted.isError, undefined, JSON.stringify(prompted))

	// Wait until the spend guard locks and shuts down the session.
	let locked = false
	for (let i = 0; i < 40; i++) {
		const status = await f.callTool('muse_status', {})
		if (status.structuredContent?.budget?.locked === true && status.structuredContent?.enabled === false) {
			locked = true
			break
		}
		await new Promise(res => setTimeout(res, 100))
	}
	assert.equal(locked, true, 'spend guard must lock and turn off session after breaching $10 cap')

	// Give the terminated child a moment to reap, then confirm PID is gone.
	let alive = true
	for (let i = 0; i < 20; i++) {
		try { process.kill(childPid, 0) } catch { alive = false; break }
		await new Promise(res => setTimeout(res, 100))
	}
	assert.equal(alive, false, `Muse child ${childPid} must be terminated on spend lock`)

	const refused = await f.callTool('muse_prompt', { text: 'should be blocked' })
	assert.equal(refused.isError, true, 'follow-up prompt must be refused while locked')
})
