/** The shared public-text projection for saved copies and one-off exports. */
export function isMessage(item) {
	return (item?.kind === 'userMessage' || item?.kind === 'agentMessage') &&
		typeof item.text === 'string' && !!item.text.trim() && item.status !== 'inProgress'
}

export function conversation(items) {
	return items.filter(isMessage).map(({ kind, text }) => ({ kind, text }))
}
