import { z } from 'zod'

export function installSafeStorageShim() {
	for (const key of ['localStorage', 'sessionStorage']) {
		let broken = false
		try {
			const storage = (globalThis as any)[key]
			const probe = '__mc_agy_probe__'
			storage.setItem(probe, '1')
			storage.removeItem(probe)
		} catch {
			broken = true
		}
		if (!broken) continue
		const mem = new Map<string, string>()
		const shim = {
			get length() { return mem.size },
			clear() { mem.clear() },
			getItem(k: string) { return mem.has(String(k)) ? mem.get(String(k)) ?? null : null },
			key(i: number) { return Array.from(mem.keys())[i] ?? null },
			removeItem(k: string) { mem.delete(String(k)) },
			setItem(k: string, v: string) { mem.set(String(k), String(v)) }
		}
		try {
			Object.defineProperty(globalThis, key, { value: shim, configurable: true })
		} catch {
			// Host froze global storage descriptor.
		}
	}
	const c = globalThis.crypto
	if (c && typeof c.randomUUID !== 'function' && typeof c.getRandomValues === 'function') {
		const randomUUID = () => {
			const b = c.getRandomValues(new Uint8Array(16))
			b[6] = (b[6] & 0x0f) | 0x40
			b[8] = (b[8] & 0x3f) | 0x80
			const hex = Array.from(b, v => v.toString(16).padStart(2, '0')).join('')
			return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
		}
		try {
			Object.defineProperty(c, 'randomUUID', { value: randomUUID, configurable: true })
		} catch {
			// Host froze crypto descriptor.
		}
	}
}

function toFileUri(rawPath: string, workspaceRoot?: string): string | null {
	const cleaned = rawPath.trim()
	if (!cleaned) return null
	let resolved = cleaned.replace(/\\/g, '/')
	if (!resolved.startsWith('/') && !/^[A-Za-z]:\//.test(resolved)) {
		if (!workspaceRoot) return null
		const base = workspaceRoot.replace(/\\/g, '/').replace(/\/+$/, '')
		resolved = `${base}/${resolved.replace(/^\.\//, '')}`
	}
	if (/^[A-Za-z]:\//.test(resolved)) {
		return 'file:///' + resolved.split('/').map(encodeURIComponent).join('/').replace(/^([A-Za-z])%3A/, '$1:')
	}
	return 'file://' + resolved.split('/').map((seg, i) => (i === 0 ? '' : encodeURIComponent(seg))).join('/')
}

const toggleResultSchema = z.object({ isError: z.boolean().optional() }).passthrough()

export function createAgyHostBridge(app: any, getWorkspace: () => string | undefined, onToast: (msg: string) => void) {
	const caps = () => app?.getHostCapabilities?.() || {}

	const copyFallback = async (text: string) => {
		try {
			await navigator.clipboard.writeText(text)
			onToast('已复制到剪贴板')
			return true
		} catch {
			onToast('当前视图不支持发送，请手动复制')
			return false
		}
	}

	return {
		canSend: () => Boolean(caps().message),
		canAttach: () => Boolean(caps().updateModelContext),
		canOpenLinks: () => Boolean(caps().openLinks),
		async attachContext(text: string, { label = 'Muse Code 回复', description }: { label?: string, description?: string } = {}) {
			const value = String(text || '').trim()
			if (!value) return false
			if (caps().updateModelContext) {
				try {
					await app.updateModelContext({
						content: [
							{
								type: 'text',
								text: value.slice(0, 16_000),
								_meta: { 'com.google.antigravity/ui': { label, ...(description ? { description } : {}) } }
							}
						]
					})
					onToast('已附加到 Antigravity 下条消息')
					return true
				} catch {
					return copyFallback(value)
				}
			}
			return copyFallback(value)
		},
		async sendToChat(text: string, { newChat = false }: { newChat?: boolean } = {}) {
			const value = String(text || '').trim()
			if (!value) return false
			if (caps().message) {
				try {
					await app.sendMessage(
						{ role: 'user', content: [{ type: 'text', text: value.slice(0, 16_000) }] },
						newChat ? { _meta: { 'com.google.antigravity/message': { target: 'new' } } } : undefined
					)
					onToast(newChat ? '已在新对话中发送' : '已发送到 Antigravity 对话')
					return true
				} catch {
					return copyFallback(value)
				}
			}
			return copyFallback(value)
		},
		async openFile(filePath: string, line?: number) {
			const uri = toFileUri(filePath, getWorkspace())
			if (!uri) {
				onToast('无法解析文件路径：' + filePath)
				return false
			}
			try {
				const result = await app.request(
					{ method: 'com.google.antigravity/toggle-aux-pane', params: { tabType: 'fileView', uri } },
					toggleResultSchema
				)
				if (result?.isError) {
					onToast(`无法在侧栏打开 ${filePath}${line ? `:${line}` : ''}`)
					return false
				}
				return true
			} catch {
				onToast(`当前视图不支持直接打开文件：${filePath}`)
				return false
			}
		},
		async openLink(url: string) {
			try {
				const parsed = new URL(url)
				if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
				if (caps().openLinks) {
					await app.openLink({ url: parsed.href })
					return true
				}
				window.open(parsed.href, '_blank', 'noopener,noreferrer')
				return true
			} catch {
				onToast('无法打开链接，请在浏览器中打开。')
				return false
			}
		}
	}
}
