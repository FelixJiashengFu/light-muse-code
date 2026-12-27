import { writeFile } from 'node:fs/promises'
import { extname, isAbsolute } from 'node:path'

// The renderer sends text only. The native dialog supplies the destination.
export async function exportConversation(markdown, pick) {
	if (typeof markdown !== 'string' || !markdown.startsWith('# Muse Code') || Buffer.byteLength(markdown) > 8 * 1024 * 1024) {
		throw new Error('导出内容无效或超过 8 MiB。')
	}
	const { canceled, filePath } = await pick({
		title: '导出会话记录',
		defaultPath: 'Muse-' + new Date().toISOString().replace(/[:.]/g, '-') + '.md',
		filters: [{ name: 'Markdown', extensions: ['md'] }]
	})
	if (canceled) return false
	if (!filePath || !isAbsolute(filePath) || extname(filePath).toLowerCase() !== '.md') {
		throw new Error('请选择扩展名为 .md 的文件。')
	}
	try {
		await writeFile(filePath, markdown, { flag: 'wx', mode: 0o600 })
	} catch (error) {
		throw new Error(error.code === 'EEXIST' ? '文件已存在，请换一个文件名。' : '导出失败，请检查目录权限和磁盘空间。')
	}
	return true
}
