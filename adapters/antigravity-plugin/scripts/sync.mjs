import { execFileSync } from 'node:child_process'
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const PLUGIN_DIR = resolve(HERE, '..')
const ROOT = resolve(PLUGIN_DIR, '..', '..')
const MCP_DIST = resolve(PLUGIN_DIR, '..', 'mcp-app', 'dist')
const ROOT_ICON = join(ROOT, 'icon.svg')
const TARGET_LIVE = process.env.ANTIGRAVITY_PLUGIN_DIR
	|| join(homedir(), '.gemini', 'config', 'plugins', 'light-muse-code')
const doPackage = process.argv.includes('--package')

const REQUIRED_DIST = ['server.mjs', 'app.html', 'muse_core.wasm']

mkdirSync(join(PLUGIN_DIR, 'dist'), { recursive: true })
mkdirSync(join(PLUGIN_DIR, 'assets'), { recursive: true })

for (const file of REQUIRED_DIST) {
	copyFileSync(join(MCP_DIST, file), join(PLUGIN_DIR, 'dist', file))
}
copyFileSync(ROOT_ICON, join(PLUGIN_DIR, 'assets', 'logo.svg'))

mkdirSync(TARGET_LIVE, { recursive: true })
for (const item of ['plugin.json', 'mcp_config.json', 'assets', 'skills']) {
	cpSync(join(PLUGIN_DIR, item), join(TARGET_LIVE, item), { recursive: true, force: true })
}
mkdirSync(join(TARGET_LIVE, 'dist'), { recursive: true })
for (const file of REQUIRED_DIST) {
	try {
		copyFileSync(join(PLUGIN_DIR, 'dist', file), join(TARGET_LIVE, 'dist', file))
	} catch (err) {
		if (err?.code === 'EBUSY' || err?.code === 'EPERM') {
			console.warn(`Skipped locked live file ${file} (running in Antigravity); restart MCP server to update.`)
		} else {
			throw err
		}
	}
}

console.log(`Synced Antigravity plugin to ${PLUGIN_DIR} and ${TARGET_LIVE}`)

if (doPackage) {
	const { version } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
	const outDir = join(ROOT, 'dist')
	mkdirSync(outDir, { recursive: true })
	const archiveName = `light-muse-code-antigravity-v${version}.zip`
	const archivePath = join(outDir, archiveName)
	const stage = mkdtempSync(join(tmpdir(), 'light-muse-agy-'))
	const bundleRoot = join(stage, 'light-muse-code')
	try {
		mkdirSync(bundleRoot, { recursive: true })
		for (const item of ['plugin.json', 'mcp_config.json', 'assets', 'skills', 'dist']) {
			cpSync(join(PLUGIN_DIR, item), join(bundleRoot, item), { recursive: true })
		}
		rmSync(archivePath, { force: true })
		execFileSync('zip', ['-r', archivePath, 'light-muse-code'], { cwd: stage, stdio: 'inherit' })
		console.log(`Packaged Antigravity plugin archive: ${archivePath}`)
	} finally {
		rmSync(stage, { recursive: true, force: true })
	}
}
