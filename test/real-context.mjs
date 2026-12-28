// A real CLI, a local Responses fixture and a disposable home. Verify the
// actual input supplied to the model, independently of the rendered text.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import test from 'node:test'
import { createDesktopHost } from '../desktop/host.mjs'
import { uuidv7 } from '../lib/msp.js'
import { isolatedMuse } from './real-home.mjs'

const model = 'muse-spark-1.3'

function complete(response, text) {
	const id = 'resp_' + uuidv7()
	const message = { id: 'msg_' + uuidv7(), type: 'message', role: 'assistant', status: 'completed',
		content: [{ type: 'output_text', text, annotations: [] }] }
	const result = { id, object: 'response', status: 'completed', model, output: [message],
		usage: { input_tokens: 20, output_tokens: 5, total_tokens: 25 } }
	let sequence = 0
	const emit = (type, data) => response.write('event: ' + type + '\ndata: ' +
		JSON.stringify({ type, sequence_number: sequence++, ...data }) + '\n\n')
	response.writeHead(200, { 'content-type': 'text/event-stream' })
	emit('response.created', { response: { ...result, status: 'in_progress', output: [] } })
	emit('response.output_item.added', { output_index: 0, item: { ...message, content: [], status: 'in_progress' } })
	const at = { item_id: message.id, output_index: 0, content_index: 0 }
	emit('response.content_part.added', { ...at, part: { ...message.content[0], text: '' } })
	emit('response.output_text.delta', { ...at, delta: text })
	emit('response.output_text.done', { ...at, text })
	emit('response.content_part.done', { ...at, part: message.content[0] })
	emit('response.output_item.done', { output_index: 0, item: message })
	emit('response.completed', { response: result })
	response.end()
}

test('真实 Muse · 新进程发给本地 Responses 服务的请求包含上一轮问答和独立的新问题', { timeout: 300_000 }, async t => {
	const { workspace, stateDir, config, catalog, cleanup } = isolatedMuse()
	const first = 'user-first-' + uuidv7(), answer = 'assistant-first-' + uuidv7()
	const second = 'user-second-' + uuidv7(), final = 'assistant-second-' + uuidv7()
	let host, verified = false
	const server = createServer(async (req, res) => {
		if (req.method === 'GET') {
			res.writeHead(200, { 'content-type': 'application/json' })
			res.end('{"object":"list","data":[]}')
			return
		}
		if (req.url !== '/v1/responses') { res.writeHead(404); res.end(); return }
		const chunks = []
		for await (const chunk of req) chunks.push(chunk)
		const { input } = JSON.parse(Buffer.concat(chunks).toString('utf8'))
		const locate = (role, marker) => input.findIndex(row => row.role === role && JSON.stringify(row.content).includes(marker))
		const a = locate('user', first), b = locate('assistant', answer), c = locate('user', second)
		if (c >= 0 && a >= 0 && a < b && b < c && !JSON.stringify(input[c]).includes(first)) verified = true
		complete(res, c >= 0 ? final : answer)
	})
	t.after(async () => {
		await host?.dispose()
		server.closeAllConnections()
		server.close()
		cleanup()
	})
	server.listen(0, '127.0.0.1')
	await once(server, 'listening')
	const local = 'http://127.0.0.1:' + server.address().port + '/v1'
	mkdirSync(config, { recursive: true })
	writeFileSync(join(config, 'settings.json'), JSON.stringify({
		schema_version: 1, provider: 'meta', model,
		endpoint_transport: {
			base_url: local, auth: 'command',
			bearer_command: [process.execPath, '-e', "process.stdout.write('offline-test-placeholder')"]
		},
		model_catalog: [{ provider_id: 'meta', profile_id: 'muse', model_id: model, context_limit: 1007997,
			is_default: true, display_label: 'Offline fixture' }]
	}))
	writeFileSync(join(catalog, 'fixture.json'), JSON.stringify({ rows: [
		{ model_id: model, is_default: true, cost: { input: '1', output: '1' } }
	] }))
	const call = async (path, body) => {
		const response = await host.request('/plugins/dsh-muse-code/' + path, body)
		assert.equal(response.ok, true, response.error)
		return response
	}
	const send = async (text, expected) => {
		await call('prompt', { text })
		for (let i = 0; i < 600; i++) {
			const { snapshot } = await call('state')
			if (snapshot.status === 'idle' && snapshot.items.some(m => m.kind === 'agentMessage' && m.text === expected)) return
			if (snapshot.lastTurn?.terminal === 'failed') assert.fail('Muse declined the offline fixture')
			await sleep(100)
		}
		assert.fail('No fixture reply')
	}
	host = createDesktopHost({ workspace, stateDir })
	const { snapshot } = await call('enable', { enabled: true })
	const id = snapshot.session.sessionId
	assert.equal(snapshot.session.providerId, 'meta')
	await send(first, answer)
	await host.dispose()
	host = createDesktopHost({ workspace, stateDir })
	const page = await call('sessions', { action: 'list', workspace })
	assert.ok(page.sessions.some(row => row.id === id))
	const before = (await call('state')).snapshot.budget.spentUsd
	const restored = await call('sessions', {
		action: 'resume', workspace, id, providerId: 'meta', expectedSessionId: null, confirm: true
	})
	assert.equal(restored.snapshot.session.sessionId, id)
	assert.equal(restored.snapshot.budget.spentUsd, before)
	await send(second, final)
	assert.equal(verified, true, 'Missing or out-of-order prior messages in the actual model request')
	assert.ok((await call('state')).snapshot.budget.spentUsd > before)
	t.diagnostic('Verified separate user → assistant → user inputs at loopback /v1/responses. No paid requests.')
})
