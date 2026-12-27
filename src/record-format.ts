export type Message = { kind: 'userMessage' | 'agentMessage', text: string }

export function conversation(items: (Message & { status?: string })[]): Message[] {
	return items.filter(item => (item?.kind === 'userMessage' || item?.kind === 'agentMessage') &&
		typeof item.text === 'string' && item.text.trim() && item.status !== 'inProgress')
		.map(({ kind, text }) => ({ kind, text }))
}

export const author = (message: Message) => message.kind === 'userMessage' ? '你' : 'Muse'

// Export the original Markdown literally. Even unfinished code fences, image
// references and embedded HTML must remain inert in a Markdown previewer.
export function asMarkdown(messages: Message[], title: string) {
	const heading = title.replace(/\s+/g, ' ').trim().replace(/[\\`*_{}[\]()<>#+.!|~-]/g, '\\$&')
	const blocks = messages.map(message => {
		let width = 3
		for (const run of message.text.matchAll(/\x60+/g)) width = Math.max(width, run[0].length + 1)
		const fence = '\x60'.repeat(width)
		return '## ' + author(message) + '\n\n' + fence + 'text\n' + message.text + '\n' + fence
	})
	return '# Muse Code · ' + heading + '\n\n' + blocks.join('\n\n') + '\n'
}

export function quoteMessages(draft: string, messages: Message[]) {
	if (!messages.length) return draft
	const quoted = messages.map(message => '> ' + author(message) + '\n> ' + message.text.replace(/\r\n?|\n/g, '\n> '))
	return (draft ? draft + '\n\n' : '') + '以下为之前的对话摘录，仅供参考。\n\n' + quoted.join('\n\n') + '\n\n'
}

export function fitsPrompt(text: string, sessionId?: string) {
	return new TextEncoder().encode(JSON.stringify({ text: text.trim(), steer: false, sessionId })).length <= 64 * 1024
}
