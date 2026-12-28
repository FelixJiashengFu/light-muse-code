/**
 * Local, opt-in conversation copies. The renderer can name a record, never a
 * storage path or a transcript. No tool, approval or raw MSP payload is saved.
 */
import { createHash, randomUUID } from 'node:crypto'
import { lstat, mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { isAbsolute, join, resolve } from 'node:path'
import { MspError } from './msp.js'
import { conversation, isMessage } from './conversation.js'

const LIMIT = 50
const MAX_BYTES = 512 * 1024
const ID = /^[a-f0-9]{64}$/
const digest = value => createHash('sha256').update(value).digest('hex')
const invalid = message => new MspError(message, -32602)
const broken = () => invalid('记录已损坏或格式不受支持，原文件已保留。')
const validTitle = title => typeof title === 'string' && title.trim() && title.length <= 80 && !/[\x00-\x1f\x7f]/.test(title)

function summary(record, preview) {
	const { id, title, savedAt, model, pinned, limited, messages } = record
	return { id, title, savedAt, model, pinned, limited, count: messages.length, preview: preview ?? messages.at(-1).text.slice(0, 120) }
}

function search(record, query) {
	if (!query || record.title.toLowerCase().includes(query)) return summary(record)
	for (const message of record.messages) {
		const at = message.text.toLowerCase().indexOf(query)
		if (at === -1) continue
		const start = Math.max(0, at - 36)
		return summary(record, (start ? '…' : '') + message.text.slice(start, start + 120))
	}
}

function projectDir(stateDir, workspace) {
	if (typeof workspace !== 'string' || !isAbsolute(workspace)) throw invalid('请先选择项目。')
	return join(stateDir, 'muse-code-history', digest(resolve(workspace)))
}

function capture(live) {
	const messages = conversation(live.items)
	if (!messages.length) throw invalid('还没有可以保存的完整消息。')
	const first = messages.find(item => item.kind === 'userMessage') ?? messages[0]
	const title = first.text.replace(/[\s\x00-\x1f\x7f]+/g, ' ').trim().slice(0, 80).replace(/[\ud800-\udbff]$/, '')
	return {
		version: 1, id: digest(live.session.sessionId), title: title || 'Muse 会话',
		savedAt: Date.now(), model: String(live.session.modelId ?? '').slice(0, 200),
		pinned: false, limited: live.items.length >= 400 || live.session.historyLimited === true, messages
	}
}

async function names(dir) {
	try {
		const files = await readdir(dir, { withFileTypes: true })
		return files.filter(file => file.isFile() && /^[a-f0-9]{64}\.json$/.test(file.name)).map(file => file.name.slice(0, -5))
	} catch (error) {
		if (error.code === 'ENOENT') return []
		throw error
	}
}

async function read(dir, id) {
	const file = join(dir, id + '.json')
	try {
		const info = await lstat(file)
		if (!info.isFile() || info.size > MAX_BYTES) throw broken()
		const record = JSON.parse(await readFile(file, 'utf8'))
		if (record?.version !== 1 || record.id !== id || !validTitle(record.title) ||
			!Number.isSafeInteger(record.savedAt) || !Number.isFinite(new Date(record.savedAt).getTime()) ||
			typeof record.model !== 'string' || record.model.length > 200 ||
			typeof record.pinned !== 'boolean' || typeof record.limited !== 'boolean' ||
			!Array.isArray(record.messages) || !record.messages.length || record.messages.length > 400 ||
			!record.messages.every(isMessage)) throw broken()
		return record
	} catch (error) {
		if (error.code === 'ENOENT') return null
		if (error instanceof SyntaxError) throw broken()
		throw error
	}
}

async function write(dir, record) {
	const data = JSON.stringify(record)
	if (Buffer.byteLength(data) > MAX_BYTES) throw invalid('单条会话最多保存 512 KiB，原记录已保留。请直接导出当前对话。')
	await mkdir(dir, { recursive: true, mode: 0o700 })
	const temp = join(dir, randomUUID() + '.tmp')
	try {
		await writeFile(temp, data, { flag: 'wx', mode: 0o600 })
		await rename(temp, join(dir, record.id + '.json'))
	} finally {
		await unlink(temp).catch(() => {})
	}
	return { entry: summary(record) }
}

async function save(dir, next) {
	const previous = await read(dir, next.id)
	if (previous) {
		next.pinned = previous.pinned
		next.title = previous.title
		if (next.limited && previous.messages[0].text !== next.messages[0].text) {
			throw invalid('较早的消息已离开会话窗口。原记录已保留，请导出当前对话。')
		}
	} else if ((await names(dir)).length >= LIMIT) {
		throw invalid('当前项目已保存 50 条会话。请先导出并删除不再需要的记录。')
	}
	return write(dir, next)
}

async function list(dir, raw) {
	if (raw !== undefined && (typeof raw !== 'string' || raw.length > 120)) throw invalid('搜索词最多 120 个字符。')
	const query = raw?.trim().toLowerCase()
	const entries = []
	let unreadable = 0
	const ids = await names(dir)
	for (const id of ids.slice(0, LIMIT)) {
		try {
			const record = await read(dir, id)
			const result = record && search(record, query)
			if (result) entries.push(result)
		} catch { unreadable++ }
	}
	entries.sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.savedAt - a.savedAt)
	return { entries, unreadable, limit: LIMIT, total: ids.length }
}

export class History {
	#queue = Promise.resolve()
	#auto

	constructor(stateDir, emit = () => {}) {
		this.stateDir = stateDir
		this.emit = emit
	}

	// Serialize saves, title changes and deletes, including automatic saves.
	#enqueue(run) {
		const result = this.#queue.then(run)
		this.#queue = result.catch(() => {})
		return result
	}

	flush() { return this.#queue }
	reset() { this.#auto = undefined }
	active(live) { return !!live.session && this.#auto?.session === live.session }

	onTurn(live) {
		if (!this.active(live)) return
		// Capture while the turn still belongs to this session, before a
		// workspace switch can clear the controller's in-memory projection.
		const optIn = this.#auto
		const session = optIn.session
		const captured = { session: { ...session }, items: live.items }
		void this.#enqueue(async () => {
			if (optIn.cancelled) return
			try {
				const dir = projectDir(this.stateDir, optIn.workspace)
				const { entry } = await save(dir, capture(captured))
				this.emit({ type: 'history', sessionId: session.sessionId, saved: entry.savedAt })
			} catch (error) {
				this.emit({ type: 'history', sessionId: session.sessionId, error: error instanceof MspError ? error.message : '自动保存失败，请检查本地磁盘和目录权限。' })
			}
		})
	}

	async request(live, body) {
		// A close may detach the live session while a delete is waiting for
		// earlier writes. Invalidate any queued save for the same opt-in.
		const requestedAuto = this.#auto
		return this.#enqueue(async () => {
			const workspace = live.workspaceOverride ?? live.session?.workspaceRoot
			if (!workspace || workspace !== body?.workspace) throw invalid('当前项目已改变，请重新打开会话记录。')
			const dir = projectDir(this.stateDir, workspace)
			const { action, id } = body
			if (action === 'list') {
				return { ...await list(dir, body.query), auto: this.active(live) }
			}
			if (action === 'save' || action === 'auto') {
				if (!live.enabled || !live.session?.sessionId || body.sessionId !== live.session.sessionId) {
					throw invalid('会话已改变或已结束。')
				}
				if (action === 'auto') {
					if (typeof body.enabled !== 'boolean') throw invalid('请指定是否自动保存。')
					if (!body.enabled && this.#auto) this.#auto.cancelled = true
					this.#auto = body.enabled ? { session: live.session, workspace, cancelled: false } : undefined
					this.emit({ type: 'history', sessionId: body.sessionId, auto: body.enabled })
					return { auto: body.enabled }
				}
				if (live.status !== 'idle' || live.pendingPrompts) throw invalid('请等当前回合结束后再保存。')
				return save(dir, capture(live))
			}
			if (typeof id !== 'string' || !ID.test(id)) throw invalid('无效的记录编号。')
			const record = await read(dir, id)
			if (!record) throw invalid('找不到这条记录，请刷新列表。')
			if (action === 'read') {
				const messages = record.messages.map(({ kind, text }) => ({ kind, text }))
				return { entry: { ...summary(record), messages } }
			}
			if (action === 'rename' && validTitle(body.title)) {
				return write(dir, { ...record, title: body.title.trim() })
			}
			if (action === 'pin' && typeof body.pinned === 'boolean') {
				return write(dir, { ...record, pinned: body.pinned })
			}
			if (action === 'delete' && body.confirm === true) {
				await unlink(join(dir, id + '.json'))
				if (requestedAuto?.workspace === workspace && digest(requestedAuto.session.sessionId) === id) {
					requestedAuto.cancelled = true
				}
				if (this.active(live) && digest(live.session.sessionId) === id) {
					this.#auto.cancelled = true
					this.reset()
					this.emit({ type: 'history', sessionId: live.session.sessionId, auto: false })
				}
				return { deleted: true }
			}
			throw invalid('请检查操作、标题（1 至 80 个字符）或删除确认。')
		})
	}
}
