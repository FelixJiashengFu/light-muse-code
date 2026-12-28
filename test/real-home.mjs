// Run real CLI acceptance scripts in a dedicated process, never in the user's profile.
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { homedir, tmpdir } from 'node:os'
import { resolveDesktopLaunch } from '../desktop/host.mjs'

export function isolatedMuse() {
	const plan = resolveDesktopLaunch()
	assert.equal(plan?.kind, 'binary', 'Install Muse CLI or point MUSE_BIN to its native executable')
	const root = mkdtempSync(join(tmpdir(), 'muse-resume-'))
	const workspace = join(root, 'workspace 中文')
	const stateDir = join(root, 'state')
	const catalog = join(root, '.local/share/muse/model-catalog')
	const original = { ...process.env }
	const keep = new Set('systemroot windir systemdrive programfiles programfiles(x86) programdata path comspec pathext processor_architecture os userdomain username number_of_processors lang lc_all'.split(' '))
	for (const key in process.env) if (!keep.has(key.toLowerCase())) delete process.env[key]
	Object.assign(process.env, {
		HOME: root, USERPROFILE: root, XDG_CONFIG_HOME: join(root, '.config'), XDG_DATA_HOME: join(root, '.local/share'),
		HTTPS_PROXY: 'http://127.0.0.1:1', HTTP_PROXY: 'http://127.0.0.1:1', NO_PROXY: '127.0.0.1,localhost',
		MUSE_HOME: join(root, '.muse'), MUSE_BIN: plan.argv[0],
		APPDATA: join(root, 'AppData/Roaming'), LOCALAPPDATA: join(root, 'AppData/Local'),
		TMPDIR: join(root, 'tmp'), TEMP: join(root, 'tmp'), TMP: join(root, 'tmp')
	})
	assert.equal(homedir(), root)
	for (const dir of [workspace, catalog, process.env.APPDATA, process.env.LOCALAPPDATA, process.env.MUSE_HOME, process.env.TMP]) {
		mkdirSync(dir, { recursive: true })
	}
	const config = join(root, '.config/muse')
	function cleanup() {
		for (const key in process.env) if (!(key in original)) delete process.env[key]
		Object.assign(process.env, original)
		rmSync(root, { recursive: true, force: true, maxRetries: 4 })
	}
	return { root, plan, config, catalog, workspace, stateDir, cleanup }
}
