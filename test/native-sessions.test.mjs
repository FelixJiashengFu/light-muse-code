import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PassThrough } from 'node:stream'
import { createHash } from 'node:crypto'
import { MuseController } from '../lib/controller.js'
import { SpendGuard } from '../lib/budget.js'

const id = '01a2b9eb-b4b8-76d1-860e-f66f46941239'
const other = '01a2b9eb-b4b8-76d1-860e-f66f46941231'
const modelId = 'standard'

function fixture(t, overrides = {}) {
	const workspace = mkdtempSync(join(tmpdir(), 'Muse 项目 '))
	const catalogDir = join(workspace, 'catalog')
	mkdirSync(catalogDir)
	writeFileSync(join(catalogDir, 'catalog.json'), JSON.stringify({ rows: [
		{ model_id: 'standard', cost: { input: '1', output: '2' }, is_default: true },
		{ model_id: 'costly', cost: { input: '50', output: '200' } }
	] }))
	const budget = new SpendGuard({ catalogDir, stateFile: join(workspace, 'ledger.json') })
	const session = {
		sessionId: id, workspaceRoot: workspace, kind: 'root', title: '旧的工作',
		providerId: 'meta', modelId, status: 'notLoaded', turnCount: 3, activeTurnId: null,
		updatedAt: '2026-12-21T11:00:00.000Z', path: 'internal.jsonl'
	}
	const items = [
		{ itemId: 'user', kind: 'userMessage', text: '原始提问' },
		{ itemId: 'tool', kind: 'toolCall', tool: 'shell', visibleOutput: '工作区检查通过' },
		{ itemId: 'thought', kind: 'reasoning', text: '不进入预览' },
		{ itemId: 'reply', kind: 'agentMessage', text: '原始回复' },
		{ itemId: 'child', kind: 'subagent', usage: { inputTokens: 3_000_000 } }
	]
	const history = { mode: 'snapshot', snapshot: { viewCursor: 'head', state: {
		items, reasoningEffort: { reasoningEffort: 'high' }, contextUsage: { usedTokens: 350, windowTokens: 5000 },
		tokenUsage: { promptTokens: 5_000_000, outputTokens: 0, cost: { usd: 27 } },
		approvalMode: { mode: 'onRequest' }, turnCount: 3
	} } }
	const opened = {
		session: { ...session, status: 'idle' }, history, viewCursor: 'head',
		lastTurn: { turnId: 'previous-turn', terminal: 'completed' }, pendingRequests: []
	}
	const calls = [], events = [], children = []
	const behavior = {
		initialize: () => ({ schema: { version: 1 }, sessionDurability: 'durable' }),
		'session/start': () => ({ session: { ...session, sessionId: other, status: 'idle' }, viewCursor: 'new' }),
		'session/list': () => ({ sessions: [session], nextCursor: null }),
		'session/read': () => ({ ...opened, session }),
		'session/resume': () => opened,
		'approval/listPending': () => ({ approvals: [], userInputs: [] }),
		'turn/start': () => ({ turnId: 'continued' }),
		'session/leave': () => ({}), ...overrides
	}
	function spawn(spec) {
		const stdin = new PassThrough(), stdout = new PassThrough(), stderr = new PassThrough()
		let finish
		const done = new Promise(r => { finish = r })
		const send = obj => stdout.write(JSON.stringify({ jsonrpc: '2.0', ...obj }) + '\n')
		const child = {
			spec, stdin, stdout, stderr, done, closed: false,
			terminate() { this.closed = true; finish({ exitCode: 0 }) },
			emit(method, params) { send({ method, params: { sessionId: id, ...params } }) }
		}
		stdin.on('end', () => child.terminate())
		stdin.on('data', chunk => {
			const frame = JSON.parse(chunk.toString())
			if (!frame.method) return
			calls.push(frame)
			if (frame.id === undefined) return
			Promise.resolve().then(() => behavior[frame.method]?.(frame.params, child))
				.then(result => {
					send({ id: frame.id, result })
					if (frame.method === 'session/resume') child.afterReply?.()
				}, error => send({ id: frame.id, error }))
		})
		children.push(child)
		return child
	}
	const controller = new MuseController({
		spawn, budget, launch: { argv: ['muse', 'serve'] }, resolveWorkspace: () => workspace,
		emit: event => events.push(event), effort: 'low'
	})
	controller.workspaceOverride = workspace
	t.after(async () => {
		await controller.stop()
		rmSync(workspace, { recursive: true, force: true })
	})
	const ask = (action, params = {}) => controller.browseSessions({ action, workspace, ...params })
	const resume = () => controller.resume({ id, workspace, providerId: 'meta' })
	return { controller, session, opened, items, children, calls, behavior, events, budget, workspace, ask, resume }
}

test('原生目录按当前项目和根会话过滤，支持翻页和 v0.6 摘要匹配，不启动会话', async t => {
	const f = fixture(t)
	f.behavior['session/list'] = () => ({ sessions: [
		f.session, { ...f.session, sessionId: other, workspaceRoot: tmpdir() },
		{ ...f.session, sessionId: other, kind: 'subagent' }, { ...f.session, sessionId: '../bad' }
	], nextCursor: 'page-2' })
	const page = await f.ask('list', { cursor: 'page-1' })
	assert.equal(page.sessions.length, 1)
	assert.equal(page.sessions[0].id, id)
	assert.equal(page.sessions[0].title, '旧的工作')
	assert.equal(page.sessions[0].recordId, createHash('sha256').update(id).digest('hex'))
	assert.ok(!JSON.stringify(page).includes('internal.jsonl'))
	assert.equal(page.nextCursor, 'page-2')
	const query = f.calls.find(c => c.method === 'session/list').params
	assert.equal(query.workspaceRoot, f.workspace)
	assert.equal(query.cursor, 'page-1')
	assert.ok(f.children[0].closed)
	assert.ok(!f.children[0].spec.argv.includes('--trust-workspace'))
	assert.equal(f.controller.enabled, false)
	const detail = await f.ask('preview', { id, providerId: 'meta' })
	assert.deepEqual(detail.entry.messages.map(item => item.text), ['原始提问', '原始回复'])
	assert.equal(f.calls.find(c => c.method === 'session/read').params.excludeItems, false)
	assert.equal(f.calls.some(c => ['session/start', 'session/resume', 'turn/start'].includes(c.method)), false)
	assert.equal(f.events.length, 0)
})

test('CLI 目录省略已加载的会话时，首页仍标出当前会话并同步回合数', async t => {
	const f = fixture(t)
	await f.resume()
	const live = f.children[0]
	live.emit('turn/started', { turnId: 'next' })
	live.emit('turn/completed', { turnId: 'next', terminal: 'completed' })
	live.emit('turn/completed', { turnId: 'next', terminal: 'completed' })
	f.behavior['session/list'] = () => ({ sessions: [{ ...f.session, sessionId: other }] })
	const page = await f.ask('list')
	assert.deepEqual(page.sessions.map(s => s.id), [id, other])
	assert.equal(page.sessions[0].turnCount, 4)
	assert.equal(f.controller.snapshot().session.turnCount, 4)
	const next = await f.ask('list', { cursor: 'page-2' })
	assert.deepEqual(next.sessions.map(s => s.id), [other])
	f.behavior['session/list'] = () => ({ sessions: [f.session] })
	assert.equal((await f.ask('list')).sessions.length, 1)
})

test('原会话目录不可用、没有价格表或宿主只在内存中运行时停止恢复', async t => {
	const f = fixture(t)
	f.behavior.initialize = () => ({ sessionDurability: 'ephemeral' })
	await assert.rejects(f.resume(), /持久化/)
	f.behavior.initialize = () => ({ sessionDurability: 'durable' })
	rmSync(join(f.workspace, 'catalog', 'catalog.json'))
	f.budget.reloadCatalog()
	await assert.rejects(f.resume(), /模型价格目录/)
	assert.equal(f.calls.some(c => c.method === 'session/resume'), false)
	assert.equal(f.budget.locked, false)
})

test('Meta 宿主返回 muse 提供方别名时可以恢复，命令行仍传 meta', async t => {
	const f = fixture(t)
	f.session.providerId = 'muse'
	const listed = await f.ask('list')
	assert.equal(listed.sessions[0]?.providerId, 'muse')
	await f.ask('preview', { id, providerId: 'muse' })
	const state = await f.controller.resume({ workspace: f.workspace, id, providerId: 'muse' })
	assert.equal(state.session.sessionId, id)
	for (const child of f.children) {
		const args = child.spec.argv
		assert.equal(args[args.indexOf('--provider') + 1], 'meta')
	}
})

test('快照末尾的回合再次到达时，不重复记账或触发自动保存', async t => {
	const f = fixture(t)
	await f.resume()
	const live = f.children.at(-1)
	live.emit('turn/completed', { turnId: 'previous-turn', terminal: 'completed', usage: { promptTokens: 2_000_000 } })
	assert.equal(f.budget.spentUsd, 0)
	assert.equal(f.events.filter(e => e.type === 'turn').length, 0)
	live.emit('session/tokenUsage', { cumulative: { promptTokens: 5_100_000, outputTokens: 0, cost: { usd: 27.4 } } })
	assert.equal(f.budget.spentUsd, 0.4)
	f.budget.reset()
	live.emit('session/tokenUsage', { cumulative: { promptTokens: 5_300_000, outputTokens: 0, cost: { usd: 27.5 } } })
	assert.equal(f.budget.spentUsd, 0.2)
})

test('读取待办失败和重放期关闭均不销毁当前会话', async t => {
	const f = fixture(t)
	await f.controller.start()
	f.opened.pendingRequests = [{ kind: 'approval', approvalId: 'unknown' }]
	f.behavior['approval/listPending'] = () => { throw { code: -32000, message: 'pending read failed' } }
	await assert.rejects(f.resume(), /pending read failed/)
	assert.equal(f.controller.session.sessionId, other)
	f.opened.pendingRequests = []
	f.behavior['session/resume'] = (_, child) => {
		child.afterReply = () => child.emit('session/closed', {})
		return f.opened
	}
	await assert.rejects(f.resume(), /关闭/)
	assert.equal(f.controller.session.sessionId, other)
	assert.equal(f.children[0].closed, false)
})

test('新连接在恢复期间积压异常多的事件时放弃这次切换，保持原会话可用', async t => {
	const f = fixture(t)
	await f.controller.start()
	f.behavior['session/resume'] = (_, child) => {
		child.afterReply = () => {
			for (let i = 0; i < 2050; ++i) child.emit('item/delta', { itemId: 'reply', field: 'text', delta: '.' })
		}
		return f.opened
	}
	await assert.rejects(f.resume(), /事件过多/)
	assert.equal(f.controller.session.sessionId, other)
	assert.equal(f.children[0].closed, false)
	assert.equal(f.children.at(-1).closed, true)
})

test('恢复原生快照不重发任务，保留模型、待办、上下文和原 ID，后续消息只发新文本', async t => {
	const f = fixture(t)
	f.opened.pendingRequests = [{ kind: 'approval', approvalId: 'a' }, { kind: 'userInput', userInputId: 'q' }]
	f.behavior['approval/listPending'] = () => ({ approvals: [{ approvalId: 'a', toolName: 'shell' }], userInputs: [{ userInputId: 'q', questions: [] }] })
	f.behavior['session/resume'] = (_, child) => {
		child.afterReply = () => {
			child.emit('item/delta', { itemId: 'reply', field: 'text', delta: ' · 新增' })
			child.emit('approval/requested', { approvalId: 'a', toolName: 'shell' })
			child.emit('item/completed', { sessionId: other, item: { itemId: 'other', text: '不能混入' } })
		}
		return f.opened
	}
	const snap = await f.resume()
	assert.equal(snap.session.sessionId, id)
	assert.equal(snap.session.resumed, true)
	assert.equal(snap.session.modelId, modelId)
	assert.equal(snap.session.turnCount, 3)
	assert.equal(snap.session.reasoningEffort, 'high')
	assert.equal(snap.session.approvalMode, 'onRequest')
	assert.equal(snap.usage.usedTokens, 350)
	assert.equal(snap.lastTurn.turnId, 'previous-turn')
	assert.equal(snap.approvals.length, 1)
	assert.equal(snap.questions.length, 1)
	assert.equal(snap.items.length, 5)
	assert.ok(f.controller.transcriptText().includes('原始回复 · 新增'))
	assert.deepEqual(f.calls.filter(c => ['turn/start','session/start','session/setReasoningEffort','approval/decide'].includes(c.method)), [])
	const wire = f.calls.find(c => c.method === 'session/resume').params
	assert.equal(wire.sessionId, id)
	assert.equal(wire.history, 'snapshot')
	assert.match(wire.commandId, /^[a-f0-9-]{14}7/)
	assert.equal(f.budget.spentUsd, 0)
	const connection = f.children.at(-1)
	connection.emit('session/tokenUsage', { cumulative: { promptTokens: 5_100_000, outputTokens: 0, cost: { usd: 27.3 } } })
	connection.emit('item/updated', { item: f.items.at(-1) })
	assert.equal(f.budget.spentUsd, .3)
	connection.emit('approval/resolved', { approvalId: 'a' })
	connection.emit('userInput/settled', { userInputId: 'q' })
	await f.controller.prompt('新的一轮')
	const sent = f.calls.filter(c => c.method === 'turn/start')
	assert.equal(sent.length, 1)
	assert.equal(sent[0].params.sessionId, id)
	assert.deepEqual(sent[0].params.input, [{ type: 'text', text: '新的一轮' }])
})

test('恢复失败保留原会话和预算，绝不静默另开会话', async t => {
	const f = fixture(t)
	await f.controller.start()
	const first = f.children[0]
	first.emit('item/completed', { sessionId: other, item: { itemId: 'old', text: '原会话仍在', kind: 'userMessage' } })
	const before = f.controller.snapshot()
	for (const [error, pattern] of [
		[{ code: -32601, message: 'method not found' }, /升级|版本/],
		[{ code: -32030, message: 'runtime_busy' }, /占用|运行/],
		[{ code: -32603, message: 'permission profile unavailable' }, /权限/]
	]) {
		f.behavior['session/resume'] = () => { throw error }
		await assert.rejects(f.resume(), pattern)
		assert.equal(first.closed, false)
		assert.equal(f.children.at(-1).closed, true)
		assert.equal(f.controller.session.sessionId, other)
		assert.deepEqual(f.controller.snapshot(), before)
	}
	assert.equal(f.calls.filter(c => c.method === 'session/start').length, 1)
})

test('跨项目、子会话、被占用、无价格、额度不足及 ID 不匹配均不接管', async t => {
	const f = fixture(t)
	for (const [patch, pattern] of [
		[{ sessionId: other }, /编号|匹配/], [{ workspaceRoot: tmpdir() }, /项目/],
		[{ kind: 'subagent' }, /子会话|主会话/], [{ status: 'running' }, /运行|占用/],
		[{ modelId: 'costly' }, /预留|上限/], [{ providerId: 'echo' }, /提供方|来源/]
	]) {
		f.behavior['session/read'] = () => ({ session: { ...f.session, ...patch } })
		await assert.rejects(f.resume(), pattern)
		assert.equal(f.controller.enabled, false)
		assert.equal(f.budget.locked, false)
	}
	assert.equal(f.calls.some(c => c.method === 'session/resume'), false)
	f.behavior['session/read'] = () => ({ session: f.session })
	f.behavior['session/resume'] = () => ({ ...f.opened, session: { ...f.session, sessionId: other } })
	await assert.rejects(f.resume(), /编号|匹配/)
	assert.equal(f.controller.enabled, false)
	assert.equal(f.children.every(c => c.closed), true)
	f.budget.lock('manual')
	const before = f.children.length
	await assert.rejects(f.resume(), /锁定|上限/)
	assert.equal(f.children.length, before)
})

test('空闲切换成功后回收旧进程，忙碌及已有待办时拒绝替换', async t => {
	const f = fixture(t)
	await f.controller.start()
	const first = f.children[0]
	first.emit('turn/started', { sessionId: other, turnId: 'live' })
	await assert.rejects(f.resume(), /回合|运行/)
	first.emit('turn/completed', { sessionId: other, turnId: 'live', terminal: 'completed' })
	first.emit('approval/requested', { sessionId: other, approvalId: 'pending' })
	await assert.rejects(f.resume(), /审批|待办/)
	first.emit('approval/resolved', { sessionId: other, approvalId: 'pending' })
	assert.equal(f.children.length, 1)
	f.opened.history = { mode: 'inline', items: f.items }
	const snap = await f.resume()
	assert.equal(snap.items.length, 5)
	assert.equal(snap.session.sessionId, id)
	assert.equal(first.closed, true)
	first.emit('session/closed', { sessionId: other })
	assert.equal(f.controller.enabled, true)
})

test('首尾校验阻止陈旧的恢复覆盖当前会话', async t => {
	const f = fixture(t)
	await f.controller.start()
	let finishRead
	const waiting = new Promise(r => { finishRead = r })
	let reading
	const ready = new Promise(r => { reading = r })
	f.behavior['session/read'] = async () => { reading(); await waiting; return { session: f.session } }
	const request = f.resume()
	await ready
	await assert.rejects(f.resume(), /正在|稍候/)
	await assert.rejects(f.controller.prompt('不应排队'), /正在|稍候/)
	f.children[0].emit('turn/started', { sessionId: other, turnId: 'another' })
	finishRead()
	await assert.rejects(request, /回合|运行|改变/)
	assert.equal(f.controller.session.sessionId, other)
	assert.equal(f.calls.some(c => c.method === 'session/resume'), false)
})

test('历史被压缩时显示范围，历史未返回时保留原生连接与明确提示', async t => {
	const f = fixture(t)
	f.opened.history = { ...f.opened.history, mode: 'anchoredSnapshot' }
	const snap = await f.resume()
	assert.equal(snap.session.historyLimited, true)
	await f.controller.stop()
	f.opened.history = { mode: 'none', noneReason: 'historyBudget' }
	const limited = await f.resume()
	assert.equal(limited.session.sessionId, id)
	assert.equal(limited.session.historyLimited, true)
	assert.equal(limited.items.length, 0)
})

test('快照超过协议预算时只从尾页恢复内容，不重放旧审批、用量或其他会话的消息', async t => {
	const f = fixture(t)
	f.opened.history = { mode: 'none', noneReason: 'historyBudget' }
	const event = (method, params) => ({ method, params: { sessionId: id, ...params } })
	f.behavior['view/page'] = () => ({ nextCursor: 'older', events: [
		event('item/completed', { item: f.items[0] }),
		event('item/started', { item: { kind: 'agentMessage', itemId: 'stream', text: '尾页', revision: 1 } }),
		event('item/delta', { itemId: 'stream', field: 'text', delta: '回复' }),
		event('item/completed', { item: { itemId: 'stream', revision: 2, status: 'completed' } }),
		event('item/completed', { sessionId: other, item: f.items[3] }),
		event('approval/requested', { approvalId: 'closed' }),
		event('session/contextUsage', { usedTokens: 54, windowTokens: 120 }),
		event('session/tokenUsage', { cumulative: { promptTokens: 50_000_000, cost: { usd: 50 } } }),
		event('turn/completed', { turnId: 'stale', usage: { promptTokens: 50_000_000 } })
	] })
	const preview = await f.ask('preview', { id, providerId: 'meta' })
	assert.deepEqual(preview.entry.messages.map(m => m.text), ['原始提问', '尾页回复'])
	const snapshot = await f.resume()
	assert.equal(snapshot.session.historyLimited, true)
	assert.equal(snapshot.lastTurn.turnId, 'previous-turn')
	assert.equal(snapshot.usage.usedTokens, 54)
	assert.deepEqual(snapshot.items.map(item => item.text), ['原始提问', '尾页回复'])
	assert.equal(snapshot.approvals.length, 0)
	assert.equal(f.budget.spentUsd, 0)
	f.children.at(-1).emit('session/tokenUsage', { cumulative: { promptTokens: 50_020_000, cost: { usd: 50.04 } } })
	assert.equal(f.budget.spentUsd, .04)
	assert.equal(f.calls.find(c => c.method === 'view/page').params.direction, 'backward')
	assert.equal(f.calls.filter(c => c.method === 'turn/start').length, 0)
})

test('恢复时不暴露会话日志路径，旧权限设置和未提交的输入会在预览中提示', async t => {
	const f = fixture(t)
	f.opened.history.snapshot.state.approvalMode = { mode: 'allowAll' }
	f.opened.queuedInputs = [{ text: '未发送的旧文字' }]
	const { entry } = await f.ask('preview', { id, providerId: 'meta' })
	assert.equal(entry.approvalMode, 'allowAll')
	assert.equal(entry.queued, 1)
	assert.doesNotMatch(JSON.stringify(entry), /未发送的旧文字|internal.jsonl/)
})
