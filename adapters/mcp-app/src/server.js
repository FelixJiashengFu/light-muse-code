/**
 * Stdio MCP App (SEP-1865) server for Muse Code (`light-muse-code`).
 * Exposes `open_muse_code` (Antigravity side pane + full page studio),
 * model-facing `muse_*` tools, and app-only `mc_*` tools.
 * NEVER write non-protocol text to stdout.
 */
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
	RESOURCE_MIME_TYPE,
	registerAppResource,
	registerAppTool
} from '@modelcontextprotocol/ext-apps/server'
import { formatUsd } from '../../../lib/budget.js'
import { describeSubject, renderItemLine } from '../../../lib/controller.js'
import { EMBEDDED_GET_ROUTES, EMBEDDED_POST_ROUTES } from '../../../lib/embedded-host.js'
import { createHostBridge } from './host-bridge.js'

const APP_URI = 'ui://light-muse-code/app.html'
const VERSION = '0.8.1'
const HERE = dirname(fileURLToPath(import.meta.url))

function parseArgs(argv) {
	let dataDir = process.env.PLUGIN_DATA || process.env.LIGHT_MUSE_CODE_DATA_DIR || ''
	let workspace = process.env.LIGHT_MUSE_CODE_WORKSPACE || ''
	for (let i = 0; i < argv.length; i += 1) {
		const arg = argv[i]
		if (arg.startsWith('--data-dir=')) dataDir = arg.slice('--data-dir='.length)
		else if (arg === '--data-dir' && argv[i + 1]) dataDir = argv[++i]
		else if (arg.startsWith('--workspace=')) workspace = arg.slice('--workspace='.length)
		else if (arg === '--workspace' && argv[i + 1]) workspace = argv[++i]
	}
	return {
		dataDir: dataDir ? resolve(dataDir) : join(homedir(), '.light-muse-code-mcp'),
		workspace: workspace && isAbsolute(workspace) ? resolve(workspace) : undefined
	}
}

function resolveAppHtmlPath() {
	const candidates = [
		process.env.LIGHT_MUSE_CODE_APP_HTML,
		join(HERE, 'app.html'),
		resolve(HERE, '..', 'dist', 'app.html')
	].filter(Boolean)
	for (const candidate of candidates) {
		if (existsSync(candidate)) return candidate
	}
	throw new Error(`Muse Code app.html not found (checked: ${candidates.join(', ')})`)
}

function okResult(structuredContent, text) {
	return {
		content: [{ type: 'text', text: text ?? JSON.stringify(structuredContent) }],
		structuredContent
	}
}

function errResult(error) {
	const message = error instanceof Error ? error.message : String(error)
	return {
		isError: true,
		content: [{ type: 'text', text: `Error: ${message}` }]
	}
}

function summarizeStatus(snapshot, cliVersion) {
	if (!snapshot) return 'Muse Code 尚未初始化。'
	const spend = snapshot.budget
	const lines = [
		`开关: ${snapshot.enabled ? '开' : '关'}`,
		`状态: ${snapshot.status}`,
		`会话: ${snapshot.session?.sessionId ?? '(无)'}`,
		`模型: ${snapshot.session?.modelId ?? snapshot.modelIdPref ?? '(默认)'} / provider ${snapshot.session?.providerId ?? '?'}`,
		`工作区: ${snapshot.session?.workspaceRoot ?? snapshot.workspacePinned ?? snapshot.workspacePref ?? '(未选择)'}`,
		`审批模式: ${snapshot.session?.approvalMode ?? 'onRequest'}`,
		`当前回合: ${snapshot.lastTurn === null ? '(尚未运行)' : `${snapshot.lastTurn.turnId ?? '?'} → ${snapshot.lastTurn.terminal?.status ?? snapshot.lastTurn.terminal ?? 'running'}`}`,
		`上下文: ${snapshot.usage === null ? '(未知)' : `${snapshot.usage.usedTokens}/${snapshot.usage.windowTokens ?? '?'} tokens (${snapshot.usage.pressure ?? '?'})`}`,
		`花费: ${spend ? `${formatUsd(spend.spentUsd)} / ${formatUsd(spend.capUsd)}（剩余 ${formatUsd(spend.remainingUsd)}，预留 ${formatUsd(spend.reservedUsd)}，状态 ${spend.status}）` : '(不可用)'}`,
		`沙箱: ${snapshot.host === null ? '(尚未启动)' : snapshot.host.sandbox === 'available' ? '可用' : `不可用${snapshot.host.sandboxReason ? ` (${snapshot.host.sandboxReason})` : ''}`}`,
		`无沙箱模式: ${snapshot.disableSandbox ? '已开启（仅用户可在面板切换）' : '关闭'}`,
		`推理档位: ${snapshot.effort ?? snapshot.session?.reasoningEffort ?? snapshot.effortPref ?? '(host 默认)'}`
	]
	if (cliVersion || snapshot.host?.version) lines.push(`CLI 版本: ${snapshot.host?.version ?? cliVersion}`)
	if (spend?.sessionCount > 0) lines.push(`账本会话数: ${spend.sessionCount}`)
	if (Array.isArray(snapshot.recentWorkspaces) && snapshot.recentWorkspaces.length > 0) {
		lines.push(`最近项目: ${snapshot.recentWorkspaces.slice(0, 5).join(', ')}`)
	}
	if (snapshot.lastError) lines.push(`最近错误: ${snapshot.lastError}`)
	if (spend?.locked) lines.push(`花费锁定: ${spend.lockedReason ?? '已达到花费上限'}`)
	if (snapshot.approvals?.length > 0) {
		lines.push(`待审批 ${snapshot.approvals.length} 条（仅用户可在面板决定）:`)
		for (const approval of snapshot.approvals) {
			lines.push(`- ${approval.toolName ?? 'tool'}: ${describeSubject(approval.subject)}`)
		}
	}
	if (snapshot.questions?.length > 0) {
		lines.push(`待回答 ${snapshot.questions.length} 条（仅用户可在面板回答）:`)
		for (const question of snapshot.questions) {
			for (const q of question.questions ?? []) lines.push(`- ${q.header ?? ''} ${q.question ?? ''}`.trim())
		}
	}
	return lines.join('\n')
}

function formatTranscript(items = [], { limit = 40, kinds } = {}) {
	const allowed = typeof kinds === 'string' && kinds.trim()
		? new Set(kinds.split(',').map(s => s.trim()).filter(Boolean))
		: null
	const bounded = Math.max(1, Math.min(200, Number(limit) || 40))
	const filtered = items.filter(item => !allowed || allowed.has(item.kind))
	const slice = filtered.slice(-bounded)
	if (slice.length === 0) return '（当前没有匹配的消息记录）'
	return slice.map(item => renderItemLine(item)).filter(Boolean).join('\n\n')
}

function buildExportMarkdown(title, messages) {
	const safeTitle = String(title || 'Muse 会话').replace(/[\r\n]+/g, ' ').trim().slice(0, 100) || 'Muse 会话'
	const body = (Array.isArray(messages) ? messages : [])
		.filter(m => m && (m.kind === 'userMessage' || m.kind === 'agentMessage') && typeof m.text === 'string' && m.text.trim())
		.map(m => `## ${m.kind === 'userMessage' ? '我' : 'Muse'}\n\n${m.text.trim()}\n`)
		.join('\n---\n\n')
	const filename = `Muse-${new Date().toISOString().replace(/[:.]/g, '-')}.md`
	return { markdown: `# ${safeTitle}\n\n${body}`, filename }
}

const args = parseArgs(process.argv.slice(2))
const bridge = createHostBridge({ stateDir: args.dataDir, workspace: args.workspace, version: VERSION })
const server = new McpServer({ name: 'light-muse-code', version: VERSION })

registerAppResource(
	server,
	'Muse Code Panel',
	APP_URI,
	{
		description: 'Interactive Muse Code panel for Antigravity: live session streaming, rich Markdown, native session resume, local history, spend guard, approvals, and CLI diagnostics.',
		_meta: {
			ui: {
				prefersBorder: false
			}
		}
	},
	async () => {
		const html = await readFile(resolveAppHtmlPath(), 'utf8')
		return {
			contents: [
				{
					uri: APP_URI,
					mimeType: RESOURCE_MIME_TYPE,
					text: html,
					_meta: {
						ui: {
							prefersBorder: false
						}
					}
				}
			]
		}
	}
)

registerAppTool(
	server,
	'open_muse_code',
	{
		title: 'Muse Code',
		description: 'Open the interactive Muse Code panel in the Antigravity side pane or full page studio. Optionally pre-select a workspace, initial view, or draft prompt.',
		inputSchema: {
			workspace: z.string().optional().describe('Optional absolute local project directory path to select when idle/off.'),
			view: z.enum(['chat', 'records', 'native', 'settings', 'budget']).optional().describe('Optional initial panel view.'),
			draft: z.string().optional().describe('Optional draft text to pre-fill in the composer.')
		},
		_meta: {
			ui: { resourceUri: APP_URI },
			'com.google.antigravity/ui': {
				entrypoints: [
					{ type: 'aux_pane', title: 'Muse Code', hideFloatingComposer: true },
					{ type: 'global', title: 'Muse Code' }
				]
			}
		}
	},
	async ({ workspace, view, draft } = {}) => {
		try {
			await bridge.ready
			let warning = ''
			if (workspace && typeof workspace === 'string' && workspace.trim()) {
				const target = workspace.trim()
				const current = (await bridge.getState())?.snapshot
				if (current?.status !== 'running' && (current?.approvals?.length ?? 0) === 0 && (current?.questions?.length ?? 0) === 0) {
					const wsReply = await bridge.request('/plugins/dsh-muse-code/workspace', { path: target })
					if (!wsReply?.ok) warning = `\n提示: 未能切换工作区（${wsReply?.error ?? '未知错误'}）。`
				} else {
					warning = '\n提示: 当前回合运行中或存在待办事项，已跳过自动切换工作区。'
				}
			}
			const state = await bridge.getState()
			const snap = state?.snapshot
			return okResult(
				{
					initialView: view || 'chat',
					initialDraft: draft || '',
					workspace: snap?.workspacePinned ?? snap?.session?.workspaceRoot ?? null,
					status: snap?.status ?? 'off',
					enabled: snap?.enabled === true
				},
				`已打开 Muse Code 面板。\n${summarizeStatus(snap)}${warning}`
			)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_open',
	{
		title: 'Start Muse Code Session',
		description: 'Start or reuse a local Muse Code session in the given workspace. Approval decisions and spend guard resets remain panel-only.',
		inputSchema: {
			workspace: z.string().optional().describe('Optional absolute project directory path.'),
			model: z.string().optional().describe('Optional model id to set before starting (when idle/off).'),
			effort: z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'ultra']).optional().describe('Optional reasoning effort tier.')
		}
	},
	async ({ workspace, model, effort } = {}) => {
		try {
			await bridge.ready
			if (workspace && workspace.trim()) {
				const ws = await bridge.request('/plugins/dsh-muse-code/workspace', { path: workspace.trim() })
				if (!ws?.ok) return errResult(ws?.error ?? '无法设置工作区')
			}
			if (model && model.trim()) {
				const m = await bridge.request('/plugins/dsh-muse-code/model', { modelId: model.trim() })
				if (!m?.ok) return errResult(m?.error ?? '无法设置模型')
			}
			if (effort) {
				const ef = await bridge.request('/plugins/dsh-muse-code/effort', { effort })
				if (!ef?.ok) return errResult(ef?.error ?? '无法设置推理档位')
			}
			const res = await bridge.request('/plugins/dsh-muse-code/enable', { enabled: true })
			if (!res?.ok) return errResult(res?.error ?? '启动 Muse Code 失败')
			return okResult({ snapshot: { status: res.snapshot?.status, session: res.snapshot?.session, budget: res.snapshot?.budget } }, `Muse Code 会话已启动。\n${summarizeStatus(res.snapshot)}`)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_status',
	{
		title: 'Get Muse Code Status',
		description: 'Read-only status check: switch, session, active turn, context usage, spend ledger/cap/reserve, sandbox state, auth presence, and pending approvals/questions.',
		inputSchema: {}
	},
	async () => {
		try {
			const state = await bridge.getState()
			const info = await bridge.getHostInfo({ includeCli: false }).catch(() => null)
			const snap = state?.snapshot
			return okResult(
				{
					status: snap?.status ?? 'off',
					enabled: snap?.enabled === true,
					session: snap?.session ?? null,
					usage: snap?.usage ?? null,
					budget: snap?.budget ?? null,
					pendingApprovals: snap?.approvals?.length ?? 0,
					pendingQuestions: snap?.questions?.length ?? 0,
					recentWorkspaces: snap?.recentWorkspaces ?? [],
					cliVersion: info?.cli?.version ?? snap?.host?.version ?? null
				},
				summarizeStatus(snap, info?.cli?.version)
			)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_prompt',
	{
		title: 'Send Prompt to Muse Code',
		description: 'Send a task prompt to the active Muse Code session (optionally steering an in-progress turn). Use muse_read to inspect responses.',
		inputSchema: {
			text: z.string().min(1).describe('Full prompt text to send to Muse Code.'),
			steer: z.boolean().optional().describe('If true, steer the currently running turn instead of queueing.')
		}
	},
	async ({ text, steer = false }) => {
		try {
			const res = await bridge.request('/plugins/dsh-muse-code/prompt', { text, steer })
			if (!res?.ok) return errResult(res?.error ?? '发送失败')
			const ack = res.ack ?? {}
			return okResult(
				{ ack },
				`已提交给 Muse Code。\ncommandId: ${ack.commandId ?? '?'}\nturnId: ${ack.turnId ?? '?'}\ndisposition: ${ack.disposition ?? '?'}\n\n可调用 muse_read（支持 waitMs）查看 Muse 的回复。`
			)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_read',
	{
		title: 'Read Muse Code Transcript',
		description: 'Read recent messages, tool calls, shell outputs, and reasoning from the active Muse Code session. Supports optional waitMs to wait until idle or pending approval/question.',
		inputSchema: {
			limit: z.number().int().min(1).max(200).optional().describe('Number of most recent items (default 40).'),
			kinds: z.string().optional().describe('Comma-separated filter: userMessage,agentMessage,toolCall,userShell,reasoning.'),
			waitMs: z.number().int().min(0).max(30_000).optional().describe('Optional wait time in ms until the turn finishes or awaits user input (max 30000).')
		}
	},
	async ({ limit = 40, kinds, waitMs = 0 } = {}) => {
		try {
			const snap = waitMs > 0
				? await bridge.waitForActivity({ timeoutMs: waitMs })
				: (await bridge.getState())?.snapshot
			if (!snap) return errResult('无法读取 Muse Code 状态')
			const statusLabel = snap.status === 'running' ? '（Muse 正在运行）' : `（Muse ${snap.status}）`
			const pendingNote = (snap.approvals?.length ?? 0) + (snap.questions?.length ?? 0) > 0
				? `\n⚠ 有 ${snap.approvals?.length ?? 0} 条待审批、${snap.questions?.length ?? 0} 条待回答，请用户在面板中处理。`
				: ''
			const text = `${statusLabel}${pendingNote}\n\n${formatTranscript(snap.items, { limit, kinds })}`
			return okResult({ status: snap.status, pendingApprovals: snap.approvals?.length ?? 0, pendingQuestions: snap.questions?.length ?? 0 }, text)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_interrupt',
	{
		title: 'Interrupt Muse Code Turn',
		description: 'Interrupt the currently running Muse Code turn.',
		inputSchema: {}
	},
	async () => {
		try {
			const res = await bridge.request('/plugins/dsh-muse-code/interrupt', {})
			if (!res?.ok) return errResult(res?.error ?? '打断失败')
			const ack = res.ack ?? {}
			return okResult(
				{ ack },
				ack.interrupted === false && ack.note
					? `未打断：${ack.note}`
					: `已发送打断请求。\nturnId: ${ack.turnId ?? '?'}\nstatus: ${ack.status ?? '?'}`
			)
		} catch (error) {
			return errResult(error)
		}
	}
)

server.registerTool(
	'muse_sessions',
	{
		title: 'List Muse Code Sessions',
		description: 'Read-only search/listing of native persistent Muse sessions or saved local copies for a project.',
		inputSchema: {
			scope: z.enum(['native', 'saved']).optional().describe('native = persistent CLI logs (default); saved = local copies.'),
			workspace: z.string().optional().describe('Optional absolute workspace path (defaults to current selected workspace).'),
			query: z.string().optional().describe('Optional search keyword.')
		}
	},
	async ({ scope = 'native', workspace, query = '' } = {}) => {
		try {
			const snap = (await bridge.getState())?.snapshot
			const targetWorkspace = workspace?.trim() || snap?.workspacePinned || snap?.session?.workspaceRoot || ''
			if (!targetWorkspace) return errResult('请先选择项目工作区或传入 workspace 参数。')
			if (scope === 'saved') {
				const res = await bridge.request('/plugins/dsh-muse-code/history', { action: 'list', workspace: targetWorkspace, query })
				if (!res?.ok) return errResult(res?.error ?? '读取本机记录失败')
				const rows = res.entries ?? []
				const summary = rows.length
					? rows.map(r => `- ${r.title} (${r.id.slice(0, 8)}, ${r.count} 条)`).join('\n')
					: '没有找到匹配的本机记录。'
				return okResult({ scope, workspace: targetWorkspace, entries: rows }, `本机记录（${rows.length}）：\n${summary}`)
			}
			const res = await bridge.request('/plugins/dsh-muse-code/sessions', { action: 'list', workspace: targetWorkspace })
			if (!res?.ok) return errResult(res?.error ?? '读取原生会话失败')
			const q = query.trim().toLowerCase()
			const rows = (res.sessions ?? []).filter(r => !q || String(r.title || '').toLowerCase().includes(q) || String(r.id || '').toLowerCase().includes(q))
			const summary = rows.length
				? rows.map(r => `- ${r.title} (${r.id.slice(0, 8)}, ${r.turnCount ?? 0} 轮, ${r.providerId ?? '?'})`).join('\n')
				: '没有找到匹配的原生 Muse 会话。'
			return okResult({ scope, workspace: targetWorkspace, sessions: rows, nextCursor: res.nextCursor ?? null }, `原生 Muse 会话（${rows.length}）：\n${summary}`)
		} catch (error) {
			return errResult(error)
		}
	}
)

function registerAppOnlyTool(name, description, inputSchema, handler) {
	registerAppTool(
		server,
		name,
		{
			title: name,
			description,
			inputSchema,
			_meta: {
				ui: {
					resourceUri: APP_URI,
					visibility: ['app']
				}
			}
		},
		async input => {
			try {
				const data = await handler(input || {})
				return okResult(data)
			} catch (error) {
				return errResult(error)
			}
		}
	)
}

registerAppOnlyTool(
	'mc_request',
	'Internal allowlisted panel transport for Muse Code.',
	{
		method: z.enum(['GET', 'POST']),
		path: z.string().min(1).max(200),
		body: z.record(z.string(), z.unknown()).optional()
	},
	async ({ method, path, body }) => {
		const allowed = method === 'GET' ? EMBEDDED_GET_ROUTES.has(path) : EMBEDDED_POST_ROUTES.has(path)
		if (!allowed) return { ok: false, error: '不支持此操作。' }
		if (method === 'GET' && body !== undefined) return { ok: false, error: 'GET 请求不应包含请求体。' }
		return bridge.request(path, method === 'GET' ? undefined : (body ?? {}))
	}
)

registerAppOnlyTool(
	'mc_poll_events',
	'Long-poll host events for the Muse Code MCP App.',
	{
		sinceSeq: z.number().int().min(0).optional(),
		timeoutMs: z.number().int().min(500).max(15_000).optional()
	},
	({ sinceSeq = 0, timeoutMs = 12_000 }) => bridge.pollEvents({ sinceSeq, timeoutMs })
)

registerAppOnlyTool(
	'mc_host_info',
	'Return CLI version, auth presence, platform, and recent workspaces for the Muse Code panel.',
	{
		includeCli: z.boolean().optional()
	},
	({ includeCli = false }) => bridge.getHostInfo({ includeCli })
)

registerAppOnlyTool(
	'mc_export_markdown',
	'Format a conversation transcript as safe Markdown text.',
	{
		title: z.string().max(200).optional(),
		messages: z.array(z.object({
			kind: z.enum(['userMessage', 'agentMessage']),
			text: z.string()
		})).max(400)
	},
	({ title, messages }) => buildExportMarkdown(title, messages)
)

let shuttingDown = false
async function shutdown() {
	if (shuttingDown) return
	shuttingDown = true
	await bridge.dispose().catch(() => {})
	process.exit(0)
}

process.on('SIGINT', () => { void shutdown() })
process.on('SIGTERM', () => { void shutdown() })
process.stdin.on('close', () => { void shutdown() })

const transport = new StdioServerTransport()
await server.connect(transport)
