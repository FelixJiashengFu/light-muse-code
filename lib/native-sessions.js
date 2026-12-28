// Muse owns the durable log. Discovery is read-only and project scoped. Only
// an explicit confirmation gets as far as the command that acquires a session.
import { createHash } from 'node:crypto'
import { isAbsolute, resolve } from 'node:path'
import { conversation } from './conversation.js'
import { createCore } from './core.js'
import { MspError, uuidv7 } from './msp.js'

const invalid = text => new MspError(text, -32602)
const refused = text => new MspError(text, -32000)
const UUID = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i
const PROVIDERS = new Set(['meta', 'muse', 'local', 'echo'])
// The CLI's logged-out Meta fallback reports "muse" on the wire, while
// the serve command accepts only "meta" for that provider.
export const cliProvider = id => id === 'muse' ? 'meta' : id
const nativeUnavailable = '此 Muse CLI 不支持原生会话接口，请升级到 1.5.5 或更新版本。本机记录仍可查看。'

function project(path) {
	if (typeof path !== 'string' || !isAbsolute(path)) return null
	// The Windows host can add the long-path prefix only after loading.
	const plain = process.platform === 'win32'
		? path.replace(/^\\\\\?\\UNC\\/i, '\\\\').replace(/^\\\\\?\\/, '')
		: path
	return resolve(plain)
}

function sameProject(path, workspace) {
	const expected = project(workspace)
	return expected !== null && expected === project(path)
}

export function validateTarget({ id, providerId }) {
	if (typeof id !== 'string' || !UUID.test(id)) throw invalid('无效的 Muse 会话编号。')
	if (!PROVIDERS.has(providerId)) throw invalid('不支持这个会话的模型提供方。')
}

function verify(session, target, loaded = false) {
	if (session?.sessionId !== target.id) throw invalid('Muse 返回的会话编号不匹配。')
	if (!sameProject(session.workspaceRoot, target.workspace)) throw invalid('该会话不属于当前项目，请切换到原项目。')
	if ((session.kind && session.kind !== 'root') || session.parentSessionId || session.sideFrom) {
		throw invalid('只能恢复主会话，不能单独接管子会话。')
	}
	if (cliProvider(session.providerId ?? 'meta') !== cliProvider(target.providerId)) throw invalid('会话提供方已改变，请刷新列表。')
	if (!loaded && (session.status === 'running' || session.activeTurnId || session.driveHolder)) {
		throw refused('该会话正在运行或由其他窗口占用，请先在那里结束任务。')
	}
	if (loaded && session.status !== 'idle' && session.status !== 'running') throw refused('Muse 尚未加载原会话。')
}

function summary(session) {
	const title = [session.name, session.generatedName, session.title, session.firstUserPrompt]
		.find(value => typeof value === 'string' && value.trim())
	return {
		id: session.sessionId, recordId: createHash('sha256').update(session.sessionId).digest('hex'),
		title: title?.trim().replace(/\s+/g, ' ').slice(0, 140) || '未命名会话',
		modelId: session.modelId ?? null, providerId: session.providerId ?? 'meta',
		turnCount: session.turnCount ?? 0, updatedAt: session.lastActivityAt ?? session.updatedAt ?? session.createdAt,
		occupied: session.status === 'running' || !!session.activeTurnId || !!session.driveHolder
	}
}

export function nativeError(error) {
	const text = String(error?.message ?? '')
	if (error?.code === -32601 || /experimentalApi|method not found|unsupported method/i.test(text)) return refused(nativeUnavailable)
	if (/runtime_busy|session_in_use|lease|already loaded|locked by|drive_held/i.test(text)) {
		return refused('Muse 会话仍在运行或被其他进程占用。请关闭原会话，稍后再试。')
	}
	if (/permission profile|retained permission|incompatible.*permission/i.test(text)) {
		return refused('旧会话的权限配置与当前 Muse 环境不兼容。请检查 CLI、模型提供方和沙箱设置。')
	}
	if (/not found|does not exist|session_not_found|unknown session/i.test(text)) return refused('Muse 找不到原会话。日志可能已移动或删除，请刷新列表。')
	if (error?.code === -32001) return refused('Muse 响应超时。未向模型发送任务，请刷新后查看会话状态。')
	if (/\.jsonl\b/i.test(text)) return refused('Muse 无法读取原会话日志，请检查 CLI 版本和文件权限。')
	return error
}

export function checkHost(init) {
	if (init?.sessionDurability === 'ephemeral') throw refused('当前 Muse 未启用持久化日志，无法恢复旧会话。')
}

export async function browse(connection, options, active) {
	const { action, workspace, cursor, id } = options
	if (action === 'list') {
		if (cursor != null && (typeof cursor !== 'string' || !cursor || cursor.length > 8192)) throw invalid('无效的会话分页信息。')
		const page = await connection.request('session/list', {
			workspaceRoot: workspace, limit: 40, ...(cursor ? { cursor } : {})
		}, { timeoutMs: 30_000 })
		if (!Array.isArray(page?.sessions)) throw refused(nativeUnavailable)
		const sessions = page.sessions.filter(row =>
			typeof row?.sessionId === 'string' && UUID.test(row.sessionId) &&
			sameProject(row.workspaceRoot, workspace) && !row.parentSessionId && !row.sideFrom &&
			(!row.kind || row.kind === 'root') && PROVIDERS.has(row.providerId ?? 'meta')
		).map(summary)
		// A separate read-only Muse host can omit the current writer from
		// its index. Keep that row visible and never offer to take it over.
		if (!cursor && active && UUID.test(active.sessionId) && sameProject(active.workspaceRoot, workspace)) {
			const at = sessions.findIndex(row => row.id === active.sessionId)
			if (at < 0) sessions.unshift(summary(active))
			else sessions[at].turnCount = Math.max(active.turnCount ?? 0, sessions[at].turnCount)
		}
		return { sessions, nextCursor: typeof page.nextCursor === 'string' && page.nextCursor !== cursor ? page.nextCursor : null }
	}
	if (action !== 'preview') throw invalid('未知的会话操作。')
	validateTarget(options)
	const result = await connection.request('session/read', { sessionId: id, excludeItems: false }, { timeoutMs: 45_000 })
	verify(result?.session, options)
	const { items, limited, state } = await projection(connection, result)
	const messages = conversation(items)
	const latest = messages.slice(-12).map(({ kind, text }) => ({ kind, text: text.length > 2400 ? text.slice(0, 2400) + '…' : text }))
	return { entry: {
		...summary(result.session), messages: latest, limited: limited || latest.length < messages.length,
		approvalMode: state?.approvalMode?.mode ?? result.session.approvalMode?.mode ?? null,
		queued: result.queuedInputs?.length ?? state?.queuedTurns?.length ?? 0
	} }
}

// A large session may fit neither the inline nor snapshot response budget.
// Fold only display events from a bounded tail. No live billing, approvals,
// tool invocations, or command delivery are routed through this scratch fold.
async function tailPage(connection, result, resumed) {
	const sessionId = result.session.sessionId
	const page = await connection.request('view/page', {
		sessionId, direction: 'backward', limit: 400, maxBytes: 2 * 1024 * 1024,
		...(resumed && result.viewCursor ? { cursor: result.viewCursor } : {})
	}, { timeoutMs: 15_000 })
	const fold = createCore('session')
	let tokenUsage
	for (const { method, params } of page?.events ?? []) {
		if (params?.sessionId !== sessionId) continue
		if (method === 'session/tokenUsage') tokenUsage = params.cumulative
		if (method === 'session/contextUsage' || method === 'item/started' || method === 'item/updated' ||
			method === 'item/completed' || method === 'item/delta') fold('notice', { method, params })
	}
	return { items: fold('items'), contextUsage: fold('view').usage, tokenUsage }
}

async function projection(connection, result, resumed = false) {
	const history = result.history
	const state = history?.snapshot?.state
	const all = history?.mode === 'inline' ? history.items : state?.items
	const needsTail = !Array.isArray(all) || (resumed && !state?.tokenUsage)
	const tail = needsTail && result.session.turnCount
		? await tailPage(connection, result, resumed).catch(() => undefined)
		: undefined
	const items = Array.isArray(all) ? all.slice(-400) : tail?.items ?? []
	return {
		items, state: { ...tail, ...state },
		limited: !Array.isArray(all) || all.length > items.length || history?.mode === 'anchoredSnapshot' || !!history?.checkpointBoundary
	}
}

export function checkPrice(budget, modelId) {
	if (!budget) return
	const verdict = budget.checkReserve(budget.reserveFor(modelId))
	if (!verdict.allowed) throw new MspError(verdict.reasonMessage, -32000, { budgetReason: verdict.reasonCode })
}

// The same connection checks the authoritative metadata and acquires the
// writer. Never supply a replacement model, approval mode, prompt, or cursor.
export async function restoreNative(connection, target, budget, checkCurrent) {
	const sessionId = target.id
	const metadata = await connection.request('session/read', { sessionId, excludeItems: true }, { timeoutMs: 45_000 })
	verify(metadata?.session, target)
	checkCurrent()
	checkPrice(budget, metadata.session.modelId)
	const result = await connection.request('session/resume', {
		sessionId, commandId: uuidv7(), history: 'snapshot'
	}, { timeoutMs: 120_000 })
	verify(result?.session, target, true)
	checkCurrent()
	const { items, state, limited } = await projection(connection, result, true)
	const session = {
		...result.session, workspaceRoot: target.workspace, resumed: true, historyLimited: limited,
		modelId: state?.effectiveModel?.modelId ?? result.session.modelId,
		approvalMode: state?.approvalMode ?? result.session.approvalMode,
		turnCount: state?.turnCount ?? result.session.turnCount, title: summary(result.session).title
	}
	checkPrice(budget, session.modelId)
	const pointers = [...(result.pendingRequests ?? []), ...(state?.pendingApprovals ?? []), ...(state?.pendingUserInputs ?? [])]
	const pending = pointers.length
		? await connection.request('approval/listPending', { sessionId }, { timeoutMs: 15_000 })
		: undefined
	const running = session.status === 'running' || !!session.activeTurnId || !!state?.activeTurn
	return {
		session, pending, status: running ? 'running' : 'idle', effort: state?.reasoningEffort?.reasoningEffort,
		cumulative: state?.tokenUsage,
		view: {
			status: session.status, items, usage: state?.contextUsage, attention: session.attention,
			lastTurn: running ? { turnId: session.activeTurnId ?? state?.activeTurn?.turnId } : result.lastTurn,
			viewCursor: result.viewCursor
		}
	}
}
