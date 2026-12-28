import { useEffect, useRef, useState } from 'react'
import { BASE, post, store } from './store'
import { isMessage } from '../lib/conversation.js'
import { Icon } from './icons'
import { NativeSessions } from './native-sessions'
import { conversation, fitsPrompt, quoteMessages, type Message } from './record-format'
import { dateLabel, Match, RecordReader, type RecordDetail, type Summary, type ExportFile } from './record-reader'

type Results = { entries: Summary[], unreadable: number, total: number, limit: number }
type Props = {
	snapshot: any, workspace: string, sessionId?: string, draft: string, exportFile?: ExportFile,
	startNative: boolean, desktop: boolean,
	close: () => void, applyDraft: (text: string) => void
}

function message(error: unknown) {
	return error instanceof Error ? error.message : String(error)
}

function Row({ entry, active, query, open }: { entry: Summary, active: boolean, query: string, open: () => void }) {
	return <button type="button" data-record={entry.id} className="mc-btn mc-record-row" aria-current={active} onClick={open}>
		<span className="mc-record-name">
			{entry.pinned && <span aria-label="已置顶"><Icon name="pin" size={13} /></span>}
			<strong><Match text={entry.title} query={query} /></strong>
		</span>
		<span className="mc-record-preview"><Match text={entry.preview} query={query} /></span>
		<small>{dateLabel(entry.savedAt)} · {entry.count} 条消息</small>
	</button>
}

export function Records({ snapshot, workspace, sessionId, draft, close, applyDraft, exportFile, startNative, desktop }: Props) {
	const [native, setNative] = useState(startNative)
	const [original, setOriginal] = useState<string>()
	const [query, setQuery] = useState('')
	const [result, setResult] = useState<Results>()
	const [detail, setDetail] = useState<RecordDetail>()
	const [busy, setBusy] = useState(false)
	const [loading, setLoading] = useState(true)
	const [revision, setRevision] = useState(0)
	const [error, setError] = useState('')
	const [feedback, setFeedback] = useState('')
	const search = useRef<HTMLInputElement>(null)
	const selection = useRef(0)
	const writing = useRef(false)
	const term = query.trim()
	const active = snapshot.enabled && !!snapshot.session
	const idle = active && snapshot.status === 'idle' && !snapshot.disconnected
	const canQuote = idle && !snapshot.budget?.locked && !snapshot.approvals.length && !snapshot.questions.length
	const available = idle && snapshot.items.some(isMessage)
	const endpoint = BASE + '/history'
	const currentId = snapshot.session?.sessionId

	// No background read on startup. Only the open page fetches summaries,
	// and only a selected record fetches its complete text.
	useEffect(() => {
		if (native || !workspace) { setLoading(false); return }
		let cancelled = false
		setLoading(true)
		const run = async () => {
			try {
				const data = await post(endpoint, { action: 'list', workspace, query: term })
				if (!cancelled) setResult(data)
			} catch (reason) {
				if (!cancelled) { setError(message(reason)); setResult(undefined) }
			} finally { if (!cancelled) setLoading(false) }
		}
		const timer = term ? setTimeout(run, 180) : undefined
		if (!timer) void run()
		return () => { cancelled = true; clearTimeout(timer) }
	}, [workspace, term, revision, snapshot.historySaved, native])
	useEffect(() => {
		if (!detail) search.current?.focus()
	}, [detail?.id, native])

	function back() {
		selection.current++
		setDetail(undefined)
		setFeedback('')
		setError('')
	}

	async function read(id: string) {
		if (writing.current) return
		const version = ++selection.current
		setError('')
		setFeedback('')
		if (id === 'current') {
			const messages = conversation(snapshot.items)
			if (!messages.length) return setError('暂无完整消息。')
			setDetail({
				id, title: '当前会话', savedAt: Date.now(), pinned: false, messages, count: messages.length,
				preview: '', limited: snapshot.items.length >= 400 || !!snapshot.session.historyLimited, model: snapshot.session.modelId
			})
			return
		}
		try {
			const reply = await post(endpoint, { action: 'read', workspace, id })
			if (selection.current === version) setDetail(reply.entry)
		} catch (reason) { if (selection.current === version) setError(message(reason)) }
	}

	async function change(action: string, fields: object = {}) {
		if (writing.current) return false
		writing.current = true
		selection.current++
		setBusy(true)
		setError('')
		setFeedback('')
		try {
			const current = action === 'auto' || action === 'save'
			const target = current ? { sessionId: currentId } : { id: detail?.id }
			const reply = await post(endpoint, { action, workspace, ...target, ...fields })
			if (action === 'auto') {
				if (store.get().session?.sessionId === currentId) store.patch({ historyAuto: reply.auto, historyError: null })
				setFeedback(reply.auto ? '从本轮结束起自动保存' : '已关闭本次自动保存')
			} else {
				if (action === 'delete') { back(); setFeedback('已删除本机记录') }
				else if (action === 'save') {
					setQuery('')
					setFeedback('已保存到当前项目')
					if (detail?.id === reply.entry.id) setDetail(undefined)
				} else setDetail(prev => prev && prev.id === reply.entry.id ? { ...prev, ...reply.entry } : prev)
				setRevision(value => value + 1)
			}
			return true
		} catch (reason) {
			setError(message(reason))
			return false
		} finally { writing.current = false; setBusy(false) }
	}

	function quote(messages: Message[]) {
		const next = quoteMessages(draft, messages)
		if (!fitsPrompt(next, sessionId)) return setError('加入后草稿超过 64 KiB，请少选几条消息。')
		if (canQuote && store.get().session?.sessionId === currentId) applyDraft(next)
	}

	return <section className="mc-archive" aria-label="项目会话记录" onKeyDown={event => {
		if (event.nativeEvent.isComposing) return
		if (snapshot.resumingNative) { event.stopPropagation(); return }
		if (native) return
		if (event.key === 'Escape') {
			event.stopPropagation()
			if (detail) back()
			else if (term) setQuery('')
			else close()
		}
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'f') {
			event.preventDefault()
			back()
			search.current?.select()
		}
	}}>
		<header className="mc-head">
			<button className="mc-btn mc-back" type="button" aria-label="返回会话" onClick={close} disabled={snapshot.resumingNative}><Icon name="back" size={19} /></button>
			<strong>会话记录</strong>
			{workspace && <span className="mc-record-project" title={workspace}>{workspace.split(/[\\/]/).filter(Boolean).pop() || workspace}</span>}
			<button type="button" className="mc-btn mc-settings-btn" onClick={close} disabled={snapshot.resumingNative}>完成</button>
		</header>
		<div className="mc-record-tabs" role="group" aria-label="会话来源">
			<button type="button" className="mc-btn" aria-pressed={!native} disabled={snapshot.resumingNative}
				onClick={() => { setNative(false); setOriginal(undefined) }}><Icon name="save" />本机副本</button>
			<button type="button" className="mc-btn" aria-pressed={native} disabled={busy || (!workspace && desktop) || snapshot.resumingNative}
				onClick={() => setNative(true)}><Icon name="resume" />Muse 会话</button>
			<span>{native ? '从 Muse CLI 恢复原上下文' : '查看已保存的消息'}</span>
		</div>
		{native ? <NativeSessions snapshot={snapshot} workspace={workspace} sourceSessionId={sessionId} recordId={original} shared={!desktop} close={close} /> : <>
		{(error || snapshot.historyError) && <div role="alert" className="mc-error">{error || snapshot.historyError}
			<button type="button" className="mc-btn" onClick={() => { setError(''); store.patch({ historyError: null }); setRevision(v => v + 1) }}>刷新列表</button>
		</div>}
		{feedback && <div role="status" className="mc-record-success">{feedback}</div>}
		{workspace ? <div className="mc-archive-layout" data-reading={!!detail}>
			<div className="mc-record-list">
				{active && <section className="mc-record-live">
					<div className="mc-record-controls">
						<button type="button" className="mc-btn" disabled={!available || busy} onClick={() => void read('current')}>
							<Icon name="conversation" />当前会话
						</button>
						<button className="mc-btn mc-primary" type="button" disabled={!available || busy} onClick={() => void change('save')}>
							<Icon name="save" />保存会话
						</button>
					</div>
					<label><input type="checkbox" checked={!!snapshot.historyAuto} disabled={busy || snapshot.disconnected}
						onChange={event => void change('auto', { enabled: event.target.checked })} />本次会话每轮结束后自动保存</label>
					<p>仅在本机保存你的消息和 Muse 回复。再次保存会更新同一条记录。</p>
				</section>}
				<div className="mc-record-search">
					<Icon name="search" />
					<input type="search" className="mc-input" ref={search} placeholder="搜索标题或正文" aria-label="搜索会话标题和正文"
						value={query} maxLength={120} onChange={event => { setQuery(event.target.value); setFeedback('') }} />
				</div>
				<div className="mc-record-caption" role="status">
					{loading ? '正在查找…' : term ? '找到 ' + (result?.entries?.length ?? 0) + ' 条' : '本机记录'}
					{result && <span>{result.total} / {result.limit}</span>}
				</div>
				<div className="mc-record-rows" aria-busy={loading}>
					{!!result?.unreadable && <p className="mc-error">有 {result.unreadable} 条记录无法读取，原文件已保留。</p>}
					{result?.entries?.map(entry => <Row key={entry.id} entry={entry} active={detail?.id === entry.id}
						query={term} open={() => void read(entry.id)} />)}
					{!loading && result && !result.entries?.length && <p className="mc-hint">{term ? '没有匹配的记录，试试其他关键词。' : '这个项目还没有保存的会话。'}</p>}
				</div>
			</div>
			{detail ? <RecordReader key={detail.id} entry={detail} query={term} onBack={back}
				onFind={() => { setOriginal(detail.id); setNative(true) }}
				{...{ busy, canQuote, change, exportFile }} onQuote={quote} />
				: <div className="mc-record-blank"><Icon name="history" size={28} /><h2>在这里回顾对话</h2>
					<p>从左侧选择一条记录，查看、导出或引用消息。</p></div>}
		</div> : <div className="mc-off"><Icon name="folder" size={28} /><p>请先选择项目，再查看这个项目的本机记录。</p></div>}
		</>}
	</section>
}
