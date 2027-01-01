import isSelected from '@/utils/isSelected';
import onTap from '@/utils/onTap';

import { facesOf, mixes } from './mixes';

const calm = '(prefers-reduced-motion: reduce)';
const SETTLES = 700; // when the letters begin to settle, in milliseconds

// Gives each letter two other faces, the nearest to the pointer first. The style sheet settles them.
export default function mix(word: HTMLElement) {
	const letters = [...word.querySelectorAll<HTMLElement>('.glyph')];
	const listeners = new AbortController();
	const { signal } = listeners;
	const moves = () => word.getAnimations({ subtree: true });
	let turn = 0;
	let began = Number.POSITIVE_INFINITY;
	let waits: number | undefined;

	// Ready before the first hover, as a visitor who comes back has not seen them fall.
	if (!matchMedia(calm).matches) {
		const family = getComputedStyle(word).getPropertyValue('--everyone');
		for (const { font } of mixes[0]) {
			document.fonts.load(`${font} 1em ${family}`).catch(() => {});
		}
	}

	function start(x: number) {
		// One that has not settled goes on, so that quick movements do not cut it short.
		if (matchMedia(calm).matches || moves().length || isSelected(word)) {
			return;
		}

		// Ends the entrance, and measuring makes the browser notice, or it would not start again.
		word.dataset.mixed = 'before';
		const { left, width } = word.getBoundingClientRect();
		const from = ((x - left) / width) * letters.length - 0.5;
		const first = mixes[++turn % mixes.length];
		const then = mixes[++turn % mixes.length];

		letters.forEach((letter, index) => {
			for (const [name, value] of Object.entries(
				facesOf(first[index], then[index])
			)) {
				letter.style.setProperty(name, value);
			}
			letter.style.setProperty(
				'--order',
				Math.abs(index - from).toFixed(2)
			);
		});
		word.dataset.mixed = 'now';
		began = performance.now();

		Promise.allSettled(moves().map(one => one.finished)).then(() => {
			word.dataset.mixed = 'before';
			if (waits === undefined) return;
			const next = waits;
			waits = undefined;
			start(next);
		});
	}

	word.addEventListener(
		'pointerenter',
		({ pointerType, clientX }) => {
			if (pointerType === 'touch') return;
			// One who comes back while it settles gets the next mix after it, or the word would seem to ignore them.
			if (moves().length && performance.now() - began > SETTLES) {
				waits = clientX;
			} else start(clientX);
		},
		{ signal }
	);
	word.addEventListener(
		'pointerleave',
		() => {
			waits = undefined;
		},
		{ signal }
	);
	onTap(word, ({ clientX }) => start(clientX), signal);

	return () => {
		waits = undefined;
		listeners.abort();
	};
}
