import { useEffect, useRef, useState } from 'react'
import { BASE, HIDDEN_KINDS, post, store, useSnapshot } from './store'
import { Icon, Mark } from './icons'
import { MUSE_REPOSITORY } from './repository.js'
import { ApprovalCard, QuestionCard, SandboxNotice } from './notices'
import { BudgetBar } from './budget'
import { APPROVAL_MODES, SettingsStrip } from './settings'
import { Item, Welcome, type TranscriptActions } from './transcript'
import { Records } from './records'
import { fitsPrompt } from './record-format'

const statuses: Record<string, string> = {
	idle: '空闲', starting: '启动中', running: '运行中', error: '出错', off: '已关闭'
}

const MAX_BODY_BYTES = 64 * 1024
const WARN_DRAFT_BYTES = 16 * 1024
const MAX_HISTORY = 30

const starHint = '打开 Muse Code 的 GitHub 仓库，点击右上角的 Star 支持项目'

const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null
function utf8Bytes(text: string): number {
	return encoder ? encoder.encode(text).length : text.length * 3
}

function errorText(error: unknown) {
	return error instanceof Error ? error.message : String(error)
}

function formatDuration(ms: unknown): string {
	const num = Number(ms)
	if (!Number.isFinite(num) || num < 0) return ''
	if (num < 1000) return `${Math.round(num)}ms`
	const sec = num / 1000
	if (sec < 60) return `${sec.toFixed(sec < 10 ? 1 : 0)}s`
	const min = Math.floor(sec / 60)
	const rem = Math.round(sec % 60)
	return `${min}m${rem}s`
}

type SlashCommand = {
	id: string
	cmd: string
	label: string
	hint: string
}

function slashCommands(running: boolean, active: boolean): SlashCommand[] {
	const list: SlashCommand[] = [
		{ id: 'model', cmd: '/model', label: '切换模型', hint: '打开模型选择器' },
		{ id: 'effort', cmd: '/effort', label: '推理档位', hint: '调整思考强度' },
		{ id: 'mode', cmd: '/mode', label: '审批模式', hint: '修改工具执行审批规则' },
		{ id: 'workspace', cmd: '/workspace', label: '切换工作区', hint: '选择项目目录或最近项目' },
		{ id: 'records', cmd: '/records', label: '本机记录', hint: '浏览、搜索和导出副本' },
		{ id: 'resume', cmd: '/resume', label: '恢复会话', hint: '从原生 Muse 日志继续' },
		{ id: 'budget', cmd: '/budget', label: '花费管理', hint: '查看花费排行与调整上限' },
		{ id: 'cli', cmd: '/cli', label: 'CLI 诊断', hint: '检查版本、额度与本机会话' }
	]
	if (running) list.unshift({ id: 'stop', cmd: '/stop', label: '停止回合', hint: '打断当前运行中的任务' })
	if (active && !running) list.push({ id: 'new', cmd: '/new', label: '新会话', hint: '结束当前并重新开启会话' })
	return list
}

function Composer({ snapshot, sessionId, onOpen, onAction, onSent, input, draft, setDraft, desktop, antigravity }: any) {
	const [error, setError] = useState('')
	const [sending, setSending] = useState(false)
	const [stopping, setStopping] = useState(false)
	const [paletteIndex, setPaletteIndex] = useState(0)
	const [history, setHistory] = useState<string[]>([])
	const [historyCursor, setHistoryCursor] = useState(-1)
	const savedDraft = useRef('')
	const busy = useRef(false)
	const running = snapshot.status === 'running'
	const active = snapshot.enabled === true && !!snapshot.session
	const locked = snapshot.budget?.locked
	const disabled = locked || snapshot.disconnected || snapshot.status === 'starting' || snapshot.resumingNative
	const model = snapshot.session?.providerId === 'echo' ? 'Echo · 离线' : snapshot.session?.modelId ?? snapshot.modelIdPref ?? '默认模型'
	const mode = APPROVAL_MODES.find(option => option.value === snapshot.session?.approvalMode)
	const workspace = snapshot.session?.workspaceRoot ?? snapshot.workspacePref ?? ''
	const fallbackLabel = antigravity ? '选择项目' : '跟随 DSH'
	const folder = workspace.split(/[\\/]/).filter(Boolean).pop() ?? fallbackLabel

	const draftBytes = draft.length > 4000 ? utf8Bytes(draft) : 0
	const isSlash = draft.startsWith('/') && !draft.includes('\n') && !disabled
	const matchingCommands = isSlash
		? (() => {
			const q = draft.slice(1).trim().toLowerCase()
			return slashCommands(running, active).filter(item =>
				!q || item.cmd.slice(1).startsWith(q) || item.label.includes(q)
			)
		})()
		: []

	useEffect(() => {
		setPaletteIndex(0)
	}, [draft])

	const modeButton = mode && <button type="button" className="mc-btn mc-mode-button" data-shortcut="mode"
		onClick={() => onOpen('mode')} title={mode.label}>
		<Icon name="mode" size={15}/>{mode.short}
	</button>

	async function runSlash(item: SlashCommand) {
		setDraft('')
		setError('')
		if (item.id === 'stop') {
			setStopping(true)
			try { await post(BASE + '/interrupt') } catch (reason) { setError(errorText(reason)) }
			finally { setStopping(false) }
			return
		}
		if (item.id === 'new') {
			try {
				await post(BASE + '/enable', { enabled: false, sessionId })
				const reply = await post(BASE + '/enable', { enabled: true, sessionId })
				if (reply.snapshot) store.patch(reply.snapshot)
			} catch (reason) {
				setError(errorText(reason))
			}
			return
		}
		if (item.id === 'budget') {
			onAction?.('budget')
			return
		}
		if (item.id === 'resume') {
			onOpen('native')
			return
		}
		onOpen(item.id)
	}

	async function send() {
		if (busy.current || disabled || !draft.trim()) return
		if (!fitsPrompt(draft, sessionId)) return setError('任务超过 64 KiB，请删减后再发送。')
		const trimmed = draft.trim()
		busy.current = true
		setSending(true)
		setError('')
		try {
			await post(BASE + '/prompt', { text: trimmed, steer: running, sessionId })
			setHistory(prev => {
				const deduped = prev[0] === trimmed ? prev : [trimmed, ...prev.filter(item => item !== trimmed)]
				return deduped.slice(0, MAX_HISTORY)
			})
			setHistoryCursor(-1)
			savedDraft.current = ''
			// A slow response must not erase the next message.
			setDraft((current: string) => current === draft ? '' : current)
			store.patch({ lastError: null })
			onSent()
		} catch (reason) {
			setError(errorText(reason))
		} finally {
			busy.current = false
			setSending(false)
		}
	}

	const usedTokens = snapshot.usage?.usedTokens
	const windowTokens = snapshot.usage?.windowTokens
	const pressure = String(snapshot.usage?.pressure ?? '').toLowerCase()
	const usageRatio = usedTokens != null && windowTokens > 0 ? Math.min(1, Math.max(0, usedTokens / windowTokens)) : null
	const usageTone = pressure === 'critical' || (usageRatio !== null && usageRatio >= 0.9)
		? 'danger'
		: pressure === 'high' || (usageRatio !== null && usageRatio >= 0.7)
			? 'warn'
			: 'ok'
	const lastTurnLabel = formatDuration(snapshot.lastTurn?.durationMs)

	return <div className="mc-compose">
		{error || snapshot.lastError ? <div className="mc-error" role="alert">{error || String(snapshot.lastError)}</div> : null}
		{!desktop && <div className="mc-context">
			<button type="button" className="mc-btn" data-shortcut="workspace" title={workspace || fallbackLabel} aria-label={'切换工作区，当前为 ' + folder} onClick={() => onOpen('workspace')}>
				<Icon name="folder" size={15} /><span>{folder}</span>
			</button>
			{modeButton}
		</div>}
		{isSlash && matchingCommands.length > 0 && <div className="mc-slash" role="listbox" aria-label="快捷命令">
			{matchingCommands.map((item, idx) => (
				<button key={item.id} type="button" role="option" aria-selected={idx === paletteIndex}
					className="mc-btn mc-slash-item" onClick={() => void runSlash(item)}>
					<code>{item.cmd}</code>
					<span>{item.label}</span>
					<small>{item.hint}</small>
				</button>
			))}
		</div>}
		<div className="mc-editor">
			<textarea ref={input} rows={2} value={draft} aria-label="给 Muse 的任务" disabled={disabled}
				placeholder={locked ? '已触发花费上限，请先解锁。' : running ? '补充这一轮的要求…' : '描述任务，输入 / 查看快捷命令…'}
				onChange={event => {
					setDraft(event.target.value)
					if (historyCursor !== -1) setHistoryCursor(-1)
				}}
				onKeyDown={event => {
					if (event.nativeEvent.isComposing || event.keyCode === 229) return
					if (isSlash && matchingCommands.length > 0) {
						if (event.key === 'ArrowDown') {
							event.preventDefault()
							setPaletteIndex(i => (i + 1) % matchingCommands.length)
							return
						}
						if (event.key === 'ArrowUp') {
							event.preventDefault()
							setPaletteIndex(i => (i - 1 + matchingCommands.length) % matchingCommands.length)
							return
						}
						if (event.key === 'Escape') {
							event.preventDefault()
							setDraft('')
							return
						}
						if (event.key === 'Enter' && !event.shiftKey) {
							event.preventDefault()
							if (!event.repeat) void runSlash(matchingCommands[paletteIndex] ?? matchingCommands[0])
							return
						}
					}
					if (!isSlash && history.length > 0) {
						const el = event.currentTarget
						const atStart = el.selectionStart === 0 && el.selectionEnd === 0
						const atEnd = el.selectionStart === draft.length && el.selectionEnd === draft.length
						if (event.key === 'ArrowUp' && atStart && !draft.includes('\n')) {
							const next = historyCursor + 1
							if (next < history.length) {
								event.preventDefault()
								if (historyCursor === -1) savedDraft.current = draft
								setHistoryCursor(next)
								setDraft(history[next])
								return
							}
						}
						if (event.key === 'ArrowDown' && historyCursor >= 0 && atEnd) {
							event.preventDefault()
							const next = historyCursor - 1
							setHistoryCursor(next)
							setDraft(next >= 0 ? history[next] : savedDraft.current)
							return
						}
					}
					if (event.key !== 'Enter' || event.shiftKey) return
					event.preventDefault()
					if (!event.repeat) void send()
				}}
			/>
			<div className="mc-toolbar">
				<button type="button" className="mc-btn mc-model" data-shortcut="model" title={model} aria-label={'切换模型，当前为 ' + model} onClick={() => onOpen('model')}>
					<Icon name="model" /><span>{model}</span><Icon name="down" size={13} />
				</button>
				{desktop && modeButton}
				<div className="mc-actions">
					{running && <button type="button" className="mc-btn mc-stop" disabled={stopping} onClick={async () => {
						setStopping(true)
						try { await post(BASE + '/interrupt') } catch (reason) { setError(errorText(reason)) }
						finally { setStopping(false) }
					}}><Icon name="stop" size={13} />停止</button>}
					<button type="button" className="mc-btn mc-primary mc-send" disabled={disabled || sending || !draft.trim()}
						onClick={send} title={running ? '插入当前回合' : '回车发送'}>
						{sending ? '发送中' : running ? '补充' : '发送'}<Icon name="up" size={16} />
					</button>
				</div>
			</div>
		</div>
		<div className="mc-foot">
			{usedTokens != null && <span className="mc-ctx" data-tone={usageTone} title="上下文用量">
				{usageRatio !== null && <span className="mc-ctx-track" aria-hidden={true}>
					<span className="mc-ctx-fill" style={{ width: `${Math.round(usageRatio * 100)}%` }} />
				</span>}
				<span>
					{Math.round(usedTokens / 100) / 10}k / {windowTokens ? Math.round(windowTokens / 1000) + 'k' : '?'}
					{usageRatio !== null ? ` (${Math.round(usageRatio * 100)}%)` : ''}
				</span>
			</span>}
			{lastTurnLabel && <span className="mc-turn-time" title="上一回合耗时">上轮 {lastTurnLabel}</span>}
			{draftBytes > WARN_DRAFT_BYTES && <span className="mc-draft-bytes" data-tone={draftBytes > MAX_BODY_BYTES - 2048 ? 'danger' : 'warn'}>
				{(draftBytes / 1024).toFixed(1)} / 64 KiB
			</span>}
			<span>回车发送　Shift + 回车换行</span>
		</div>
	</div>
}

function StartSession({ sessionId, snapshot, antigravity, onOpenWorkspace, onOpenNative }: any) {
	const [starting, setStarting] = useState(false)
	const [error, setError] = useState('')
	const needsWorkspace = !!antigravity && !(snapshot.workspacePinned || snapshot.workspacePref)
	async function start() {
		setStarting(true)
		setError('')
		try {
			const payload = await post(BASE + '/enable', { enabled: true, sessionId })
			if (payload.snapshot) store.patch(payload.snapshot)
		} catch (reason) {
			setError(errorText(reason))
		} finally {
			setStarting(false)
		}
	}
	return <div className="mc-off">
		<h2>{snapshot.needsRestart ? '会话已结束' : needsWorkspace ? '选择项目目录' : 'Muse Code 已关闭'}</h2>
		{needsWorkspace && <p className="mc-hint">先设置一个可访问的项目目录，再开启或恢复 Muse 会话。</p>}
		{error || snapshot.lastError ? <div className="mc-error" role="alert">{error || String(snapshot.lastError)}</div> : null}
		<div className="mc-opt-row mc-off-actions">
			{needsWorkspace
				? <button type="button" className="mc-btn mc-primary" onClick={onOpenWorkspace}><Icon name="folder" size={16} />选择工作区</button>
				: <button type="button" className="mc-btn mc-primary" onClick={start} disabled={starting || snapshot.disconnected}>
					{starting ? '正在启动…' : snapshot.needsRestart ? '重新启动 Muse 会话' : '开启 Muse 会话'}
				</button>}
			{!needsWorkspace && antigravity && <button type="button" className="mc-btn" onClick={onOpenNative} disabled={snapshot.disconnected}>
				<Icon name="resume" size={16} />恢复会话
			</button>}
		</div>
	</div>
}

const VALID_INITIAL_VIEWS = new Set(['records', 'native', 'settings', 'all', 'model', 'effort', 'mode', 'workspace', 'cli', 'key'])

export function Panel(props: any) {
	const desktop = props.desktop
	const antigravity = props.antigravity
	const snapshot = useSnapshot()
	const workspace = snapshot.workspacePref ?? snapshot.session?.workspaceRoot ?? snapshot.workspacePinned ?? ''
	const [pendingDraft, updateDraft] = useState({ workspace, text: props.initialDraft || '' })
	const draft = pendingDraft.workspace === workspace ? pendingDraft.text : ''
	function setDraft(value: string | ((current: string) => string)) {
		updateDraft(current => {
			if (typeof value === 'string') return { workspace, text: value }
			return current.workspace === workspace ? { workspace, text: value(current.text) } : current
		})
	}
	const [settings, setSettings] = useState(() => {
		const view = props.initialView
		if (view === 'settings') return 'all'
		return VALID_INITIAL_VIEWS.has(view) ? view : ''
	})
	const [budgetOpenKey, setBudgetOpenKey] = useState(() => (props.initialView === 'budget' ? 1 : 0))
	const [away, setAway] = useState(false)
	const [elapsedSec, setElapsedSec] = useState(0)
	const scroller = useRef<HTMLDivElement>(null)
	const input = useRef<HTMLTextAreaElement>(null)
	const back = useRef<HTMLButtonElement>(null)
	const chat = useRef<HTMLDivElement>(null)
	const previous = useRef('')
	const previousSession = useRef(snapshot.session?.sessionId)
	const useTabInfo = props.useTabInfo ?? (() => undefined)
	const info = useTabInfo()
	const locked = snapshot.budget?.locked === true
	const pending = snapshot.approvals.length + snapshot.questions.length
	const running = snapshot.status === 'running'
	const items = snapshot.items.filter((item: any) => !HIDDEN_KINDS.has(item.kind))
	const records = settings === 'records' || settings === 'native'
	const status = locked ? '已锁定' : snapshot.disconnected ? '重连中' : statuses[snapshot.status] ?? '已关闭'

	useEffect(() => {
		if (typeof props.initialDraft === 'string' && props.initialDraft.trim()) {
			setDraft(props.initialDraft)
		}
	}, [props.initialDraft])

	useEffect(() => {
		const view = props.initialView
		if (!view) return
		if (view === 'budget') {
			setSettings('')
			if (antigravity?.onOpenBudget) antigravity.onOpenBudget()
			else setBudgetOpenKey(k => k + 1)
		} else if (view === 'chat') {
			setSettings('')
		} else if (view === 'settings') {
			setSettings('all')
		} else if (VALID_INITIAL_VIEWS.has(view)) {
			setSettings(view)
		}
	}, [props.initialView, props.initialViewNonce])

	useEffect(() => {
		if (!running) {
			setElapsedSec(0)
			return
		}
		const startedAt = Number(snapshot.lastTurn?.startedAt) || Date.now()
		const tick = () => setElapsedSec(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)))
		tick()
		const timer = setInterval(tick, 1000)
		// Avoid pinning Node-based render harnesses that do not unmount components.
		if (typeof (timer as any)?.unref === 'function') (timer as any).unref()
		return () => clearInterval(timer)
	}, [running, snapshot.lastTurn?.turnId, snapshot.lastTurn?.startedAt])

	useEffect(() => { store.tabId = info?.tab?.id }, [info?.tab?.id])
	useEffect(() => {
		if (previousSession.current !== snapshot.session?.sessionId) {
			setAway(false)
			if (records) setSettings('')
		}
		previousSession.current = snapshot.session?.sessionId
	}, [snapshot.session?.sessionId, records])
	useEffect(() => {
		if (settings && !records) back.current?.focus()
		else if (records) return
		else if (previous.current === 'quote') input.current?.focus()
		else if (previous.current) {
			const trigger = chat.current?.querySelector<HTMLButtonElement>('[data-shortcut="' + previous.current + '"]')
			const target = trigger ?? chat.current?.querySelector<HTMLButtonElement>('[data-shortcut="all"]')
			target?.focus()
		}
	}, [settings])
	useEffect(() => {
		if (locked || pending > 0) setSettings('')
	}, [locked, pending])
	const open = (section: string) => {
		previous.current = section
		setSettings(section)
	}
	const handleAction = (action: string) => {
		if (action === 'budget') {
			if (desktop?.onOpenBudget) desktop.onOpenBudget()
			else if (antigravity?.onOpenBudget) antigravity.onOpenBudget()
			else setBudgetOpenKey(k => k + 1)
		}
	}
	useEffect(() => {
		if (snapshot.requestNative) {
			store.patch({ requestNative: false })
			open('native')
			return
		}
		if (snapshot.requestRecords && !desktop) {
			store.patch({ requestRecords: false })
			open('records')
		}
	}, [snapshot.requestRecords, snapshot.requestNative])
	const latest = () => {
		if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight
		setAway(false)
	}
	useEffect(() => {
		if (!away && !settings && snapshot.items.length) latest()
	}, [snapshot.items, pending, settings, away])
	useEffect(() => {
		const node = scroller.current
		if (!node || away || settings || !items.length || typeof ResizeObserver === 'undefined') return
		const observer = new ResizeObserver(() => { node.scrollTop = node.scrollHeight })
		observer.observe(node)
		return () => observer.disconnect()
	}, [away, settings, items.length, snapshot.enabled])
	const choose = (task: string) => {
		setDraft(draft.trim() ? draft + '\n' + task : task)
		input.current?.focus()
	}

	const transcriptActions: TranscriptActions = {
		onQuote: (text: string) => {
			const quoted = text.trim().split('\n').slice(0, 12).map(line => `> ${line}`).join('\n')
			setDraft(current => (current.trim() ? `${current.trim()}\n\n${quoted}\n` : `${quoted}\n`))
			input.current?.focus()
		},
		onAttachContext: antigravity?.canAttach ? (text: string) => antigravity.onAttachContext?.(text) : undefined,
		onSendToChat: antigravity?.canSend ? (text: string) => antigravity.onSendToChat?.(text) : undefined,
		onOpenFile: antigravity?.onOpenFile ? (path: string, line?: number) => antigravity.onOpenFile(path, line) : undefined,
		onOpenLink: antigravity?.onOpenLink ? (url: string) => antigravity.onOpenLink(url) : undefined
	}

	const showBudgetBar = !desktop && !antigravity?.hideBudgetBar

	return <div className="mc-root" onKeyDown={event => {
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f' && !settings && !pending && !event.nativeEvent.isComposing) {
			event.preventDefault()
			open('records')
		}
		if (event.key === 'Escape' && settings && !event.nativeEvent.isComposing) {
			event.stopPropagation()
			setSettings('')
		}
	}}>
		{records && <Records key={workspace} snapshot={snapshot} workspace={workspace} draft={draft} sessionId={props.sessionId}
			startNative={settings === 'native'} desktop={!!desktop}
			exportFile={desktop?.exportFile ?? antigravity?.exportFile} close={() => setSettings('')} applyDraft={text => {
				setDraft(text)
				previous.current = 'quote'
				setSettings('')
			}} />}
		{settings && !records && <div className="mc-settings">
			<div className="mc-head">
				<button className="mc-btn mc-back" type="button" ref={back} aria-label="返回会话" onClick={() => setSettings('')}><Icon name="back" size={19} /></button>
				<strong>会话设置</strong>
				<button className="mc-btn mc-settings-btn" type="button" onClick={() => setSettings('')}>完成</button>
			</div>
			<SettingsStrip sessionId={props.sessionId} initial={settings} desktop={desktop} antigravity={antigravity} />
		</div>}
		<div className="mc-chat" ref={chat} hidden={!!settings}>
			<div className="mc-head">
				{desktop ? <strong className="desktop-title">项目会话</strong> : <><Mark /><strong>Muse Code</strong></>}
				<span role="status" className="mc-status" data-status={locked || snapshot.disconnected ? 'error' : snapshot.status}>{status}</span>
				{pending > 0 && <span className="dsw-mc-badge">{pending}</span>}
				<div className="mc-head-tools">
					<a className="mc-star" href={MUSE_REPOSITORY} target="_blank" rel="noopener noreferrer"
						title={starHint} aria-label={starHint} draggable={false}
						onClick={event => {
							if (desktop?.openRepository) {
								event.preventDefault()
								desktop.openRepository()
							} else if (antigravity?.onOpenLink) {
								event.preventDefault()
								antigravity.onOpenLink(MUSE_REPOSITORY)
							}
						}}>
						<Icon name="star" size={15}/><span><span className="mc-star-platform">GitHub </span>Star</span>
					</a>
					<button type="button" className="mc-btn mc-record-button" data-shortcut="records" aria-label="会话记录"
						data-auto={!!snapshot.historyAuto} title={snapshot.historyAuto ? '会话记录 · 本次自动保存已开启' : '会话记录 (Ctrl / ⌘ + F)'} onClick={() => open('records')}>
						<Icon name="history" size={18} /><span>记录</span>
					</button>
					<button type="button" className="mc-btn mc-settings-btn" data-shortcut="all" aria-label="会话设置" title="会话设置" onClick={() => open('all')}>
						<Icon name="settings" size={18} /><span>设置</span>
					</button>
				</div>
			</div>
			{snapshot.historyError && <div role="alert" className="mc-error mc-record-error">{snapshot.historyError}</div>}
			{showBudgetBar && <BudgetBar budget={snapshot.budget} antigravity={!!antigravity} forceOpenKey={budgetOpenKey} />}
			{snapshot.enabled ? <>
				{snapshot.session?.resumed && <div className="mc-resumed" role="status" title={snapshot.session.sessionId}>
					<Icon name="resume" size={15} /><strong>已恢复</strong><span>{snapshot.session.title || snapshot.session.sessionId}</span>
					{snapshot.session.historyLimited && <small>仅显示部分历史</small>}
				</div>}
				<SandboxNotice />
				{pending > 0 && <div className="mc-attention">
					{snapshot.approvals.map((approval: any) => <ApprovalCard key={approval.approvalId} approval={approval} />)}
					{snapshot.questions.map((question: any) => <QuestionCard key={question.userInputId} question={question} />)}
				</div>}
				<div className="mc-history">
					<div className="mc-scroll" ref={scroller} role="log" aria-label="Muse 会话" onScroll={({ currentTarget: node }) => {
						setAway(node.scrollHeight - node.scrollTop - node.clientHeight > 60)
					}}>
						{items.length === 0 && !running && !locked && !pending && <Welcome onChoose={choose} />}
						{items.map((item: any) => <Item key={item.itemId} item={item} actions={transcriptActions} />)}
						{running && <div className="mc-live" role="status"><span className="dsw-mc-spinner" />{pending ? '等待你的回复' : `Muse 正在处理…${elapsedSec > 0 ? ` ${elapsedSec}s` : ''}`}</div>}
					</div>
					{away && <button type="button" className="mc-btn mc-jump" onClick={latest}><Icon name="jump" size={14}/>回到最新</button>}
				</div>
				<Composer {...{ snapshot, draft, setDraft, input, desktop, antigravity }} sessionId={props.sessionId} onOpen={open} onAction={handleAction} onSent={latest} />
			</> : desktop ? desktop.startPage : !locked && <StartSession sessionId={props.sessionId} snapshot={snapshot} antigravity={antigravity} onOpenWorkspace={() => open('workspace')} onOpenNative={() => open('native')} />}
		</div>
	</div>
}
