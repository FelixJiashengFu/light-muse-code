/** The Harness contract: who may call the routes, where tools run, and where Muse opens. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'

import { apply } from '../lib/index.js'

const base = '/plugins/dsh-muse-code'

async function mount(t, services = {}) {
	const root = mkdtempSync(join(tmpdir(), 'muse-plugin-'))
	const saved = { HOME: process.env.HOME, USERPROFILE: process.env.USERPROFILE }
	process.env.HOME = process.env.USERPROFILE = root
	assert.equal(homedir(), root, 'never touch the real state or ledger')
	const routes = new Map()
	const tools = new Map()
	const disposers = []
	const webServer = { register({ path, handler }) { routes.set(path, handler); return () => routes.delete(path) } }
	const ctx = {
		webServer,
		tools: { register(tool) { tools.set(tool.name, tool); return () => tools.delete(tool.name) } },
		get: name => ({ webServer, ...services })[name],
		inject: (_names, run) => run(ctx),
		effect(setup) {
			const cleanup = setup()
			if (typeof cleanup === 'function') disposers.push(cleanup)
		}
	}
	t.after(async () => {
		for (const dispose of disposers.reverse()) await dispose()
		for (const [key, value] of Object.entries(saved)) {
			if (value === undefined) delete process.env[key]
			else process.env[key] = value
		}
		rmSync(root, { recursive: true, force: true })
	})
	await apply(ctx, {})

	async function call(path, { method = 'GET', body, peer } = {}) {
		const req = Object.assign(Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))]), {
			method, socket: { remoteAddress: '127.0.0.1' },
			headers: { 'content-type': 'application/json', 'x-muse-code': '1' }
		})
		const res = {
			headersSent: false,
			writeHead(status) { this.status = status; return this },
			setHeader() {}, on() {}, write() { return true },
			end(text) { this.body = text }
		}
		await routes.get(base + path)(req, res, peer)
		return { status: res.status ?? res.statusCode, body: JSON.parse(res.body) }
	}
	return { call, routes, tools }
}

test('共享会话的访客不能读取或操作 Muse，本人和桌面版不受影响', async t => {
	const { call, routes } = await mount(t)
	for (const peer of [{ principal: { kind: 'viewer' } }, {}, null]) {
		for (const path of routes.keys()) {
			const name = path.slice(base.length)
			for (const method of ['GET', 'POST']) {
				const reply = await call(name, { method, body: method === 'POST' ? {} : undefined, peer })
				assert.equal(reply.status, 403, method + ' ' + name)
				assert.match(reply.body.error, /owner/)
			}
		}
	}
	assert.equal((await call('/state', { peer: { principal: { kind: 'owner' } } })).status, 200)
	assert.equal((await call('/state')).status, 200)
})

test('所有聊天工具都声明 host: independent，远程执行主机上的会话也能调用', async t => {
	const { tools } = await mount(t)
	assert.deepEqual([...tools.keys()].sort(), ['muse_interrupt', 'muse_open', 'muse_prompt', 'muse_read', 'muse_status'])
	for (const tool of tools.values()) assert.equal(tool.host, 'independent', tool.name)
})

test('没有指定会话时使用 DSH 的默认目录，不调用需要会话参数的 get()', async t => {
	const workingDirectory = {
		defaultDirectory: join(tmpdir(), 'dsh-default'),
		get() { throw new Error('get() needs a session') }
	}
	const { tools } = await mount(t, { workingDirectory })
	const { text } = await tools.get('muse_status').execute({}, {})
	assert.ok(text.includes('工作区: ' + workingDirectory.defaultDirectory), text)
})

test('关闭状态下可以清除推理档位', async t => {
	const { call } = await mount(t)
	const effort = async value => {
		const reply = await call('/effort', { method: 'POST', body: { effort: value } })
		assert.equal(reply.status, 200, reply.body.error)
		return reply.body.snapshot.effortPref
	}
	assert.equal(await effort('high'), 'high')
	assert.equal(await effort(''), null)
})

test('插件声明了支持的 DSH 版本', () => {
	const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
	assert.match(manifest.engines.dsh, /^>=\d+\.\d+\.\d+\S* <\d+\.\d+\.\d+-0$/)
})

test('原生会话只允许本人操作，必须核对项目、当前会话编号和明确确认', async t => {
	const { call, tools, routes } = await mount(t)
	assert.ok(routes.has(base + '/sessions'))
	const owner = { principal: { kind: 'owner' } }
	const send = (body, peer = owner) => call('/sessions', { method: 'POST', body, peer })
	assert.equal((await call('/sessions', { method: 'POST', body: { action: 'list' } })).status, 403)
	assert.equal((await send({ action: 'list' }, { principal: { kind: 'viewer' } })).status, 403)
	assert.equal((await call('/sessions', { peer: owner })).status, 405)
	await call('/workspace', { method: 'POST', body: { path: tmpdir() }, peer: owner })
	const body = { workspace: tmpdir(), action: 'resume', id: '01a2b9eb-b4b8-76d1-860e-f66f46941239', providerId: 'meta', expectedSessionId: null }
	assert.equal((await send(body)).status, 400)
	assert.equal((await send({ ...body, confirm: 'true' })).status, 400)
	assert.equal((await send({ ...body, confirm: true, workspace: 'elsewhere' })).status, 400)
	assert.equal((await send({ ...body, confirm: true, expectedSessionId: 'old' })).status, 400)
	assert.equal((await send({ ...body, action: 'preview', id: 'wrong' })).status, 400)
	assert.equal((await send({ ...body, action: 'preview', providerId: 'other' })).status, 400)
	assert.equal((await send({ ...body, action: 'launch' })).status, 400)
	assert.equal(tools.has('muse_resume'), false)
})

test('项目记录仅本人可用，拒绝匿名、未选项目和无会话的保存请求', async t => {
	const { call, routes } = await mount(t)
	assert.equal(routes.has(base + '/history'), true)
	const peer = { principal: { kind: 'owner' } }
	const body = { action: 'list', workspace: tmpdir() }
	assert.equal((await call('/history', { method: 'POST', body })).status, 403)
	assert.equal((await call('/history', { method: 'POST', body, peer })).status, 400)
	assert.equal((await call('/workspace', { method: 'POST', body: { path: tmpdir() }, peer })).status, 200)
	assert.deepEqual((await call('/history', { method: 'POST', body, peer })).body.entries, [])
	assert.equal((await call('/history', { method: 'POST', body: { ...body, action: 'save' }, peer })).status, 400)
})
