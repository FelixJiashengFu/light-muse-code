import { useEffect, useState } from 'react'
import { GlassSlideToConfirm } from '../vendor/liquid-glass/glass-slide-to-confirm'
import { BASE, post, store, usd } from './store'
import { Icon } from './icons'

/** Preset spending caps (USD) offered as one-tap chips in the budget card. */
const CAP_PRESETS = [5, 10, 25, 50, 100]

/** Human label for a cap source (`budget.capSource` from the host guard). */
function capSourceLabel(source: any, embedded: boolean) {
	switch (source) {
		case 'config': return embedded ? '插件配置' : '插件配置（cordis.patch.yml）'
		case 'panel': return '面板里保存的值'
		case 'ledger': return '本地账本'
		case 'default': return '默认值 $10'
		default: return '本地账本'
	}
}

/**
 * The spend card: spent / cap, the worst-case reserve held for the next
 * call, top-session breakdown, catalog reload when missing, and the user-only
 * controls that move the ceiling.
 */
export function BudgetBar({ budget, desktop = false, antigravity = false, forceOpenKey = 0 }: any) {
	const embedded = desktop || antigravity
	const [expanded, setExpanded] = useState(desktop)
	const [cardOpen, setCardOpen] = useState(desktop)
	const [draft, setDraft] = useState('')
	const [busy, setBusy] = useState('')
	const [error, setError] = useState('')

	useEffect(() => {
		if (forceOpenKey > 0) {
			setCardOpen(true)
			setExpanded(true)
		}
	}, [forceOpenKey])

	// Keep the draft in sync with the authoritative cap until the user edits.
	const capFromServer = Number(budget?.capUsd ?? 0)
	useEffect(() => {
		setDraft(String(capFromServer))
	}, [capFromServer])

	if (budget === null || budget === undefined) return null

	const locked = budget.locked === true
	const cap = Number(budget.capUsd ?? 0)
	const spent = Number(budget.spentUsd ?? 0)
	const remaining = Number(budget.remainingUsd ?? 0)
	const reserved = Number(budget.reservedUsd ?? 0)
	const ratio = cap > 0 ? Math.max(0, Math.min(1, spent / cap)) : 0
	const tone = locked ? 'danger' : budget.status === 'near' ? 'warn' : 'ok'
	const topSessions = Array.isArray(budget.topSessions) ? budget.topSessions : []
	const open = expanded || locked
	const cardExpanded = cardOpen || locked

	const submit = async (action: string, payload: any) => {
		if (busy !== '') return { ok: true, skipped: true }
		setBusy(action)
		setError('')
		try {
			const reply: any = await post(BASE + '/budget', payload)
			if (reply?.budget !== undefined) store.patch({ budget: reply.budget })
			return { ok: true }
		} catch (reason: any) {
			setError(reason instanceof Error ? reason.message : String(reason))
			return { ok: false, error: reason }
		} finally {
			setBusy('')
		}
	}

	const applyCap = (value: number) => submit('set-cap', { action: 'set-cap', capUsd: value })

	const saveDraft = () => {
		const value = Number(draft)
		if (!Number.isFinite(value) || value <= 0 || value > 100000) {
			setError('上限必须是 0 到 100000 之间的数字')
			return Promise.resolve({ ok: false })
		}
		return applyCap(value)
	}

	const sliderMax = Math.max(100, Math.ceil(cap) || 100)
	const sliderValue = Math.max(1, Math.min(sliderMax, Math.round(Number(draft) || cap || 10)))

	const summary = <>
		<Icon name="budget" size={16}/>
		<span className="mc-budget-title">{'花费 ' + usd(spent) + ' / ' + usd(cap)}</span>
		<span className="mc-budget-track" aria-hidden={true}>
			<span className="mc-budget-fill" style={{ width: (ratio * 100) + '%' }} />
		</span>
		<span className="mc-budget-remain">{'剩余 ' + usd(remaining)}</span>
		{!locked && <Icon name="down" size={14}/>}
	</>
	return (
		<section aria-label="花费护栏" className="mc-budget" data-tone={tone} data-open={cardExpanded}>
			{locked ? <div className="mc-budget-head">{summary}</div> : (
				<button type="button" className="mc-btn mc-budget-head" data-fold="花费"
					aria-expanded={cardExpanded} aria-controls={cardExpanded ? 'mc-fold-budget' : undefined}
					onClick={() => setCardOpen(!cardOpen)}>
					{summary}
				</button>
			)}
			{cardExpanded ? (
				<div id="mc-fold-budget" className="mc-fold-body">
					<div className="mc-budget-sub">
						<span>安全预留 <strong>{usd(reserved)}</strong></span>
						<span>{budget.calls ?? 0} 次调用</span>
						{budget.agentUsd > 0 && <span>含子代理约 {usd(budget.agentUsd)}</span>}
						<span>上限来自{capSourceLabel(budget.capSource, embedded)}</span>
					</div>
					{budget.catalogOk === false && <div className="mc-warn-body mc-budget-catalog" role="alert">
						<span>未读取到模型价格目录，新调用已暂停（fail-closed）。</span>
						<button type="button" className="mc-btn" disabled={busy !== ''} onClick={() => void submit('reload-catalog', { action: 'reload-catalog' })}>
							<Icon name="refresh" size={14} />{busy === 'reload-catalog' ? '重载中…' : '重新加载价格目录'}
						</button>
					</div>}
					{locked && <div className="mc-warn-body" role="alert">
						{budget.lockedReason ?? '已达到花费上限。'}
						{budget.lockedCode !== 'ledger-corrupt' && ' 请将上限调至足以覆盖已花费和安全预留的金额，或重置花费记录。'}
					</div>}
					{open ? (
						<>
							{budget.capSource === 'config' ? (
								<div className="mc-hint">{embedded
									? '重启时会恢复配置文件中的 capUsd。'
									: '重启时会恢复配置中的 capUsd。要永久调整，请在 cordis.patch.yml 里改上限。'}</div>
							) : null}
							<div className="mc-presets">
								<span className="mc-hint">上限</span>
								{CAP_PRESETS.map((preset) => (
									<button type="button"
										key={preset}
										className="mc-btn"
										aria-pressed={cap === preset}
										disabled={busy !== ''}
										onClick={() => applyCap(preset)}
									>
										{`$${preset}`}
									</button>
								))}
							</div>
							<div className="mc-hint">花费上限（美元）</div>
							<div className="mc-cap-row">
								<input
									type="range"
									className="mc-range"
									aria-label="花费上限（美元）滑杆"
									min={1}
									max={sliderMax}
									step={1}
									value={sliderValue}
									disabled={busy !== ''}
									onChange={(event: any) => setDraft(event.target.value)}
								/>
								<div className="mc-cap-input">
									<input
										className="mc-input"
										type="number"
										step="0.01"
										min="0.01"
										aria-label="花费上限（美元）"
										value={draft}
										disabled={busy !== ''}
										onChange={(event: any) => setDraft(event.target.value)}
									/>
								</div>
							</div>
							<div className="mc-budget-actions">
								<button type="button" className="mc-btn mc-primary" disabled={busy !== ''} onClick={() => saveDraft()}>
									{busy === 'set-cap' ? '保存中…' : '保存上限'}
								</button>
								<GlassSlideToConfirm
									size="sm" disabled={busy !== ''}
									pendingLabel="重置中"
									successLabel="已重置"
									errorLabel="重置失败，滑动重试"
									fillClassName="bg-rose-600 text-white"
									onConfirm={() => submit('reset', { action: 'reset', confirm: true }).then((result: any) => { if (!result.ok) throw result.error })}
									onConfirmError={(reason: any) => setError(reason instanceof Error ? reason.message : String(reason))}
								>
									滑动重置花费记录
								</GlassSlideToConfirm>
							</div>
						</>
					) : (
						<div className="mc-budget-hint">
							<span>{`上限 ${usd(cap)}，可随时调整`}</span>
							<button type="button" className="mc-btn" disabled={busy !== ''} onClick={() => setExpanded(true)}>
								调整上限
							</button>
						</div>
					)}
					{topSessions.length > 0 && <details className="mc-budget-sessions">
						<summary>按会话花费排行（共 {budget.sessionCount ?? topSessions.length} 个会话）</summary>
						<ul>
							{topSessions.map((row: any) => (
								<li key={row.sessionId}>
									<code title={row.sessionId}>{String(row.sessionId).slice(0, 12)}</code>
									<span>{row.calls ?? 0} 次</span>
									<strong>{usd(row.spentUsd)}</strong>
								</li>
							))}
						</ul>
					</details>}
					<div className="mc-hint">{desktop
						? '花费在此桌面应用内累计。达到上限时会停止当前会话，不影响单独启动的其他 Muse 进程。'
						: antigravity
							? '花费在此 Antigravity 插件内独立累计。达到上限时会停止当前会话，不影响终端里的 Muse。'
							: '达到上限时会停止此插件的 Muse 会话。终端里单独启动的 Muse 不受影响。'}</div>
				</div>
			) : null}
			{error === '' ? null : <div className="mc-error" role="alert">{error}</div>}
		</section>
	)
}
