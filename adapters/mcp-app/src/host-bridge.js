/**
 * Bridge wrapping the shared embedded host for the stdio MCP App server.
 * Adds a monotonic ring buffer for long-poll streaming, turn/activity waiting
 * for `muse_read`, and stderr-only logging so stdout stays pure JSON-RPC.
 */
import { createEmbeddedHost, probeCliInfo, resolveLocalLaunch, validWorkspace } from '../../../lib/embedded-host.js'

const RING_CAPACITY = 600
const DELTA_COALESCE_MS = 35
const IMMEDIATE_TYPES = new Set([
	'snapshot', 'enabled', 'status', 'turn', 'budget',
	'approval', 'approval-resolved', 'question', 'question-settled',
	'history', 'open-panel', 'prompt-ack'
])

function createStderrLogger() {
	const write = (level, msg) => {
		process.stderr.write(`[light-muse-code:${level}] ${String(msg)}\n`)
	}
	return {
		debug: msg => write('debug', msg),
		info: msg => write('info', msg),
		warn: msg => write('warn', msg),
		error: msg => write('error', msg)
	}
}

export function createHostBridge({ stateDir, workspace, version = '0.8.0' } = {}) {
	const logger = createStderrLogger()
	const host = createEmbeddedHost({ stateDir, workspace, mode: 'antigravity', logger })

	let seq = 0
	/** @type {Array<{seq: number, event: object}>} */
	const ring = []
	const waiters = new Set()
	const activityWaiters = new Set()
	let latestSnapshot = null
	let disposed = false
	let cliCache = null

	function notifyActivity(snapshot) {
		if (!snapshot) return
		const active = snapshot.status === 'running'
		const pending = (snapshot.approvals?.length ?? 0) + (snapshot.questions?.length ?? 0)
		const ready = !active || pending > 0 || snapshot.budget?.locked === true || !snapshot.enabled
		if (!ready) return
		for (const wake of [...activityWaiters]) {
			activityWaiters.delete(wake)
			wake(snapshot)
		}
	}

	function flushWaiters(isImmediate) {
		for (const waiter of [...waiters]) {
			if (isImmediate || waiter.hasImmediate) {
				waiter.flush()
			} else if (!waiter.coalesceTimer) {
				waiter.coalesceTimer = setTimeout(() => waiter.flush(), DELTA_COALESCE_MS)
			}
		}
	}

	const unsubscribe = host.subscribe(event => {
		seq += 1
		if (event?.type === 'snapshot' && event.snapshot) {
			latestSnapshot = event.snapshot
			notifyActivity(latestSnapshot)
		} else if (latestSnapshot && event?.type === 'status') {
			latestSnapshot = { ...latestSnapshot, status: event.status, lastError: event.error ?? latestSnapshot.lastError }
			notifyActivity(latestSnapshot)
		} else if (latestSnapshot && (event?.type === 'approval' || event?.type === 'question' || event?.type === 'budget')) {
			if (event.type === 'budget') latestSnapshot = { ...latestSnapshot, budget: event.budget }
			notifyActivity(latestSnapshot)
		}
		ring.push({ seq, event })
		if (ring.length > RING_CAPACITY) ring.shift()
		flushWaiters(IMMEDIATE_TYPES.has(event?.type))
	})

	async function request(path, body) {
		return host.request(path, body)
	}

	async function getState() {
		const res = await host.request('/plugins/dsh-muse-code/state')
		if (res?.ok && res.snapshot) latestSnapshot = res.snapshot
		return res
	}

	async function pollEvents({ sinceSeq = 0, timeoutMs = 12_000, signal } = {}) {
		await host.ready
		if (disposed) {
			return { reset: false, seq, events: [], disposed: true }
		}
		const waitMs = Math.max(500, Math.min(15_000, Number(timeoutMs) || 12_000))
		const oldestSeq = ring.length > 0 ? ring[0].seq : seq + 1

		const needsReset = !Number.isInteger(sinceSeq) || sinceSeq <= 0 || sinceSeq > seq || sinceSeq < oldestSeq - 1
		if (needsReset) {
			const state = await getState()
			return { reset: true, seq, snapshot: state?.snapshot ?? latestSnapshot }
		}

		const unread = ring.filter(entry => entry.seq > sinceSeq)
		if (unread.length > 0) {
			return { reset: false, seq: unread.at(-1).seq, events: unread.map(entry => entry.event) }
		}

		return new Promise(resolvePoll => {
			let settled = false
			let timeoutTimer
			const waiter = {
				coalesceTimer: undefined,
				hasImmediate: false,
				flush() {
					if (settled) return
					settled = true
					clearTimeout(timeoutTimer)
					clearTimeout(waiter.coalesceTimer)
					waiters.delete(waiter)
					signal?.removeEventListener?.('abort', onAbort)
					const collected = ring.filter(entry => entry.seq > sinceSeq)
					if (collected.length === 0) {
						resolvePoll({ reset: false, seq, events: [] })
						return
					}
					if (sinceSeq < (ring[0]?.seq ?? seq + 1) - 1) {
						void getState().then(state => {
							resolvePoll({ reset: true, seq, snapshot: state?.snapshot ?? latestSnapshot })
						})
						return
					}
					resolvePoll({ reset: false, seq: collected.at(-1).seq, events: collected.map(entry => entry.event) })
				}
			}
			const onAbort = () => waiter.flush()
			waiters.add(waiter)
			signal?.addEventListener?.('abort', onAbort, { once: true })
			timeoutTimer = setTimeout(() => waiter.flush(), waitMs)
		})
	}

	async function waitForActivity({ timeoutMs = 0 } = {}) {
		const maxWait = Math.max(0, Math.min(30_000, Number(timeoutMs) || 0))
		const initial = await getState()
		const snap = initial?.snapshot
		if (maxWait <= 0 || !snap || snap.status !== 'running') return snap
		if ((snap.approvals?.length ?? 0) > 0 || (snap.questions?.length ?? 0) > 0 || snap.budget?.locked) return snap
		await new Promise(resolveWait => {
			let done = false
			const finish = () => {
				if (done) return
				done = true
				clearTimeout(timer)
				activityWaiters.delete(finish)
				resolveWait()
			}
			const timer = setTimeout(finish, maxWait)
			activityWaiters.add(finish)
		})
		const after = await getState()
		return after?.snapshot ?? snap
	}

	async function getHostInfo({ includeCli = false } = {}) {
		await host.ready
		const state = await getState()
		const auth = await request('/plugins/dsh-muse-code/auth').catch(() => null)
		let cli = cliCache
		if (includeCli || !cliCache) {
			const launch = resolveLocalLaunch()
			cli = await probeCliInfo(launch, { includeDetails: includeCli }).catch(() => ({
				version: null, kind: null, path: null, allowance: null, runningSessions: null
			}))
			if (!includeCli) cliCache = cli
		}
		return {
			pluginVersion: version,
			platform: process.platform,
			cli,
			auth: auth?.status ?? null,
			recentWorkspaces: state?.snapshot?.recentWorkspaces ?? [],
			workspace: state?.snapshot?.workspacePinned ?? state?.snapshot?.session?.workspaceRoot ?? null
		}
	}

	async function dispose() {
		if (disposed) return
		disposed = true
		unsubscribe()
		for (const waiter of [...waiters]) waiter.flush()
		for (const wake of [...activityWaiters]) wake()
		activityWaiters.clear()
		await host.dispose()
	}

	return {
		ready: host.ready,
		request,
		getState,
		pollEvents,
		waitForActivity,
		getHostInfo,
		validWorkspace,
		dispose
	}
}
