import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { History } from '../lib/history.js'

async function fixture(t) {
	const state = await mkdtemp(join(tmpdir(), 'muse-records-'))
	t.after(() => rm(state, { recursive: true, force: true }))
	const events = []
	const project = join(state, '项目 A')
	const live = {
		workspaceOverride: project, status: 'idle', enabled: true,
		session: { workspaceRoot: project, sessionId: 'test-a', modelId: 'muse-spark' },
		items: [
			{ kind: 'userMessage', text: '   解释基组的选择\n第二句', metadata: 'NOT_FOR_DISK' },
			{ kind: 'toolCall', visibleOutput: 'NOT_FOR_DISK' },
			{ kind: 'userShell', commandText: 'NOT_FOR_DISK' },
			{ kind: 'reasoning', text: 'NOT_FOR_DISK' },
			{ kind: 'reminderChild', text: 'NOT_FOR_DISK' },
			{ kind: 'agentMessage', text: '先比较 def2-SVP 和 def2-TZVP。🧪', raw: 'NOT_FOR_DISK' }
		]
	}
	const history = new History(state, event => events.push(event))
	const ask = (action, args = {}) => history.request(live, {
		action, workspace: live.workspaceOverride, sessionId: live.session?.sessionId, ...args
	})
	return { state, events, live, history, project, ask }
}

test('仅主动保存后写入，保留中英对话，拒收客户端提供的正文和工具、推理、额外字段', async t => {
	const { history, live, state, project, ask } = await fixture(t)
	history.onTurn(live)
	await history.flush()
	assert.deepEqual((await ask('list')).entries, [])
	assert.deepEqual(await readdir(state), [])
	const { entry } = await ask('save', { items: [{ kind: 'userMessage', text: 'NOT_FOR_DISK' }] })
	assert.equal(entry.title, '解释基组的选择 第二句')
	assert.equal(entry.count, 2)
	assert.equal(entry.model, 'muse-spark')
	const saved = (await ask('read', { id: entry.id })).entry
	assert.deepEqual(saved.messages, [
		{ kind: 'userMessage', text: live.items[0].text },
		{ kind: 'agentMessage', text: live.items.at(-1).text }
	])
	const files = (await readdir(state, { recursive: true })).filter(x => x.endsWith('.json'))
	assert.equal(files.length, 1)
	const payload = await readFile(join(state, files[0]), 'utf8')
	assert.doesNotMatch(payload, /NOT_FOR_DISK|test-a|项目 A/)
	const fresh = new History(state)
	const result = await fresh.request({ workspaceOverride: project }, { action: 'list', workspace: project, query: 'svp' })
	assert.equal(result.entries.length, 1)
	assert.match(result.entries[0].preview, /def2-SVP/)
	assert.equal('messages' in result.entries[0], false)
	assert.equal((await ask('list', { query: 'NOT_FOR_DISK' })).entries.length, 0)
})

test('同一会话更新保留标题与置顶，多次操作串行，删除必须明确确认', async t => {
	const { live, ask } = await fixture(t)
	const { entry: first } = await ask('save')
	const { id } = first
	await Promise.all([ask('rename', { id, title: '  方案 A  ' }), ask('pin', { id, pinned: true })])
	live.items.push({ kind: 'userMessage', text: '继续做频率计算' })
	assert.equal((await ask('save')).entry.id, id)
	live.session.sessionId = 'second'
	await ask('save')
	const { entries } = await ask('list')
	assert.equal(entries.length, 2)
	assert.equal(entries[0].id, id)
	assert.equal(entries[0].count, 3)
	assert.equal(entries[0].pinned, true)
	assert.equal(entries[0].title, '方案 A')
	assert.equal((await ask('list', { query: '方案' })).entries.length, 1)
	for (const title of ['', '\n', 'a'.repeat(81), {}, 'a\tb']) await assert.rejects(ask('rename', { id, title }))
	await assert.rejects(ask('delete', { id, confirm: 'true' }))
	await ask('delete', { id, confirm: true })
	await assert.rejects(ask('read', { id }), /找不到/)
	assert.equal((await ask('list')).entries.length, 1)
})

test('切换项目和会话后拒绝陈旧请求，关闭后仍能浏览，无权用 ID 跨项目读取', async t => {
	const { live, project, state, ask } = await fixture(t)
	const { entry: { id } } = await ask('save')
	await assert.rejects(ask('save', { sessionId: 'outdated' }), /会话/)
	live.status = 'running'
	await assert.rejects(ask('save'), /回合/)
	live.session = undefined
	live.enabled = false
	assert.equal((await ask('list')).entries.length, 1)
	await assert.rejects(ask('save'))
	for (const bad of [null, '../outside', 1, 'x'.repeat(64)]) await assert.rejects(ask('read', { id: bad }))
	live.workspaceOverride = join(state, '项目 B')
	assert.deepEqual((await ask('list')).entries, [])
	await assert.rejects(ask('list', { workspace: project }), /项目/)
	await assert.rejects(ask('read', { id }))
	await assert.rejects(ask('delete', { id, confirm: true }))
	live.workspaceOverride = project
	assert.equal((await ask('read', { id })).entry.id, id)
})

test('自动保存仅在当前会话明确开启后生效，关闭、删除、重新启动均不会恢复', async t => {
	const { live, ask, history, events } = await fixture(t)
	await assert.rejects(ask('auto', { enabled: 1 }))
	await ask('auto', { enabled: true })
	history.onTurn(live)
	await history.flush()
	const { entries: [saved], auto } = await ask('list')
	assert.equal(auto, true)
	assert.ok(events.some(event => event.type === 'history' && event.saved))
	live.items.push({ kind: 'agentMessage', text: '后续回复' })
	await ask('auto', { enabled: false })
	history.onTurn(live)
	await history.flush()
	assert.equal((await ask('read', { id: saved.id })).entry.count, 2)
	await ask('auto', { enabled: true })
	await ask('delete', { id: saved.id, confirm: true })
	history.onTurn(live)
	await history.flush()
	assert.equal((await ask('list')).auto, false)
	assert.equal((await ask('list')).entries.length, 0)
	await ask('auto', { enabled: true })
	live.session = { ...live.session, sessionId: 'new' }
	history.onTurn(live)
	assert.equal((await ask('list')).auto, false)
	assert.deepEqual((await ask('list')).entries, [])
})

test('过大、未完成、损坏的记录不会覆盖先前存档，也不影响其他会话', async t => {
	const { live, ask, state, history, events } = await fixture(t)
	const { entry: { id } } = await ask('save')
	live.items = [{ kind: 'agentMessage', status: 'inProgress', text: '未完' }]
	await assert.rejects(ask('save'), /消息/)
	live.items = [{ kind: 'agentMessage', text: '中'.repeat(200_000) }]
	await assert.rejects(ask('save'), /512 KiB/)
	await ask('auto', { enabled: true })
	history.onTurn(live)
	await history.flush()
	assert.ok(events.some(event => event.error?.includes('512 KiB')))
	assert.equal((await ask('read', { id })).entry.count, 2)
	const file = (await readdir(state, { recursive: true })).find(x => x.endsWith('.json'))
	await writeFile(join(state, file), '{bad')
	live.items = [{ kind: 'userMessage', text: '重新保存' }]
	await assert.rejects(ask('save'), /损坏/)
	live.session.sessionId = 'other'
	await ask('save')
	const result = await ask('list')
	assert.equal(result.unreadable, 1)
	assert.equal(result.entries.length, 1)
	assert.equal(await readFile(join(state, file), 'utf8'), '{bad')
})

test('项目容量已满不会自动删除，仍能更新已有记录和主动删除', async t => {
	const { ask, live } = await fixture(t)
	const { limit } = await ask('list')
	assert.equal(limit, 50)
	for (let i = 0; i < limit; i++) {
		live.session.sessionId = 'session-' + i
		await ask('save')
	}
	const { entry: { id } } = await ask('save')
	live.session.sessionId = 'one-too-many'
	await assert.rejects(ask('save'), /50/)
	assert.equal((await ask('list')).entries.length, limit)
	await ask('delete', { id, confirm: true })
	await ask('save')
	assert.equal((await ask('list')).entries.length, limit)
})

test('切换项目时，仍在队列中的自动保存写回原来的项目', async t => {
	const { live, ask, state, project, history } = await fixture(t)
	await ask('auto', { enabled: true })
	history.onTurn(live)
	live.workspaceOverride = join(state, '项目 B')
	live.session = { ...live.session, workspaceRoot: live.workspaceOverride, sessionId: 'session-B' }
	history.reset()
	await history.flush()
	assert.deepEqual((await ask('list')).entries, [])
	live.workspaceOverride = project
	assert.equal((await ask('list')).entries.length, 1)
})

test('记录达到窗口上限时提示范围，早期内容移出窗口后不静默覆盖旧记录', async t => {
	const { ask, live } = await fixture(t)
	live.items = Array.from({ length: 400 }, (_, i) => ({ kind: 'userMessage', text: '消息 ' + i }))
	const { entry } = await ask('save')
	assert.equal(entry.limited, true)
	live.items = [...live.items.slice(1), { kind: 'agentMessage', text: '新的回复' }]
	await assert.rejects(ask('save'), /较早/)
	assert.equal((await ask('read', { id: entry.id })).entry.messages[0].text, '消息 0')
})

test('正在保存时发起删除并结束会话，不会在删除确认后重新创建记录', async t => {
	const { ask, live, history } = await fixture(t)
	const { entry } = await ask('save')
	await ask('auto', { enabled: true })
	const deletion = ask('delete', { id: entry.id, confirm: true })
	history.onTurn(live)
	live.session = undefined
	history.reset()
	await deletion
	await history.flush()
	assert.equal((await ask('list')).entries.length, 0)
})

test('损坏记录的标题和格式不能产生无效日期，也不影响读取其他会话', async t => {
	const { ask, state } = await fixture(t)
	await ask('save')
	const path = join(state, (await readdir(state, { recursive: true })).find(name => name.endsWith('.json')))
	const row = JSON.parse(await readFile(path, 'utf8'))
	await writeFile(path, JSON.stringify({ ...row, savedAt: Number.MAX_SAFE_INTEGER }))
	assert.equal((await ask('list')).unreadable, 1)
})

test('原生恢复只得到历史片段时，手动和自动保存均不能丢失已有副本的开头', async t => {
	const { ask, live, history, events } = await fixture(t)
	const { entry } = await ask('save')
	live.session = { ...live.session, resumed: true, historyLimited: true }
	live.items = [{ kind: 'userMessage', text: '压缩后仅有这条消息' }]
	await assert.rejects(ask('save'), /较早/)
	await ask('auto', { enabled: true })
	history.onTurn(live)
	await history.flush()
	assert.ok(events.some(e => e.error?.includes('较早')))
	assert.equal((await ask('read', { id: entry.id })).entry.count, 2)
})
