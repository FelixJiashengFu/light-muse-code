import assert from 'node:assert/strict'
import test from 'node:test'
import { conversation, asMarkdown, quoteMessages, fitsPrompt } from '../src/record-format.ts'

const messages = [
	{ kind: 'userMessage', text: '解读这段代码\n第二行' },
	{ kind: 'agentMessage', text: '这是正文。\n```js\nconst x = 42\n```\n<img src="https://invalid.test/track">' }
]

test('当前会话导出与记录只提取已完成的公开正文', () => {
	const result = conversation([
		{ ...messages[0], name: 'hidden' }, { kind: 'toolCall', text: 'hidden' },
		{ kind: 'agentMessage', status: 'inProgress', text: 'hidden' },
		{ kind: 'reasoning', text: 'hidden' }, { kind: 'userMessage', text: '   ' }, messages[1]
	])
	assert.deepEqual(result, messages)
})

test('Markdown 导出保留原文，代码围栏、HTML、外部链接和标题均为纯文本', () => {
	const doc = asMarkdown(messages, '对话 [链接](https://invalid.test/)\n# header')
	assert.match(doc, /^# Muse Code/)
	assert.ok(!doc.includes('[链接](https://invalid.test/)'))
	assert.ok(doc.includes('## 你') && doc.includes('## Muse'))
	assert.ok(doc.includes('````text\n' + messages[1].text + '\n````'))
	assert.equal(doc.endsWith('\n'), true)
})

test('引用只取已选消息并逐行标注，保留原草稿', () => {
	const result = quoteMessages('原草稿', [messages[0]])
	assert.ok(result.startsWith('原草稿\n\n'))
	assert.match(result, /> 你[\s\S]+> 解读这段代码\n> 第二行/)
	assert.ok(!result.includes('const x'))
	assert.equal(quoteMessages('原草稿', []), '原草稿')
})

test('草稿体积计入 UTF-8、JSON 转义和 Harness 会话 ID', () => {
	assert.equal(fitsPrompt('正常问题🧪'), true)
	assert.equal(fitsPrompt('中'.repeat(22000)), false)
	assert.equal(fitsPrompt('"'.repeat(33000)), false)
	assert.equal(fitsPrompt('x'.repeat(65000), 'y'.repeat(1000)), false)
})
