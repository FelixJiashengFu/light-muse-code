import { useId } from 'react'

const paths = {
	star: 'M12 2.5 14.96 8.56 21.65 9.51 16.8 14.22 17.97 20.9 12 17.74 6.03 20.9 7.2 14.22 2.35 9.51 9.04 8.56Z',
	history: 'M3 4v5h5M3.5 9A9 9 0 1 1 3 15m9-8v5l3.5 2',
	resume: 'M4 10a8.5 8.5 0 1 1 .9 7M3 4v6h6m2-2 5.5 4-5.5 4Z',
	refresh: 'M20 5v5h-5M4 19v-5h5M4.2 9a8.2 8.2 0 0 1 15.4-.5M19.8 15a8.2 8.2 0 0 1-15.4.5',
	list: 'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
	pin: 'm15 3 6 6-3 1-4 5 1 3-9-9 3 1 5-4 1-3ZM10 14l-7 7',
	edit: 'M14 5l5 5m-2-8 5 5-13 13-6 1 1-6L17 2Z',
	trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
	download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
	save: 'M5 3h11l4 4v14H4V3h1ZM8 3v6h8V3M8 21v-8h8v8',
	conversation: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-6 4V5a1 1 0 0 1 1-1ZM8 9h8m-8 4h5',
	settings: 'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
	folder: 'M3 7V5a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
	model: 'm12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10M7.5 4.5l9 5',
	mode: 'M12 2 3.5 5.5V11c0 5 4.7 9 8.5 11 3.8-2 8.5-6 8.5-11V5.5ZM8.5 12l2.5 2.5 5-5',
	effort: 'm14 2-11 12h8l-1 8 11-12h-8Z',
	key: 'M15.5 15a6.5 6.5 0 1 0-6.2-4.5L2 18v4h4v-3h3v-3l1.9-1.9A6.5 6.5 0 0 0 15.5 15ZM17 7.5h.1',
	budget: 'M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v3m4 4h-5a2 2 0 0 0 0 5h5',
	down: 'm6 9 6 6 6-6',
	up: 'M12 20V4m-7 7 7-7 7 7',
	back: 'M20 12H4m7-7-7 7 7 7',
	insert: 'M18 18 6 6m0 10V6h10',
	copy: 'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1',
	check: 'm4 12 5 5L20 6',
	close: 'M6 6l12 12M6 18 18 6',
	diff: 'M4 4h16v16H4zM8 9h8m-4-2v4m-4 4h8',
	search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
	test: 'M8 3h8m-6 0v7L4 19q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8',
	stop: 'M5 5h14v14H5z',
	jump: 'M12 4v16m-6-6 6 6 6-6',
	terminal: 'm4 5 7 7-7 7m9-1h7',
	cli: 'M4 5h16v14H4zM8 10l3 2-3 2m5 0h3',
	link: 'M14 5h5v5m0-5-7 7m-2-5H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-4',
	send: 'M4 12 20 4l-4 16-4-6-8-2Z',
	quote: 'M7 7h4v5l-2 4H6l2-4H7zm8 0h4v5l-2 4h-3l2-4h-1z',
	file: 'M6 3h8l4 4v14H6zM14 3v4h4'
}

export type IconName = keyof typeof paths
export function Icon({ name, size = 16 }: { name: IconName, size?: number }) {
	return <svg aria-hidden={true} width={size} height={size} viewBox="0 0 24 24" fill="none"
		stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
		<path d={paths[name]} />
	</svg>
}

export function Mark() {
	return <span aria-hidden={true} className="mc-mark">
		<svg viewBox="0 0 24 24" fill="none" width="100%" height="100%">
			<path d="M5 18V6l7 7 7-7v12" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
			<circle cx="19" cy="18" r="1.7" fill="white" />
		</svg>
	</span>
}

/** Interlaced curves echo the twin peaks of the Muse glyph. */
export function Wave() {
	const id = useId()
	return <svg aria-hidden={true} className="mc-wave" viewBox="0 0 320 96" fill="none">
		<defs>
			<linearGradient id={id}>
				<stop stopColor="#5266ff" stopOpacity="0"/>
				<stop offset=".32" stopColor="#756aff"/>
				<stop offset=".55" stopColor="#3489ff"/>
				<stop offset=".73" stopColor="#0ebacb"/>
				<stop offset="1" stopColor="#0ebacb" stopOpacity="0"/>
			</linearGradient>
		</defs>
		<g stroke={'url(#' + id + ')'} strokeWidth=".9">
			{Array.from({ length: 26 }, (_, i) => {
				const t = i / 25
				return <path key={i} opacity={0.38 + 0.42*t} d={[
					'M 0 49 C 50 49', 58+t*19, 69-12*t, 98+t*14, 28+42*t,
					'S', 142+t*16, 53-94*t, 173+t*15, 58-20*t,
					'S', 230+t*10, 23+65*t, 254+t*12, 40+11*t,
					'Q 288 46 320 47'
				].join(' ')} />
			})}
		</g>
	</svg>
}
