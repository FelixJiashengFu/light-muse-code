import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createEmbeddedHost } from '../lib/embedded-host.js'
import { createRenderer, findAll, loadClientBundle, textOf } from './mini-harness.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const CLIENT_PATH = join(HERE, '..', 'lib', 'client.js')
const route = name => `/plugins/dsh-muse-code/${name}`

function fixture(t) {
	const root = mkdtempSync(join(tmpdir(), 'muse-v080-'))
	const stateDir = join(root, 'state')
	const ws1 = join(root, 'project-a')
	const ws2 = join(root, 'project-b')
	const catalog = join(root, '.local', 'share', 'muse', 'model-catalog')
	const script = join(root, 'fake-muse.mjs')
	const bin = process.platform === 'win32' ? join(root, 'muse.cmd') : script
	for (const d of [stateDir, ws1, ws2, catalog]) mkdirSync(d, { recursive: true })
	writeFileSync(script, `#!/usr/bin/env node
if (process.argv[2] === '--version') { console.log('Muse Code 1.5.5 (1.5.5-test)'); process.exit(0) }
if (process.argv[2] === 'usage') { console.log(JSON.stringify({ ok: true })); process.exit(0) }
if (process.argv[2] === 'sessions') { console.log(JSON.stringify({ sessions: [{ sessionId: 'ses-1', name: 'demo' }] })); process.exit(0) }
process.exit(0)
`, { mode: 0o700 })
	if (bin !== script) writeFileSync(bin, `@echo off\r\n"${process.execPath}" "${script}" %*\r\n`)
	const env = { HOME: root, USERPROFILE: root, MUSE_BIN: bin, META_API_KEY: '' }
	const saved = { ...process.env }
	Object.assign(process.env, env)
	const hosts = []
	t.after(async () => {
		for (const h of hosts) await h.dispose()
		for (const k of Object.keys(env)) {
			if (saved[k] === undefined) delete process.env[k]
			else process.env[k] = saved[k]
		}
		rmSync(root, { recursive: true, force: true })
	})
	assert.equal(homedir(), root)
	return {
		root, stateDir, ws1, ws2, catalog,
		start(mode = 'antigravity') {
			const h = createEmbeddedHost({ stateDir, mode })
			hosts.push(h)
			return h
		}
	}
}

test('embedded host 持久化 recentWorkspaces、支持 reload-catalog 和 cli-info', async t => {
	const f = fixture(t)
	const host = f.start('antigravity')

	let st = await host.request(route('state'))
	assert.equal(st.ok, true)
	assert.equal(st.snapshot.budget.catalogOk, false)
	assert.deepEqual(st.snapshot.recentWorkspaces, [])

	writeFileSync(join(f.catalog, 'c.json'), JSON.stringify({
		rows: [{
			model_id: 'muse-ember-1.1',
			is_current: true,
			context_limit: 1007997,
			output_limit: 128000,
			cost: { input: '4', output: '20', cached: '0.2' },
			reasoning_effort_variants: [{ tier: 'low' }, { tier: 'high' }]
		}]
	}))
	const reloaded = await host.request(route('budget'), { action: 'reload-catalog' })
	assert.equal(reloaded.ok, true)
	assert.equal(reloaded.budget.catalogOk, true)
	assert.equal(reloaded.budget.models[0].cachedUsd, 0.2)
	assert.equal(reloaded.budget.models[0].isCurrent, true)
	assert.deepEqual(reloaded.budget.models[0].efforts, ['low', 'high'])
	assert.deepEqual(reloaded.budget.topSessions, [])
	assert.equal(reloaded.budget.sessionCount, 0)

	await host.request(route('workspace'), { path: f.ws1 })
	await host.request(route('workspace'), { path: f.ws2 })
	await host.request(route('workspace'), { path: f.ws1 })
	st = await host.request(route('state'))
	assert.deepEqual(st.snapshot.recentWorkspaces, [f.ws1, f.ws2])

	const cli = await host.request(route('cli-info'))
	assert.equal(cli.ok, true)
	assert.equal(cli.cli.version, '1.5.5')
	assert.deepEqual(cli.cli.allowance, { ok: true })
	assert.equal(cli.cli.runningSessions.length, 1)
})

test('Star opens the Muse Code repository only on user activation, using the host when embedded', () => {
	const { exports: client, internals } = loadClientBundle(CLIENT_PATH)
	const url = 'https://github.com/FelixJiashengFu/light-muse-code'
	const opens = []
	for (const props of [{}, { antigravity: { onOpenLink: href => opens.push(href) } }]) {
		const view = createRenderer(internals).mount(client.__test.Panel, props)
		const stars = findAll(view.tree, el => el.type === 'a' && el.props.className === 'mc-star')
		assert.equal(stars.length, 1)
		const link = stars[0].props
		assert.equal(link.href, url)
		assert.equal(link.target, '_blank')
		assert.equal(link.rel, 'noopener noreferrer')
		assert.match(link['aria-label'], /GitHub.*Star/)
		let prevented = false
		link.onClick?.({ preventDefault() { prevented = true } })
		assert.equal(prevented, Boolean(props.antigravity))
	}
	assert.deepEqual(opens, [url])
	const desktop = createRenderer(internals).mount(client.__test.Panel, { desktop: {} })
	assert.equal(findAll(desktop.tree, el => el.props?.className === 'mc-star').length, 0, 'desktop already has the project action in its rail')
})

test('Markdown 渲染支持标题/列表/表格/引用/安全链接/长代码折叠并阻止 XSS', () => {
	const { exports: clientExports, internals } = loadClientBundle(CLIENT_PATH)
	const { store, Panel } = clientExports.__test
	store.set({
		enabled: true,
		status: 'idle',
		session: { sessionId: 's1', modelId: 'm', providerId: 'meta', workspaceRoot: '/tmp', approvalMode: 'onRequest' },
		items: [{
			itemId: 'md1',
			kind: 'agentMessage',
			text: [
				'# 总结标题',
				'- 项目 A',
				'- 项目 B',
				'',
				'> 引用内容',
				'',
				'| 列1 | 列2 |',
				'| --- | --- |',
				'| 值1 | 值2 |',
				'',
				'安全 [官网](https://example.com) 危险 [XSS](javascript:alert(1)) <script>alert(1)</script>',
				'```js',
				...Array.from({ length: 32 }, (_, i) => `const line${i} = ${i}`),
				'```'
			].join('\n')
		}],
		approvals: [],
		questions: [],
		usage: { usedTokens: 50000, windowTokens: 100000, pressure: 'normal' },
		lastTurn: { turnId: 't1', durationMs: 3200, terminal: { status: 'completed' } },
		lastError: null,
		budget: null,
		host: { version: '1.5.5', platformFamily: 'darwin', sandbox: 'available', sandboxReason: null },
		disableSandbox: false
	})
	const handle = createRenderer(internals).mount(Panel, { sessionId: 's1' })
	assert.ok(findAll(handle.tree, el => el.type === 'h3' && textOf(el).includes('总结标题')).length)
	assert.ok(findAll(handle.tree, el => el.type === 'ul').length)
	assert.ok(findAll(handle.tree, el => el.type === 'blockquote').length)
	assert.ok(findAll(handle.tree, el => el.type === 'table').length)
	const [log] = findAll(handle.tree, el => el.props?.role === 'log')
	const links = findAll(log, el => el.type === 'a')
	assert.equal(links.length, 1, 'only https link rendered in the transcript')
	assert.match(links[0].props.href, /^https:\/\/example\.com\/?$/)
	assert.equal(findAll(handle.tree, el => el.type === 'script').length, 0)
	assert.ok(textOf(handle.tree).includes('javascript:alert(1)'))
	assert.ok(textOf(handle.tree).includes('展开'), 'long code block starts collapsed')
	assert.ok(textOf(handle.tree).includes('上轮 3.2s'), 'last turn duration rendered')
	assert.ok(textOf(handle.tree).includes('50%'), 'context usage percentage rendered')
})
