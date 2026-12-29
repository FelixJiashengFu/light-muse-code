/**
 * Main-process adapter for the shared Muse host. Delegates to the shared
 * embedded host in strict desktop mode (no port, no un-picked workspace).
 */
import { createEmbeddedHost, resolveLocalLaunch } from '../lib/embedded-host.js'

export function resolveDesktopLaunch() {
	return resolveLocalLaunch()
}

export function createDesktopHost({ stateDir, workspace, logger } = {}) {
	return createEmbeddedHost({ stateDir, workspace, mode: 'desktop', logger })
}
