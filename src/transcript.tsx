import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, Mark, Wave } from './icons'

export type TranscriptActions = {
	onQuote?: (text: string) => void
	onAttachContext?: (text: string) => void
	onSendToChat?: (text: string) => void
	onOpenFile?: (path: string, line?: number) => void
	onOpenLink?: (url: string) => void
}

const suggestions = [
	{ icon: 'search', label: '了解项目结构', prompt: '请阅读项目目录和 README，说明主要模块、程序入口和本地启动步骤。' },
	{ icon: 'diff', label: '审查当前改动', prompt: '请审查当前工作区的代码改动，优先指出可能引入的错误，标明文件和行号。' },
	{ icon: 'test', label: '补充单元测试', prompt: '请检查现有测试，找出还没覆盖的边界情况，并为它们补充单元测试。' }
] as const

export function Welcome({ onChoose }: { onChoose: (task: string) => void }) {
	return <div className="mc-empty">
		<Wave />
		<h2>想从哪里开始？</h2>
		<p>选择一个任务，或在下方输入你的想法。</p>
		<div className="mc-suggestions">
			{suggestions.map(({ icon, label, prompt }) => (
				<button key={icon} type="button" className="mc-btn" onClick={() => onChoose(prompt)} title={prompt}>
					<Icon name={icon} size={17} />{label}<Icon name="insert" size={15} />
				</button>
			))}
		</div>
	</div>
}

export function Copy({ text, label }: { text: string, label: string }) {
	const [status, setStatus] = useState('')
	const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
	useEffect(() => () => clearTimeout(timeout.current), [])
	async function copy() {
		try {
			await navigator.clipboard.writeText(text)
			setStatus('已复制')
		} catch {
			setStatus('请手动复制')
		}
		clearTimeout(timeout.current)
		timeout.current = setTimeout(() => setStatus(''), 2100)
	}
	return <button type="button" className="mc-btn mc-copy" title={label} aria-label={label} onClick={copy}>
		<Icon name={status === '已复制' ? 'check' : 'copy'} size={14} /><span role="status">{status}</span>
	</button>
}

const FILE_EXT = /\.(?:[cm]?[jt]sx?|mjs|cjs|rs|toml|jsonc?|ya?ml|md|mdx|css|scss|html?|svg|py|go|java|kt|swift|c|cc|cpp|h|hpp|sh|zsh|fish|ps1|sql|lock|txt|env|cfg|ini|xml)$/i
const SAFE_URL = /^https?:\/\/[^\s<>"'`]+$/i
const FALLBACK_URL = /^https?:\/\/[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*(?::\d{1,5})?(?:[/?#][^\s<>"'`]*)?$/i

function parseFileRef(raw: string): { path: string, line?: number } | null {
	const text = raw.trim()
	if (!text || text.length > 260 || /\s/.test(text) || /^https?:\/\//i.test(text)) return null
	const match = text.match(/^(.+?)(?::(\d+)(?::\d+)?)?$/)
	if (!match) return null
	const candidate = match[1]
	const line = match[2] ? Number(match[2]) : undefined
	if (!candidate.includes('/') && !candidate.includes('\\') && !FILE_EXT.test(candidate)) return null
	if (candidate.startsWith('-') || candidate.startsWith('--') || !FILE_EXT.test(candidate)) return null
	return { path: candidate, line: Number.isFinite(line) && (line as number) > 0 ? line : undefined }
}

function safeHref(url: string): string | null {
	const trimmed = url.trim()
	if (!SAFE_URL.test(trimmed)) return null
	if (typeof URL !== 'function') return FALLBACK_URL.test(trimmed) ? trimmed : null
	try {
		const parsed = new URL(trimmed)
		return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null
	} catch {
		return null
	}
}

// Inline Markdown tokenizer. Never produces raw HTML, executable URLs, or remote images.
function renderInline(text: string, actions?: TranscriptActions, keyPrefix = 'in'): ReactNode[] {
	const nodes: ReactNode[] = []
	const pattern = /(`[^`\n]+`|\[[^\]\n]+\]\([^)\s]+\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+(?<!\s)\*)/g
	let last = 0
	let idx = 0
	let match: RegExpExecArray | null
	while ((match = pattern.exec(text)) !== null) {
		if (match.index > last) nodes.push(text.slice(last, match.index))
		const token = match[0]
		const key = `${keyPrefix}-${idx++}`
		if (token.startsWith('`')) {
			const code = token.slice(1, -1)
			const fileRef = actions?.onOpenFile ? parseFileRef(code) : null
			if (fileRef) {
				nodes.push(
					<button
						key={key}
						type="button"
						className="mc-file-chip"
						title={`打开文件 ${fileRef.path}${fileRef.line ? `:${fileRef.line}` : ''}`}
						onClick={() => actions?.onOpenFile?.(fileRef.path, fileRef.line)}
					>
						<code>{code}</code>
					</button>
				)
			} else {
				nodes.push(<code key={key}>{code}</code>)
			}
		} else if (token.startsWith('[')) {
			const linkMatch = token.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/)
			const href = linkMatch ? safeHref(linkMatch[2]) : null
			if (linkMatch && href) {
				nodes.push(
					<a
						key={key}
						className="mc-link"
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						onClick={actions?.onOpenLink ? event => {
							event.preventDefault()
							actions.onOpenLink?.(href)
						} : undefined}
					>
						{linkMatch[1]}
					</a>
				)
			} else {
				nodes.push(token)
			}
		} else if (token.startsWith('**')) {
			nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>)
		} else if (token.startsWith('~~')) {
			nodes.push(<del key={key}>{token.slice(2, -2)}</del>)
		} else if (token.startsWith('*')) {
			nodes.push(<em key={key}>{token.slice(1, -1)}</em>)
		} else {
			nodes.push(token)
		}
		last = match.index + token.length
	}
	if (last < text.length) nodes.push(text.slice(last))
	return nodes
}

function splitTableRow(line: string): string[] {
	return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
}

function isTableSeparator(line: string): boolean {
	return /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line)
}

function renderProse(prose: string, actions: TranscriptActions | undefined, blockKey: string): ReactNode[] {
	const lines = prose.split(/\r?\n/)
	const out: ReactNode[] = []
	let i = 0
	let k = 0

	while (i < lines.length) {
		const line = lines[i]
		if (!line.trim()) {
			i++
			continue
		}
		const key = `${blockKey}-${k++}`

		// Heading (# .. ####)
		const hMatch = line.match(/^(#{1,4})\s+(.+)$/)
		if (hMatch) {
			const level = hMatch[1].length
			const Tag = level === 1 ? 'h3' : level === 2 ? 'h4' : 'h5'
			out.push(<Tag key={key} className={`mc-md-h mc-md-h${level}`}>{renderInline(hMatch[2], actions, key)}</Tag>)
			i++
			continue
		}

		// Horizontal rule
		if (/^\s*(?:---|\*\*\*|___)\s*$/.test(line)) {
			out.push(<hr key={key} className="mc-md-hr" />)
			i++
			continue
		}

		// GFM table
		if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
			const headers = splitTableRow(line)
			i += 2
			const rows: string[][] = []
			while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
				rows.push(splitTableRow(lines[i]))
				i++
			}
			out.push(
				<div key={key} className="mc-table-wrap">
					<table className="mc-table">
						<thead>
							<tr>{headers.map((cell, ci) => <th key={ci}>{renderInline(cell, actions, `${key}-th-${ci}`)}</th>)}</tr>
						</thead>
						<tbody>
							{rows.map((row, ri) => (
								<tr key={ri}>
									{headers.map((_, ci) => <td key={ci}>{renderInline(row[ci] ?? '', actions, `${key}-r${ri}c${ci}`)}</td>)}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)
			continue
		}

		// Blockquote
		if (/^\s*>\s?/.test(line)) {
			const quoted: string[] = []
			while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
				quoted.push(lines[i].replace(/^\s*>\s?/, ''))
				i++
			}
			out.push(
				<blockquote key={key} className="mc-md-quote">
					{quoted.map((ql, qi) => (
						<span key={qi}>
							{qi > 0 && <br />}
							{renderInline(ql, actions, `${key}-q${qi}`)}
						</span>
					))}
				</blockquote>
			)
			continue
		}

		// Unordered list
		if (/^\s*[-*+]\s+/.test(line)) {
			const items: string[] = []
			while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
				items.push(lines[i].replace(/^\s*[-*+]\s+/, ''))
				i++
			}
			out.push(
				<ul key={key} className="mc-md-list">
					{items.map((li, liIdx) => <li key={liIdx}>{renderInline(li, actions, `${key}-li${liIdx}`)}</li>)}
				</ul>
			)
			continue
		}

		// Ordered list
		if (/^\s*\d+\.\s+/.test(line)) {
			const items: string[] = []
			while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
				items.push(lines[i].replace(/^\s*\d+\.\s+/, ''))
				i++
			}
			out.push(
				<ol key={key} className="mc-md-list mc-md-ol">
					{items.map((li, liIdx) => <li key={liIdx}>{renderInline(li, actions, `${key}-ol${liIdx}`)}</li>)}
				</ol>
			)
			continue
		}

		// Paragraph: group consecutive plain lines until blank or block marker.
		const para: string[] = []
		while (
			i < lines.length &&
			lines[i].trim() &&
			!/^(#{1,4})\s+/.test(lines[i]) &&
			!/^\s*(?:---|\*\*\*|___)\s*$/.test(lines[i]) &&
			!/^\s*>\s?/.test(lines[i]) &&
			!/^\s*[-*+]\s+/.test(lines[i]) &&
			!/^\s*\d+\.\s+/.test(lines[i]) &&
			!(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
		) {
			para.push(lines[i])
			i++
		}
		out.push(
			<p key={key} className="mc-md-p">
				{para.map((pl, pi) => (
					<span key={pi}>
						{pi > 0 && <br />}
						{renderInline(pl, actions, `${key}-p${pi}`)}
					</span>
				))}
			</p>
		)
	}
	return out
}

const LONG_CODE_LINES = 28

function CodeBlock({ lang, code }: { lang: string, code: string }) {
	const lineCount = code ? code.split('\n').length : 0
	const isLong = lineCount > LONG_CODE_LINES
	const [expanded, setExpanded] = useState(!isLong)
	return <div className="mc-code" data-collapsed={isLong && !expanded}>
		<div>
			<span>{lang || '代码'}</span>
			{lineCount > 0 && <small className="mc-code-meta">{lineCount} 行</small>}
			<span className="mc-code-tools">
				{isLong && <button type="button" className="mc-btn mc-code-toggle" onClick={() => setExpanded(!expanded)}>
					{expanded ? '收起' : '展开'}
				</button>}
				<Copy text={code} label="复制代码" />
			</span>
		</div>
		<pre tabIndex={0}><code>{code}</code></pre>
	</div>
}

// Only render safe React elements. Model output never becomes raw HTML,
// executable links, or remote images. Unclosed fences stream live.
export function Message({ text, actions }: { text: string, actions?: TranscriptActions }) {
	const parts = text.split('```')
	return <div className="mc-bubble mc-md">{parts.map((part, i) => {
		if (i % 2 === 0) {
			const prose = (i ? part.replace(/^(?:\r?\n){1,2}/, '') : part).replace(/(?:\r?\n){1,2}$/, '')
			if (!prose.trim()) return null
			return <div key={i} className="mc-md-segment">{renderProse(prose, actions, `b${i}`)}</div>
		}
		const lang = part.match(/^([\w+#.-]*)[ \t]*\r?\n/)
		const code = part.slice(lang?.[0].length ?? 0).replace(/\r?\n$/, '')
		return <CodeBlock key={i} lang={lang?.[1] || ''} code={code} />
	})}</div>
}

/** Names for the kinds that only carry a one-line summary. */
const KIND_LABELS: Record<string, string> = {
	subagent: '子代理', subagentResult: '子代理结果', workflow: '工作流', webSearch: '网页搜索', systemNotice: '系统通知'
}

export const Item = memo(function Item({ item, actions }: { item: any, actions?: TranscriptActions }) {
	const text = String(item.text ?? '')
	const live = item.status === 'inProgress'
	switch (item.kind) {
		case 'userMessage':
			return <div className="mc-item mc-user"><div className="mc-bubble">{text}</div></div>
		case 'agentMessage':
			return <article className="mc-item">
				<div className="mc-who">
					<Mark />Muse
					{!live && <span className="mc-msg-tools">
						{actions?.onQuote && <button type="button" className="mc-btn mc-msg-action" title="引用到 Muse 草稿" aria-label="引用到草稿" onClick={() => actions.onQuote?.(text)}>
							<Icon name="quote" size={13} />引用
						</button>}
						{actions?.onAttachContext && <button type="button" className="mc-btn mc-msg-action" title="作为上下文附加到 Antigravity 对话" aria-label="引用到对话" onClick={() => actions.onAttachContext?.(text)}>
							<Icon name="insert" size={13} />引用到对话
						</button>}
						{actions?.onSendToChat && <button type="button" className="mc-btn mc-msg-action" title="发送摘要给 Antigravity 对话" aria-label="发给 Antigravity" onClick={() => actions.onSendToChat?.(text)}>
							<Icon name="send" size={13} />发给 Antigravity
						</button>}
						<Copy text={text} label="复制回复" />
					</span>}
				</div>
				<Message text={text} actions={actions} />
			</article>
		case 'reasoning': {
			const summary = text || (Array.isArray(item.summary) ? item.summary.join('\n') : '')
			return summary ? <details className="mc-tool mc-reasoning">
				<summary>思考过程{summary.length > 0 ? <small className="mc-tool-meta">{summary.length} 字</small> : null}</summary>
				<div className="mc-bubble">{summary}</div>
			</details> : null
		}
		case 'toolCall': {
			const statusRaw = String(item.status ?? '')
			const status = live ? '运行中' : statusRaw === 'completed' ? '已完成' : statusRaw === 'failed' || statusRaw === 'denied' || statusRaw === 'error' ? '失败' : statusRaw
			const state = live ? 'running' : statusRaw === 'completed' ? 'ok' : statusRaw === 'failed' || statusRaw === 'denied' || statusRaw === 'error' ? 'error' : 'neutral'
			const output = item.visibleOutput ? String(item.visibleOutput) : ''
			return <details className="mc-tool" data-state={state}>
				<summary>
					<span className="mc-tool-badge" data-state={state}>{status}</span>
					<span className="mc-tool-title">{String(item.displayLabel ?? item.tool ?? '工具')}</span>
					{item.statusLine ? <span className="mc-tool-line">{String(item.statusLine)}</span> : null}
				</summary>
				{output ? <div className="mc-tool-output">
					<Copy text={output} label="复制工具输出" />
					<pre>{output}</pre>
				</div> : null}
			</details>
		}
		case 'userShell': {
			const exitCode = item.exitCode
			const ok = exitCode === 0
			const output = item.visibleOutput ? String(item.visibleOutput) : ''
			return <div className="mc-tool mc-shell" data-state={exitCode === undefined ? 'neutral' : ok ? 'ok' : 'error'}>
				<div className="mc-shell-head">
					<Icon name="terminal" size={14} />
					<code>{String(item.commandText ?? '')}</code>
					{exitCode !== undefined && <span className="mc-tool-badge" data-state={ok ? 'ok' : 'error'}>exit {String(exitCode)}</span>}
				</div>
				{output ? <div className="mc-tool-output">
					<Copy text={output} label="复制终端输出" />
					<pre>{output}</pre>
				</div> : null}
			</div>
		}
		case 'compaction':
			return <div className="mc-hint mc-compaction">上下文已压缩</div>
		default: {
			const fallback = String(item.fallbackText ?? text)
			return fallback ? <div className="mc-item"><div className="mc-who">{KIND_LABELS[item.kind] ?? String(item.kind)}</div><div className="mc-bubble">{fallback}</div></div> : null
		}
	}
})
