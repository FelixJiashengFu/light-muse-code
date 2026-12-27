import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { exportConversation } from '../desktop/export.mjs'

test('Markdown 导出在系统选择的目录内新建文件，取消、已有文件、非 md 目标均不写入', async t => {
	const folder = await mkdtemp(join(tmpdir(), 'muse-export-'))
	t.after(() => rm(folder, { recursive: true, force: true }))
	const content = '# Muse Code · 示例\n\n正文\n'
	const target = join(folder, '项目 A.md')
	const save = path => exportConversation(content, async () => ({ canceled: !path, filePath: path }))
	assert.equal(await save(null), false)
	await assert.rejects(save(join(folder, '项目.exe')), /md/)
	await assert.rejects(save('filename.md'), /md/)
	assert.deepEqual(await readdir(folder), [])
	assert.equal(await save(target), true)
	assert.equal(await readFile(target, 'utf8'), content)
	await writeFile(target, '已有文件')
	await assert.rejects(save(target), /已存在/)
	assert.equal(await readFile(target, 'utf8'), '已有文件')
})

test('格式错误或超长的导出请求不会打开文件选择器', async () => {
	let dialogs = 0
	for (const body of [null, {}, '', 'bad', '# Muse Code ' + '大'.repeat(3_000_000)]) {
		await assert.rejects(exportConversation(body, async () => { dialogs++ }), /导出/)
	}
	assert.equal(dialogs, 0)
})
