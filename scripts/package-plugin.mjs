// Create a local-install ZIP from npm's allowlist plus locked runtime packages.
// Keep the staging tree outside the checkout to catch missing dependencies.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const { name, version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
if (name !== 'dsh-muse-code' || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version)) throw new Error('Invalid package metadata')
const npm = process.env.npm_execpath
if (!npm) throw new Error('Use npm run package:plugin')
const work = mkdtempSync(join(tmpdir(), 'muse-plugin-'))
const stage = join(work, name)
const file = join(dist, name + '-v' + version + '.zip')

try {
	mkdirSync(dist, { recursive: true })
	const parsed = JSON.parse(execFileSync(process.execPath, [
		npm, 'pack', '--dry-run', '--json', '--ignore-scripts'
	], { cwd: root, encoding: 'utf8' }))
	const manifest = Array.isArray(parsed) ? parsed[0] : (parsed?.[name] ?? Object.values(parsed ?? {})[0] ?? parsed)
	for (const { path } of manifest.files) {
		const target = join(stage, path)
		mkdirSync(dirname(target), { recursive: true })
		cpSync(join(root, path), target)
	}
	cpSync(join(root, 'package-lock.json'), join(stage, 'package-lock.json'))
	// The README's relative screenshots and the two guides work offline too.
	cpSync(join(root, 'docs'), join(stage, 'docs'), { recursive: true })
	execFileSync(process.execPath, [
		npm, 'ci', '--omit=dev', '--prefer-offline', '--ignore-scripts', '--no-audit', '--no-fund'
	], { cwd: stage, stdio: 'inherit' })
	const host = await import(pathToFileURL(join(stage, 'lib', 'index.js')).href)
	if (typeof host.apply !== 'function') throw new Error('Missing plugin entry point')
	const options = { cwd: work, stdio: 'inherit' }
	// Always build an entirely new archive. zip would otherwise keep old files.
	const archive = join(work, 'plugin.zip')
	if (process.platform === 'win32') {
		const tar = join(process.env.SystemRoot || 'C:/Windows', 'System32', 'tar.exe')
		execFileSync(tar, ['-c', '--format=zip', '-f', archive, name], options)
	} else {
		execFileSync('zip', ['-q', '-r', archive, name], options)
	}
	cpSync(archive, file)
	console.log(file)
} finally {
	rmSync(work, { recursive: true, force: true })
}
