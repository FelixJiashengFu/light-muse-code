import { useEffect, useRef, useState } from 'react'
import { Icon } from './icons'
import { asMarkdown, author, type Message } from './record-format'
import { Copy } from './transcript'

export type Summary = {
	id: string, title: string, model: string, savedAt: number, count: number,
	preview: string, pinned: boolean, limited: boolean
}
export type RecordDetail = Summary & { messages: Message[] }
export type ExportFile = (markdown: string) => Promise<boolean>

export function dateLabel(time: number) {
	return new Date(time).toLocaleString('zh-CN', {
		month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
		...(new Date(time).getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {})
	})
}

export function Match({ text, query }: { text: string, query: string }) {
	const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
	if (at < 0) return <>{text}</>
	return <>{text.slice(0, at)}<mark>{text.slice(at, at + query.length)}</mark>{text.slice(at + query.length)}</>
}

async function download(markdown: string) {
	const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }))
	const link = document.createElement('a')
	link.href = url
	link.download = 'Muse-' + new Date().toISOString().replace(/[:.]/g, '-') + '.md'
	document.body.appendChild(link)
	link.click()
	link.remove()
	setTimeout(() => URL.revokeObjectURL(url), 30_000)
	return true
}

type ReaderProps = {
	entry: RecordDetail, query: string, busy: boolean, canQuote: boolean,
	onBack: () => void, onFind: () => void, onQuote: (messages: Message[]) => void, exportFile?: ExportFile,
	change: (action: string, fields: object) => Promise<boolean>
}

export function RecordReader({ entry, query, busy, canQuote, change, onBack, onFind, onQuote, exportFile }: ReaderProps) {
	const [edit, setEdit] = useState('')
	const [title, setTitle] = useState(entry.title)
	const [selected, setSelected] = useState<number[]>([])
	const [saving, setSaving] = useState(false)
	const [feedback, setFeedback] = useState('')
	const scroll = useRef<HTMLDivElement>(null)
	const heading = useRef<HTMLHeadingElement>(null)
	const live = entry.id === 'current'
	const messages = entry.messages
	const selectedMessages = messages.filter((_, i) => selected.includes(i))

	useEffect(() => {
		heading.current?.focus({ preventScroll: true })
	}, [entry.id])
	useEffect(() => {
		if (!scroll.current) return
		scroll.current.scrollTop = 0
		if (query) scroll.current.querySelector('mark')?.scrollIntoView({ block: 'center' })
	}, [query, entry.id])

	async function exportRecord() {
		setSaving(true)
		setFeedback('')
		try {
			const done = await (exportFile ?? download)(asMarkdown(messages, entry.title))
			if (done) setFeedback(exportFile ? '已导出 Markdown' : '已请求下载 Markdown')
		} catch (error) {
			setFeedback(error instanceof Error ? error.message : '导出失败，请重试。')
		} finally { setSaving(false) }
	}

	return <section className="mc-reader" aria-label="会话预览" onKeyDown={event => {
		if (event.key !== 'Escape' || event.nativeEvent.isComposing) return
		if (edit) { event.stopPropagation(); setEdit('') }
	}}>
		<header className="mc-reader-head">
			<button className="mc-btn mc-list-back" type="button" onClick={onBack} aria-label="返回记录列表" title="返回记录列表"><Icon name="list" size={18} /></button>
			<div className="mc-reader-heading">
				<h2 tabIndex={-1} ref={heading}>{entry.title}</h2>
				<p>{!live && dateLabel(entry.savedAt) + ' · '}{messages.length} 条消息{entry.model ? ' · ' + entry.model : ''}</p>
			</div>
			{!live && !edit && <div className="mc-record-controls">
				<button type="button" className="mc-btn" disabled={busy} aria-pressed={entry.pinned}
					title={entry.pinned ? '取消置顶' : '置顶'} aria-label={entry.pinned ? '取消置顶' : '置顶'}
					onClick={() => void change('pin', { pinned: !entry.pinned })}><Icon name="pin" /></button>
				<button type="button" className="mc-btn" disabled={busy} title="重命名" aria-label="重命名"
					onClick={() => { setTitle(entry.title); setEdit('rename') }}><Icon name="edit" /></button>
				<button type="button" className="mc-btn" disabled={busy} title="删除记录" aria-label="删除记录"
					onClick={() => setEdit('delete')}><Icon name="trash" /></button>
			</div>}
		</header>
		{edit === 'rename' && <form className="mc-record-edit" onSubmit={async event => {
			event.preventDefault()
			if (!busy && title.trim() && await change('rename', { title })) setEdit('')
		}}>
			<input className="mc-input" aria-label="记录标题" maxLength={80} autoFocus value={title} onChange={e => setTitle(e.target.value)} />
			<button type="button" className="mc-btn" onClick={() => setEdit('')}>取消</button>
			<button type="submit" className="mc-btn mc-primary" disabled={busy || !title.trim()}>保存</button>
		</form>}
		{edit === 'delete' && <div className="mc-record-edit" role="alert">
			<span>删除这份本机记录？此操作无法撤销。</span>
			<button type="button" className="mc-btn" autoFocus onClick={() => setEdit('')}>取消</button>
			<button type="button" className="mc-btn mc-stop" disabled={busy} onClick={() => void change('delete', { confirm: true })}>确认删除</button>
		</div>}
		<div className="mc-reader-body" ref={scroll} tabIndex={0} aria-label="对话正文">
			{entry.limited && <p className="mc-hint">仅包含部分历史，较早消息可能已压缩或移出会话窗口。</p>}
			{messages.map((message, i) => <article key={i} data-selected={selected.includes(i)}>
				<div className="mc-who">
					{canQuote && <input type="checkbox" aria-label={'选择第 ' + (i + 1) + ' 条消息'} checked={selected.includes(i)}
						onChange={event => {
							const checked = event.target.checked
							setSelected(old => checked ? [...old, i] : old.filter(index => index !== i))
						}} />}
					<strong data-kind={message.kind}>{author(message)}</strong>
					<Copy text={message.text} label={'复制第 ' + (i + 1) + ' 条消息'} />
				</div>
				<div className="mc-bubble"><Match text={message.text} query={query} /></div>
			</article>)}
		</div>
		<footer className="mc-reader-foot">
			{feedback && <p role="status">{feedback}</p>}
			<div className="mc-record-controls">
				<button type="button" className="mc-btn" disabled={saving} onClick={exportRecord}><Icon name="download" />导出 Markdown</button>
				{!live && <button type="button" className="mc-btn" disabled={busy} onClick={onFind}><Icon name="resume" />查找原会话</button>}
				{canQuote && <button type="button" className="mc-btn mc-primary" disabled={!selectedMessages.length || busy}
					onClick={() => onQuote(selectedMessages)}>引用到草稿{selectedMessages.length ? ' (' + selectedMessages.length + ')' : ''}</button>}
			</div>
			<p>{canQuote ? '勾选消息后追加到草稿，发送前可以编辑。' : '开启会话并等待空闲后，可引用消息到草稿。'}</p>
		</footer>
	</section>
}
