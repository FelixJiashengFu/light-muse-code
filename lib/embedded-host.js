/**
 * Shared in-process adapter for the Muse Code host (`desktop` and `antigravity`).
 * Routes receive in-memory streams only. No HTTP port is opened and no
 * renderer-provided shell command is ever executed.
 */
import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { accessSync, constants, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, delimiter, dirname, isAbsolute, join, parse } from 'node:path'
import { Readable } from 'node:stream'
import { MAX_BODY, mountHost } from './index.js'
import { resolveMuseLaunch } from './msp.js'

const BASE = '/plugins/dsh-muse-code/'
const paths = names => new Set(names.map(name => BASE + name))
export const EMBEDDED_GET_ROUTES = paths(['state', 'auth', 'budget', 'cli-info'])
export const EMBEDDED_POST_ROUTES = paths([
	'workspace', 'enable', 'prompt', 'interrupt', 'approval', 'answer',
	'mode', 'model', 'effort', 'auth', 'options', 'budget', 'sandbox-check', 'history', 'sessions'
])
const failure = error => ({ ok: false, error: String(error?.message ?? error) })

const windows = process.platform === 'win32'
const absolute = file => typeof file === 'string' && isAbsolute(file) && (!windows || parse(file).root.length > 1)
const system32 = join(absolute(process.env.SystemRoot) ? process.env.SystemRoot : 'C:/Windows', 'System32')

// Resolve before switching to the project cwd. In particular cmd.exe must
// never search an open project's files for something named muse.
function launchFile(file) {
	if (!absolute(file) || /[\x00-\x1f]/.test(file)) return
	try {
		accessSync(file, constants.X_OK)
		if (!statSync(file).isFile()) return
	} catch {
		return
	}
	if (windows && basename(file).toLowerCase() === 'muse.cmd') {
		if (/["%!^]/.test(file)) return
		return {
			kind: 'wrapper', dir: dirname(file),
			argv: [join(system32, 'cmd.exe'), '/d', '/s', '/c', `""${file}" serve"`]
		}
	}
	if (windows && !file.toLowerCase().endsWith('.exe')) return
	return { kind: 'binary', dir: dirname(file), argv: [file, 'serve'] }
}

export function resolveLocalLaunch() {
	if (process.env.MUSE_BIN) return launchFile(process.env.MUSE_BIN)
	const plan = resolveMuseLaunch()
	if (plan.kind === 'binary') return launchFile(plan.argv[0])
	if (plan.kind === 'wrapper') return launchFile(join(plan.dir, 'muse.cmd'))
	for (const entry of (process.env.PATH ?? '').split(delimiter)) {
		if (!absolute(entry)) continue
		for (const name of windows ? ['muse.exe', 'muse.cmd'] : ['muse']) {
			const launch = launchFile(join(entry, name))
			if (launch) return launch
		}
	}
}

export function validWorkspace(path) {
	if (!absolute(path) || /[\x00-\x1f]/.test(path)) return false
	try {
		accessSync(path, constants.R_OK | constants.X_OK)
		return statSync(path).isDirectory()
	} catch {
		return false
	}
}

// Match the subprocess contract used by both MSP and short CLI commands.
// Run in a private process group on Unix so a hung helper can be reaped too.
export function startChild({ argv, cwd, stdio, env }, children) {
	const [command, ...args] = argv
	const wrapper = windows && /(?:^|[\\/])cmd\.exe$/i.test(command) && args[2] === '/c'
	if (wrapper && args[3]?.startsWith('""') && args.length > 4) {
		// Preserve cmd /s /c's outer quotes around the whole fixed command.
		args[3] = args[3].slice(0, -1) + ' ' + args.splice(4).join(' ') + '"'
	}
	const child = spawn(command, args, {
		cwd, env: { ...process.env, ...env }, shell: false, detached: !windows,
		windowsHide: true, windowsVerbatimArguments: wrapper,
		stdio: [stdio.stdin, stdio.stdout, stdio.stderr]
	})
	// The child can exit between a request and a write to its stdin.
	child.stdin?.on('error', () => {})
	let forceTimer
	function signal(force) {
		if (!child.pid) return
		if (windows) {
			if (child.exitCode !== null || child.signalCode !== null) return
			// The Windows launcher may own the real CLI as a child process.
			const killer = spawn(join(system32, 'taskkill.exe'), ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' })
			killer.once('error', () => child.kill())
			killer.once('close', code => { if (code !== 0) child.kill() })
		} else {
			try { process.kill(-child.pid, force ? 'SIGKILL' : 'SIGTERM') } catch { /* already gone */ }
		}
	}
	function terminate() {
		if (!children.has(child) || forceTimer) return
		signal(false)
		if (!windows) forceTimer = setTimeout(() => signal(true), 750)
	}
	const done = new Promise(resolveDone => {
		let failure
		child.once('error', error => { failure = error })
		child.once('close', (exitCode, signal) => {
			clearTimeout(forceTimer)
			children.delete(child)
			resolveDone({ exitCode, signal, failure })
		})
	})
	const handle = { stdin: child.stdin, stdout: child.stdout, stderr: child.stderr, done, terminate }
	children.set(child, handle)
	return handle
}

function subcommandArgv(launch, args) {
	if (launch.argv.at(-1) === 'serve') return [...launch.argv.slice(0, -1), ...args]
	const comspec = launch.argv[0]
	const tail = args.join(' ')
	if (launch.kind === 'wrapper') {
		const wrapper = join(launch.dir, 'muse.cmd')
		return [comspec, '/d', '/s', '/c', `""${wrapper}" ${tail}"`]
	}
	return [comspec, '/d', '/s', '/c', `muse ${tail}`]
}

async function runBoundedProbe(launch, args, timeoutMs = 6_000, maxBytes = 64 * 1024) {
	const children = new Map()
	const handle = startChild({
		argv: subcommandArgv(launch, args),
		cwd: homedir(),
		stdio: { stdin: 'ignore', stdout: 'pipe', stderr: 'pipe' }
	}, children)
	let stdout = ''
	let stderr = ''
	handle.stdout?.setEncoding?.('utf8')
	handle.stderr?.setEncoding?.('utf8')
	handle.stdout?.on?.('data', chunk => {
		if (Buffer.byteLength(stdout) < maxBytes) stdout += String(chunk).slice(0, maxBytes)
	})
	handle.stderr?.on?.('data', chunk => {
		if (Buffer.byteLength(stderr) < maxBytes) stderr += String(chunk).slice(0, maxBytes)
	})
	let timer
	let timedOut = false
	const deadline = new Promise(resolveDone => {
		timer = setTimeout(() => { timedOut = true; resolveDone(undefined) }, timeoutMs)
	})
	try {
		const outcome = await Promise.race([handle.done, deadline])
		if (timedOut) {
			handle.terminate()
			await Promise.race([handle.done, new Promise(resolveDone => setTimeout(resolveDone, 1000))])
			return { exitCode: null, stdout, stderr, timedOut: true }
		}
		return { exitCode: typeof outcome?.exitCode === 'number' ? outcome.exitCode : null, stdout, stderr, timedOut: false }
	} finally {
		clearTimeout(timer)
	}
}

export async function probeCliInfo(launch = resolveLocalLaunch(), { timeoutMs = 6_000, includeDetails = true } = {}) {
	if (!launch) {
		return { version: null, kind: null, path: null, allowance: null, runningSessions: null }
	}
	const binaryPath = launch.argv.at(-1) === 'serve' ? launch.argv[0] : launch.dir ?? null
	const ver = await runBoundedProbe(launch, ['--version'], timeoutMs).catch(() => null)
	const version = ver?.exitCode === 0 ? (ver.stdout.match(/\d+\.\d+\.\d+(?:-[\w.]+)?/)?.[0] ?? null) : null
	let allowance = null
	let runningSessions = null
	if (includeDetails && version) {
		const [usageRes, sessionsRes] = await Promise.all([
			runBoundedProbe(launch, ['usage', '--json'], timeoutMs).catch(() => null),
			runBoundedProbe(launch, ['sessions', '--json'], timeoutMs).catch(() => null)
		])
		if (usageRes?.exitCode === 0) {
			try { allowance = JSON.parse(usageRes.stdout) } catch { allowance = null }
		}
		if (sessionsRes?.exitCode === 0) {
			try {
				const parsed = JSON.parse(sessionsRes.stdout)
				if (Array.isArray(parsed?.sessions)) runningSessions = parsed.sessions
			} catch { runningSessions = null }
		}
	}
	return { version, kind: launch.kind ?? null, path: binaryPath, allowance, runningSessions }
}

function localRequest(bytes) {
	return Object.assign(Readable.from(bytes ? [bytes] : []), {
		method: bytes ? 'POST' : 'GET',
		socket: { remoteAddress: '127.0.0.1' },
		headers: { 'content-type': 'application/json', 'x-muse-code': '1' }
	})
}

export function createEmbeddedHost({ stateDir, workspace, mode = 'desktop', logger } = {}) {
	if (!absolute(stateDir)) throw new Error('需要独立的应用数据目录。')
	if (mode !== 'desktop' && mode !== 'antigravity') {
		throw new Error(`Unsupported embedded host mode: ${String(mode)}`)
	}
	const routes = new Map()
	const children = new Map()
	const disposers = []
	const subscriptions = new Set()
	let closing
	const webServer = {
		register({ path, handler }) {
			routes.set(path, handler)
			return () => routes.delete(path)
		}
	}
	const subprocess = {
		spawn(spec) {
			if (closing) throw new Error('应用正在退出。')
			return startChild(spec, children)
		}
	}
	const ctx = {
		logger,
		webServer,
		tools: { register() {} },
		get: name => ({ webServer, subprocess })[name],
		inject: (_services, mount) => mount(ctx),
		effect(setup) {
			const cleanup = setup()
			if (typeof cleanup === 'function') disposers.push(cleanup)
		}
	}
	const ready = mountHost(ctx, {}, {
		mode, stateDir, workspace, validWorkspace,
		// Users can install or update the CLI while the host stays open.
		get launch() {
			const plan = resolveLocalLaunch()
			if (!plan) throw new Error('找不到可执行的 Muse Code CLI。请安装并登录 Muse，再重新检测。')
			return plan
		}
	})

	async function request(path, body) {
		if (!(body === undefined ? EMBEDDED_GET_ROUTES : EMBEDDED_POST_ROUTES).has(path)) return failure('不支持此操作。')
		try {
			const bytes = body === undefined ? undefined : Buffer.from(JSON.stringify(body))
			if (bytes?.length > MAX_BODY) return failure('请求体超过 64 KiB')
			if (bytes && (!body || typeof body !== 'object' || Array.isArray(body))) return failure('请求体必须为 JSON 对象。')
			await ready
			if (closing) return failure('应用正在退出。')
			let response
			await routes.get(path)(localRequest(bytes), {
				writeHead() {},
				end(payload, cb) { response = JSON.parse(payload); cb?.() }
			})
			return response ?? failure('Muse 未返回结果。')
		} catch (error) {
			return failure(error)
		}
	}

	function subscribe(listener) {
		if (closing || typeof listener !== 'function') return () => {}
		const response = new EventEmitter()
		function remove() {
			if (subscriptions.delete(remove)) response.emit('close')
		}
		subscriptions.add(remove)
		response.writeHead = () => {}
		response.end = remove
		response.write = chunk => {
			// The shared SSE route emits one complete frame per write.
			if (!chunk.startsWith('data: ')) return
			const event = JSON.parse(chunk.slice(6))
			queueMicrotask(() => {
				if (!subscriptions.has(remove)) return
				try { listener(event) } catch { remove() }
			})
		}
		// Defer the first snapshot until persisted preferences are loaded.
		void ready.then(() => {
			if (subscriptions.has(remove)) routes.get(BASE + 'events')(localRequest(), response)
		})
		return remove
	}

	function dispose() {
		closing ??= (async () => {
			await ready
			for (const remove of subscriptions) remove()
			const stopChildren = () => {
				for (const handle of children.values()) handle.terminate()
			}
			// Prefer session/leave, but bound shutdown if a child stops answering.
			const deadline = setTimeout(stopChildren, 1500)
			try {
				for (const cleanup of disposers.reverse()) await cleanup()
			} finally {
				clearTimeout(deadline)
				stopChildren()
				await Promise.all([...children.values()].map(handle => handle.done))
			}
		})()
		return closing
	}
	return { ready, request, subscribe, dispose }
}
