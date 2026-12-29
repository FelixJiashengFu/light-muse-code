import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const PKG_DIR = resolve(HERE, '..')
const ROOT = resolve(PKG_DIR, '..', '..')
const DIST_DIR = join(PKG_DIR, 'dist')

await rmSync(DIST_DIR, { recursive: true, force: true })
mkdirSync(DIST_DIR, { recursive: true })

// Ensure Tailwind utilities CSS is present and fresh before bundling UI.
const glassCssOut = join(ROOT, 'src', 'glass-utilities.css')
const tailwindBin = join(ROOT, 'node_modules', '@tailwindcss', 'cli', 'dist', 'index.mjs')
if (existsSync(tailwindBin)) {
	execFileSync(process.execPath, [tailwindBin, '-i', join(ROOT, 'src', 'glass.css'), '-o', glassCssOut], {
		cwd: ROOT,
		stdio: 'inherit'
	})
} else if (!existsSync(glassCssOut)) {
	throw new Error('src/glass-utilities.css is missing and @tailwindcss/cli is not installed in root.')
}

// 1. Bundle browser UI into a single self-contained HTML document (< 10 MiB, zero external scripts).
const uiResult = await build({
	entryPoints: [join(PKG_DIR, 'src', 'app-entry.tsx')],
	bundle: true,
	write: false,
	minify: true,
	platform: 'browser',
	format: 'iife',
	target: ['es2022'],
	jsx: 'automatic',
	loader: { '.css': 'text' },
	nodePaths: [join(PKG_DIR, 'node_modules'), join(ROOT, 'node_modules')],
	alias: {
		react: join(PKG_DIR, 'node_modules', 'react'),
		'react-dom': join(PKG_DIR, 'node_modules', 'react-dom'),
		'react/jsx-runtime': join(PKG_DIR, 'node_modules', 'react', 'jsx-runtime.js')
	},
	define: { 'process.env.NODE_ENV': '"production"' }
})

const jsCode = uiResult.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const html = [
	'<!doctype html>',
	'<html lang="zh-CN">',
	'<head>',
	'  <meta charset="utf-8">',
	'  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
	'  <title>Muse Code</title>',
	'  <style>html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}</style>',
	'</head>',
	'<body>',
	'  <div id="root"></div>',
	`  <script>${jsCode}</script>`,
	'</body>',
	'</html>'
].join('\n')

const htmlBytes = Buffer.byteLength(html, 'utf8')
if (htmlBytes >= 10 * 1024 * 1024) {
	throw new Error(`app.html exceeds 10 MiB limit (${htmlBytes} bytes)`)
}
if (/<script\s+src=/i.test(html)) {
	throw new Error('app.html must not contain external <script src=...> tags')
}
writeFileSync(join(DIST_DIR, 'app.html'), html, 'utf8')

// 2. Bundle MCP stdio server into dist/server.mjs.
await build({
	entryPoints: [join(PKG_DIR, 'src', 'server.js')],
	bundle: true,
	outfile: join(DIST_DIR, 'server.mjs'),
	platform: 'node',
	format: 'esm',
	target: ['node22'],
	nodePaths: [join(PKG_DIR, 'node_modules'), join(ROOT, 'node_modules')],
	banner: {
		js: "import { createRequire as __mcCreateRequire } from 'node:module'; const require = __mcCreateRequire(import.meta.url);"
	}
})

// 3. Co-locate muse_core.wasm next to server.mjs so lib/core.js finds it via import.meta.url.
copyFileSync(join(ROOT, 'lib', 'muse_core.wasm'), join(DIST_DIR, 'muse_core.wasm'))

const serverBytes = readFileSync(join(DIST_DIR, 'server.mjs')).length
const wasmBytes = readFileSync(join(DIST_DIR, 'muse_core.wasm')).length
console.log(`build:mcp-app: app.html ${(htmlBytes / 1024).toFixed(1)} KiB, server.mjs ${(serverBytes / 1024).toFixed(1)} KiB, muse_core.wasm ${(wasmBytes / 1024).toFixed(1)} KiB`)
