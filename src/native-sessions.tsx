import { useEffect, useRef, useState } from 'react'
import { BASE, post, store } from './store'
import { author, type Message } from './record-format'
import { dateLabel, Match } from './record-reader'
import { Icon } from './icons'

type NativeSession = {
	id: string, recordId: string, title: string, turnCount: number, updatedAt: string,
	providerId: string, modelId?: string, occupied?: boolean
}
type Preview = NativeSession & { messages: Message[], limited: boolean, approvalMode?: string, queued?: number }
type Props = {
	snapshot: any, workspace: string, sourceSessionId?: string, recordId?: string, shared: boolean, close: () => void
}
const endpoint = BASE + '/sessions'
const when = (stamp: string) => Number.isFinite(Date.parse(stamp)) ? dateLabel(Date.parse(stamp)) : '时间未知'
const describe = (error: unknown) => error instanceof Error ? error.message : String(error)
const providerName = (row: NativeSession) => row.modelId || (row.providerId === 'echo' ? 'Echo · 离线' : row.providerId)

function blockReason(snapshot: any) {
	if (snapshot.budget?.locked) return '请先解除花费锁定。'
	if (snapshot.disconnected) return '等待与宿主重新连接。'
	if (snapshot.status === 'running' || snapshot.status === 'starting') return '请等当前回合结束后再恢复。'
	if (snapshot.approvals.length || snapshot.questions.length) return '请先处理当前会话的审批和提问。'
	return ''
}

function SessionPreview({ entry, workspace, snapshot, shared, onBack, onResume, confirming, confirm }: {
	entry: Preview, workspace: string, snapshot: any, shared: boolean, onBack: () => void, onResume: () => void,
	confirming: boolean, confirm: (next: boolean) => void
}) {
	const busy = snapshot.resumingNative
	const blocked = blockReason(snapshot)
	const heading = useRef<HTMLHeadingElement>(null)
	const cancel = useRef<HTMLButtonElement>(null)
	const start = useRef<HTMLButtonElement>(null)
	const wasConfirming = useRef(false)
	useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [entry.id])
	useEffect(() => {
		if (confirming) cancel.current?.focus()
		else if (wasConfirming.current) start.current?.focus()
		wasConfirming.current = confirming
	}, [confirming])

	return <section className="mc-reader mc-native-preview" aria-label="Muse 会话预览">
		<header className="mc-reader-head">
			<button type="button" className="mc-btn mc-list-back" aria-label="返回会话列表" onClick={onBack} disabled={busy}>
				<Icon name="list" size={18} />
			</button>
			<div className="mc-reader-heading">
				<h2 tabIndex={-1} ref={heading}>{entry.title}</h2>
				<p>{when(entry.updatedAt)} · {entry.turnCount} 轮 · {providerName(entry)}</p>
			</div>
		</header>
		<div className="mc-reader-body" key={entry.id} tabIndex={0} aria-label="原会话最近的消息">
			{entry.limited && <p className="mc-hint">这里只预览部分消息。恢复时由 Muse 加载原会话。</p>}
			{!entry.messages.length && <p className="mc-hint">CLI 未返回可预览的消息。请核对会话编号和项目。</p>}
			{entry.messages.map((item, i) => <article key={i}>
				<div className="mc-who"><strong data-kind={item.kind}>{author(item)}</strong></div>
				<div className="mc-bubble">{item.text}</div>
			</article>)}
		</div>
		<footer className="mc-reader-foot mc-resume-foot">
			{confirming ? <div className="mc-resume-confirm">
				<strong>{snapshot.session ? '结束当前会话并恢复这条会话？' : '在此项目恢复原会话？'}</strong>
				<p className="mc-native-path">{workspace}</p>
				<p>将沿用原会话的上下文和权限。{entry.queued ? '原会话有 ' + entry.queued + ' 项排队任务，可能继续运行并产生费用。' : '后续任务可能产生费用。'}{snapshot.enabled && '未发送的草稿会保留。'}</p>
				{shared && <p>恢复后，Harness 主聊天工具可读取并继续此会话。</p>}
				{entry.approvalMode === 'allowAll' && <p className="mc-error" role="alert">原会话为全部允许模式，命令可能不经逐条审批直接执行。</p>}
				{snapshot.disableSandbox && <p className="mc-error" role="alert">当前已关闭沙箱，命令可能直接执行。</p>}
				<div className="mc-record-controls">
					<button className="mc-btn" type="button" ref={cancel} disabled={busy} onClick={() => confirm(false)}>取消</button>
					<button className="mc-btn mc-primary" type="button" disabled={busy || !!blocked} onClick={onResume}>
						{busy ? '正在恢复…' : '确认恢复'}
					</button>
				</div>
			</div> : <div className="mc-record-controls">
				<span className="mc-session-id" title={entry.id}>ID · {entry.id}</span>
				<button className="mc-btn mc-primary" type="button" ref={start} disabled={!!blocked || busy} onClick={() => confirm(true)}>
					<Icon name="resume" />恢复此会话
				</button>
			</div>}
			{blocked && <p role="status">{blocked}</p>}
		</footer>
	</section>
}

export function NativeSessions({ snapshot, workspace, sourceSessionId, recordId, shared, close }: Props) {
	const [folder, setFolder] = useState(workspace)
	const [rows, setRows] = useState<NativeSession[]>([])
	const [cursor, setCursor] = useState<string | null>(null)
	const [detail, setDetail] = useState<Preview>()
	const [query, setQuery] = useState('')
	const [loading, setLoading] = useState('')
	const [error, setError] = useState('')
	const [note, setNote] = useState('')
	const [confirming, confirm] = useState(false)
	const search = useRef<HTMLInputElement>(null)
	const version = useRef(0)
	const submitting = useRef(false)
	const busy = !!snapshot.resumingNative
	const term = query.trim().toLowerCase()
	const filtered = rows.filter(row => [row.title, row.id, row.modelId ?? ''].some(value => value.toLowerCase().includes(term)))

	async function preview(row: NativeSession, project: string) {
		if (submitting.current) return
		const current = ++version.current
		confirm(false)
		setError('')
		setNote('')
		setDetail(undefined)
		setLoading('正在读取原会话…')
		try {
			const response = await post(endpoint, { action: 'preview', workspace: project, id: row.id, providerId: row.providerId, sourceSessionId })
			if (version.current === current) setDetail(response.entry)
		} catch (reason) {
			if (version.current === current) setError(describe(reason))
		} finally {
			if (version.current === current) setLoading('')
		}
	}

	async function load(after?: string | null) {
		if (submitting.current) return
		const current = ++version.current
		setError('')
		setNote('')
		setLoading('正在查找 Muse 会话…')
		if (!after) { setRows([]); setDetail(undefined); setCursor(null); confirm(false) }
		try {
			const page = await post(endpoint, { action: 'list', workspace: folder, sourceSessionId, cursor: after ?? undefined })
			if (current !== version.current) return
			setFolder(page.workspace)
			setCursor(page.nextCursor ?? null)
			const combined: NativeSession[] = [...(after ? rows : []), ...page.sessions]
			setRows([...new Map(combined.map(row => [row.id, row])).values()])
			if (recordId) {
				const match = combined.find(row => row.recordId === recordId)
				if (match && match.id === snapshot.session?.sessionId) setNote('该副本对应的 Muse 会话已打开。')
				else if (match && !match.occupied) await preview(match, page.workspace)
				else if (match) setNote('原会话正在运行，请在原窗口结束任务后再试。')
				else setNote(page.nextCursor ? '这一页未找到对应会话。可加载更多继续查找。' : '未找到对应的 Muse 日志。本机副本仍可查看和引用。')
			}
		} catch (reason) {
			if (current === version.current) setError(describe(reason))
		} finally {
			if (current === version.current) setLoading('')
		}
	}
	useEffect(() => { void load(); return () => { version.current++ } }, [workspace, recordId, sourceSessionId])
	useEffect(() => { if (!detail) search.current?.focus() }, [detail?.id])

	async function resume() {
		if (!detail || !confirming || submitting.current || blockReason(snapshot)) return
		submitting.current = true
		setError('')
		const expectedSessionId = snapshot.session?.sessionId ?? null
		store.patch({ resumingNative: true })
		try {
			const reply = await post(endpoint, {
				action: 'resume', id: detail.id, providerId: detail.providerId, workspace: folder, sourceSessionId,
				confirm: true, expectedSessionId, confirmUnsandboxed: snapshot.disableSandbox === true
			})
			if (!reply.snapshot?.session?.resumed || reply.snapshot.session.sessionId !== detail.id) throw new Error('未能确认原会话编号，请刷新查看状态。')
			// Panel closes the reader on the session ID change, via either
			// transport. A late reply must not close a newly opened reader
			// or rewind the stream while the previous host was shutting down.
			if ((store.get().session?.sessionId ?? null) === expectedSessionId) store.patch(reply.snapshot)
		} catch (reason) {
			confirm(false)
			setError(describe(reason))
		} finally {
			store.patch({ resumingNative: false })
			submitting.current = false
		}
	}

	const back = () => { version.current++; setDetail(undefined); confirm(false); setLoading(''); setError('') }
	return <div className="mc-native" onKeyDown={event => {
		if (event.nativeEvent.isComposing) return
		if (event.key === 'Escape') {
			event.stopPropagation()
			if (busy) return
			if (confirming) confirm(false)
			else if (detail) back()
			else if (query) setQuery('')
			else close()
		}
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f' && !busy) {
			event.preventDefault(); event.stopPropagation(); back(); search.current?.select()
		}
	}}>
		{error && <div className="mc-error mc-native-notice" role="alert">{error}</div>}
		{note && <div className="mc-hint mc-native-notice" role="status">{note}</div>}
		<div className="mc-archive-layout" data-reading={!!detail}>
			<section className="mc-record-list" aria-label="Muse 原生会话">
				<div className="mc-record-search">
					<Icon name="search" />
					<input type="search" className="mc-input" ref={search} aria-label="搜索已加载的 Muse 会话" placeholder="搜索标题、模型或编号"
						maxLength={120} value={query} onChange={event => setQuery(event.target.value)} disabled={busy} />
				</div>
				<div className="mc-record-caption" role="status">
					<span>{loading || (term ? '匹配 ' + filtered.length + ' 条' : '当前项目 · ' + rows.length + ' 条')}</span>
					<button type="button" className="mc-btn" disabled={!!loading || busy} onClick={() => void load()} aria-label="刷新 Muse 会话" title="刷新 Muse 会话"><Icon name="refresh" /></button>
				</div>
				<div className="mc-record-rows" aria-busy={!!loading}>
					{filtered.map(row => {
						const current = row.id === snapshot.session?.sessionId
						return <button key={row.id} className="mc-btn mc-record-row" data-native={row.id} type="button" title={row.id}
							aria-current={row.id === detail?.id} disabled={busy || current || row.occupied || !!loading} onClick={() => void preview(row, folder)}>
							<span className="mc-record-name"><strong><Match text={row.title} query={term} /></strong>
								{(current || row.occupied) && <small>{current ? '当前' : '运行中'}</small>}</span>
							<span className="mc-record-preview">{providerName(row)}</span>
							<small>{when(row.updatedAt)} · {row.turnCount} 轮</small>
						</button>
					})}
					{!loading && !filtered.length && !error && <p className="mc-hint">{term ? '已加载的会话中没有匹配项。' : '这个项目还没有可恢复的 Muse 会话。'}</p>}
					{cursor && <button type="button" className="mc-btn mc-more-sessions" disabled={!!loading || busy} onClick={() => void load(cursor)}>加载更多</button>}
				</div>
			</section>
			{detail ? <SessionPreview entry={detail} workspace={folder} snapshot={snapshot} onBack={back} onResume={resume} {...{confirming, confirm, shared}} />
				: <div className="mc-record-blank"><Icon name="resume" size={28} /><h2>继续之前的工作</h2>
					<p>选择一条 Muse 会话，预览消息并恢复原上下文。</p></div>}
		</div>
	</div>
}
