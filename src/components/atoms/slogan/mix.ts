import isSelected from '@/utils/isSelected';
import onTap from '@/utils/onTap';

import { facesOf, mixes } from './mixes';

const calm = '(prefers-reduced-motion: reduce)';
const SETTLES = 700;

export default function mix(word: HTMLElement) {
	const letters = [...word.querySelectorAll<HTMLElement>('.glyph')];
	const listeners = new AbortController();
	const { signal } = listeners;
	const moves = () => word.getAnimations({ subtree: true });
	let turn = 0;
	let began = Number.POSITIVE_INFINITY;
	let waits: number | undefined;

	if (!matchMedia(calm).matches) {
		const family = getComputedStyle(word).getPropertyValue('--everyone');
		for (const { font } of mixes[0]) {
			document.fonts.load(`${font} 1em ${family}`).catch(() => {});
		}
	}

	function start(x: number) {
		if (matchMedia(calm).matches || moves().length || isSelected(word)) {
			return;
		}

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
