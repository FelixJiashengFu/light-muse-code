import { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
	App as McpApp,
	applyDocumentTheme,
	applyHostStyleVariables
} from '@modelcontextprotocol/ext-apps'
import { Panel } from '../../../src/panel'
import { BudgetBar } from '../../../src/budget'
import { Icon, Mark } from '../../../src/icons'
import { BASE, connectDesktop, post, store, useSnapshot, type DesktopTransport } from '../../../src/store'
import { createAgyHostBridge, installSafeStorageShim } from './agy-bridge'
import utilitiesCss from '../../../src/glass-utilities.css'
import panelCss from '../../../src/panel.css'
import recordsCss from '../../../src/records.css'
import agyCss from './agy.css'

installSafeStorageShim()

const styleEl = document.createElement('style')
styleEl.textContent = [utilitiesCss, panelCss, recordsCss, agyCss].join('\n')
document.head.appendChild(styleEl)

function applyThemeContext(ctx: any) {
	const theme = ctx?.theme === 'dark' ? 'dark' : 'light'
	applyDocumentTheme(theme)
	document.documentElement.setAttribute('data-theme', theme)
	document.documentElement.style.colorScheme = theme
	if (ctx?.styles?.variables) {
		applyHostStyleVariables(ctx.styles.variables)
	}
}

function projectName(path: string) {
	return path.split(/[\\/]/).filter(Boolean).pop() ?? path
}

type ToolIntent = {
	view?: string
	draft?: string
	nonce: number
}

function createMcpTransport(mcpApp: McpApp): DesktopTransport {
	const listeners = new Set<(event: any) => void>()
	let active = false
	let loopRunning = false
	let sinceSeq = 0
	let backoffMs = 400

	const emit = (event: any) => {
		for (const listener of [...listeners]) {
			try { listener(event) } catch { /* ignore listener errors */ }
		}
	}

	async function startLoop() {
		if (loopRunning) return
		loopRunning = true
		while (active) {
			try {
				const res = await mcpApp.callServerTool({
					name: 'mc_poll_events',
					arguments: { sinceSeq, timeoutMs: 12_000 }
				})
				const payload = res?.structuredContent as any
				if (!active) break
				if (!payload || res?.isError) {
					emit({ type: 'disconnected', value: true })
					store.patch({ disconnected: true })
					await new Promise(r => setTimeout(r, backoffMs))
					backoffMs = Math.min(5000, backoffMs * 2)
					continue
				}
				backoffMs = 400
				if (store.get().disconnected) store.patch({ disconnected: false })
				if (payload.reset) {
					sinceSeq = Number(payload.seq) || 0
					if (payload.snapshot) emit({ type: 'snapshot', snapshot: payload.snapshot })
				} else if (Array.isArray(payload.events)) {
					sinceSeq = Number(payload.seq) || sinceSeq
					for (const event of payload.events) emit(event)
				}
			} catch {
				if (!active) break
				store.patch({ disconnected: true })
				await new Promise(r => setTimeout(r, backoffMs))
				backoffMs = Math.min(5000, backoffMs * 2)
			}
		}
		loopRunning = false
	}

	return {
		async request(path: string, body?: object) {
			const method = body === undefined ? 'GET' : 'POST'
			const res = await mcpApp.callServerTool({
				name: 'mc_request',
				arguments: method === 'GET' ? { method, path } : { method, path, body }
			})
			if (res?.isError) {
				const text = (res.content?.[0] as any)?.text || '本机请求失败'
				return { ok: false, error: text }
			}
			return (res?.structuredContent as any) ?? { ok: false, error: '未收到主机响应' }
		},
		subscribe(listener) {
			listeners.add(listener)
			if (!active) {
				active = true
				void startLoop()
			}
			return () => {
				listeners.delete(listener)
				if (listeners.size === 0) active = false
			}
		}
	}
}

function StudioShell({ mcpApp, agyBridge, intent, hostInfo }: { mcpApp: McpApp, agyBridge: any, intent: ToolIntent, hostInfo: any }) {
	const snapshot = useSnapshot()
	const [wide, setWide] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 840 : false))
	const [navNonce, setNavNonce] = useState(intent.nonce)
	const [navView, setNavView] = useState<string | undefined>(intent.view)
	const [budgetOpenKey, setBudgetOpenKey] = useState(0)

	useEffect(() => {
		if (intent.view) {
			setNavView(intent.view)
			setNavNonce(intent.nonce)
		}
	}, [intent.view, intent.nonce])

	useEffect(() => {
		const onResize = () => setWide(window.innerWidth >= 840)
		window.addEventListener('resize', onResize)
		return () => window.removeEventListener('resize', onResize)
	}, [])

	const jumpTo = (view: string) => {
		setNavView(view)
		setNavNonce(n => n + 1)
		if (view === 'budget') setBudgetOpenKey(k => k + 1)
	}

	const workspace: string = snapshot.session?.workspaceRoot ?? snapshot.workspacePinned ?? snapshot.workspacePref ?? ''
	const recents: string[] = Array.isArray(snapshot.recentWorkspaces)
		? snapshot.recentWorkspaces.filter((p: unknown) => typeof p === 'string' && p !== workspace).slice(0, 5)
		: []
	const running = snapshot.status === 'running'
	const pending = (snapshot.approvals?.length ?? 0) + (snapshot.questions?.length ?? 0)
	const canSwitch = !running && pending === 0 && snapshot.status !== 'starting'

	const switchRecent = async (path: string) => {
		if (!canSwitch) return
		try {
			const reply = await post(BASE + '/workspace', { path })
			if (reply.snapshot) store.patch(reply.snapshot)
			jumpTo('chat')
		} catch {
			// Error surfaces inside Panel/Settings.
		}
	}

	const exportFile = useMemo(() => async (markdown: string) => {
		try {
			const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }))
			const link = document.createElement('a')
			link.href = url
			link.download = `Muse-${new Date().toISOString().replace(/[:.]/g, '-')}.md`
			document.body.appendChild(link)
			link.click()
			link.remove()
			setTimeout(() => URL.revokeObjectURL(url), 10_000)
			return true
		} catch {
			return false
		}
	}, [])

	const antigravity = useMemo(() => ({
		canSend: agyBridge.canSend(),
		canAttach: agyBridge.canAttach(),
		onAttachContext: (text: string) => void agyBridge.attachContext(text, { label: 'Muse Code 回复', description: '来自 Muse Code 面板的回复片段' }),
		onSendToChat: (text: string) => void agyBridge.sendToChat(`以下是 Muse Code 的回复：\n\n${text}`),
		onOpenFile: (path: string, line?: number) => void agyBridge.openFile(path, line),
		onOpenLink: (url: string) => void agyBridge.openLink(url),
		exportFile,
		hideBudgetBar: wide,
		onOpenBudget: wide ? () => setBudgetOpenKey(k => k + 1) : undefined,
		cliInfo: hostInfo?.cli ?? null
	}), [agyBridge, wide, exportFile, hostInfo])

	const cliVersion = snapshot.host?.version ?? hostInfo?.cli?.version ?? null

	return (
		<div className="agy-shell" data-wide={wide}>
			{wide && (
				<aside className="agy-rail" aria-label="Muse Code 导航">
					<header className="agy-brand">
						<Mark />
						<h1>Muse Code</h1>
						<small>v{hostInfo?.pluginVersion || '0.8.1'}</small>
					</header>
					<div className="agy-rail-group">
						<h2>当前项目</h2>
						<div className="agy-rail-project" title={workspace || '尚未选择'}>
							<Icon name="folder" size={16} />
							<span>{workspace ? projectName(workspace) : '尚未选择'}</span>
						</div>
						{workspace && <div className="agy-rail-path">{workspace}</div>}
					</div>
					<div className="agy-rail-group">
						<h2>视图</h2>
						<button type="button" className="agy-rail-btn" data-active={!navView || navView === 'chat'} onClick={() => jumpTo('chat')}>
							<Icon name="conversation" size={15} /><span>实时会话</span>
						</button>
						<button type="button" className="agy-rail-btn" data-active={navView === 'native'} onClick={() => jumpTo('native')}>
							<Icon name="resume" size={15} /><span>原生会话恢复</span>
						</button>
						<button type="button" className="agy-rail-btn" data-active={navView === 'records'} onClick={() => jumpTo('records')}>
							<Icon name="history" size={15} /><span>本机记录</span>
						</button>
						<button type="button" className="agy-rail-btn" data-active={navView === 'settings' || navView === 'cli'} onClick={() => jumpTo('settings')}>
							<Icon name="settings" size={15} /><span>设置与诊断</span>
						</button>
					</div>
					{recents.length > 0 && (
						<div className="agy-rail-group">
							<h2>最近项目</h2>
							{recents.map(path => (
								<button key={path} type="button" className="agy-rail-btn" title={path} disabled={!canSwitch} onClick={() => void switchRecent(path)}>
									<Icon name="folder" size={14} /><span>{projectName(path)}</span>
								</button>
							))}
						</div>
					)}
					<div className="agy-rail-bottom">
						<div className="agy-rail-budget">
							<BudgetBar budget={snapshot.budget} antigravity forceOpenKey={budgetOpenKey} />
						</div>
						<div className="agy-rail-cli">
							<i data-ready={Boolean(cliVersion)} />
							<span>Muse CLI</span>
							<small>{cliVersion ? `v${cliVersion}` : '未检测到'}</small>
						</div>
					</div>
				</aside>
			)}
			<main className="agy-main">
				<Panel
					key={workspace || 'no-workspace'}
					antigravity={antigravity}
					initialView={navView}
					initialViewNonce={navNonce}
					initialDraft={intent.draft}
				/>
			</main>
		</div>
	)
}

function AgyRoot() {
	const [ready, setReady] = useState(false)
	const [error, setError] = useState('')
	const [toast, setToast] = useState('')
	const [hostInfo, setHostInfo] = useState<any>(null)
	const [intent, setIntent] = useState<ToolIntent>({ nonce: 0 })
	const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
	const appRef = useRef<McpApp | null>(null)
	const bridgeRef = useRef<any>(null)

	const showToast = (msg: string) => {
		setToast(msg)
		clearTimeout(toastTimer.current)
		toastTimer.current = setTimeout(() => setToast(''), 2400)
	}

	useEffect(() => {
		let alive = true
		let detachTransport: (() => void) | undefined
		const mcpApp = new McpApp({ name: 'light-muse-code', version: '0.8.1' }, {})
		appRef.current = mcpApp
		bridgeRef.current = createAgyHostBridge(
			mcpApp,
			() => {
				const snap = store.get()
				return snap.session?.workspaceRoot ?? snap.workspacePinned ?? snap.workspacePref ?? undefined
			},
			showToast
		)

		const applyIntent = (payload: any) => {
			if (!payload || typeof payload !== 'object') return
			const view = payload.initialView ?? payload.view
			const draft = payload.initialDraft ?? payload.draft
			if (view || draft) {
				setIntent(prev => ({
					view: typeof view === 'string' ? view : prev.view,
					draft: typeof draft === 'string' ? draft : prev.draft,
					nonce: prev.nonce + 1
				}))
			}
		}

		// Register handlers BEFORE connect() so no notification is missed.
		mcpApp.onhostcontextchanged = ctx => applyThemeContext(ctx)
		mcpApp.ontoolinput = ({ arguments: args }) => applyIntent(args)
		mcpApp.ontoolresult = result => applyIntent(result?.structuredContent)

		mcpApp.connect()
			.then(async () => {
				if (!alive) return
				const ctx = mcpApp.getHostContext()
				applyThemeContext(ctx || { theme: 'light' })
				const transport = createMcpTransport(mcpApp)
				detachTransport = connectDesktop(transport)
				setReady(true)
				const infoRes = await mcpApp.callServerTool({ name: 'mc_host_info', arguments: { includeCli: false } }).catch(() => null)
				if (alive && infoRes?.structuredContent) setHostInfo(infoRes.structuredContent)
			})
			.catch(err => {
				if (!alive) return
				setError(err instanceof Error ? err.message : String(err))
			})

		const onPageHide = () => detachTransport?.()
		window.addEventListener('pagehide', onPageHide, { once: true })
		return () => {
			alive = false
			clearTimeout(toastTimer.current)
			window.removeEventListener('pagehide', onPageHide)
			detachTransport?.()
		}
	}, [])

	if (error) return <div className="agy-status-screen" data-error="true" role="alert">无法连接 Muse Code 服务：{error}</div>
	if (!ready || !appRef.current) return <div className="agy-status-screen" role="status">正在连接 Muse Code…</div>
	return <>
		<StudioShell mcpApp={appRef.current} agyBridge={bridgeRef.current} intent={intent} hostInfo={hostInfo} />
		{toast && <div className="agy-toast" role="status">{toast}</div>}
	</>
}

createRoot(document.getElementById('root')!).render(<AgyRoot />)
