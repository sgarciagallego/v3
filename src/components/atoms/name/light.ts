import { isWaiting } from '@/lib/entrance';
import isSelected from '@/utils/isSelected';
import onTap from '@/utils/onTap';

const HEAVY = 800; // how the name rests, and the heaviest that the font has
const THIN = 200;
const STEP = 10; // each weight is work for the browser the first time, and less than this is not seen
const SPREAD = 0.9; // how far the light reaches along the name, in ems
const NEAR = 56; // how far above or beside the name it starts, in pixels
const THINS = 20; // how quickly a letter gets thin, and heavy again behind the cursor
const TRAILS = 9;
const RESTS = 7; // and when the cursor has left
const YIELDS = 26; // or when the cursor is below, where the slogan has its turn
const WAVE = 0.75; // how long the wave of a tap lasts, in seconds
const LONGEST = 1 / 30;

type Letter = {
	element: HTMLElement;
	middle: number;
	thin: number; // from 0 at rest to 1
	speed: number;
	weight: number;
};

const bell = (distance: number, spread: number) =>
	Math.exp(-((distance / spread) ** 2));

type Box = Record<'top' | 'bottom' | 'left' | 'right' | 'below', number>;

// The name rests at its heaviest, so the letters get thinner where the cursor is.
export default function light(name: HTMLElement) {
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const listeners = new AbortController();
	const { signal } = listeners;

	let letters: Letter[] = [];
	let box: Box;
	let em = 0;
	let cursor: { x: number; y: number } | undefined;
	let pointer: { x: number; strength: number } | undefined;
	let release = RESTS;
	let wave: { x: number; began: number } | undefined;
	let request = 0;
	let last = 0;

	// In pixels of the page, so that scrolling does not change them. Not while the name comes in.
	function measured() {
		if (em) return true;
		if (
			isWaiting() ||
			name.getAnimations({ subtree: true }).length ||
			document.fonts.status === 'loading'
		) {
			return false;
		}

		const rect = name.getBoundingClientRect();
		const next = name.closest('h1')?.nextElementSibling;
		const gap = (next?.getBoundingClientRect().top ?? 0) - rect.bottom;
		box = {
			top: rect.top + scrollY,
			bottom: rect.bottom + scrollY,
			left: rect.left + scrollX,
			right: rect.right + scrollX,
			// Not as far as what comes next, which has an effect of its own.
			below: next ? Math.max(gap / 2, 1) : NEAR,
		};
		em = Number.parseFloat(getComputedStyle(name).fontSize);
		letters = [...name.querySelectorAll<HTMLElement>('.glyph')].map(
			element => {
				const { left, width } = element.getBoundingClientRect();

				return {
					element,
					middle: left + scrollX + width / 2,
					thin: 0,
					speed: 0,
					weight: HEAVY,
				};
			}
		);

		return true;
	}

	function rest() {
		cancelAnimationFrame(request);
		request = 0;
		pointer = undefined;
		wave = undefined;
		delete name.dataset.lit;

		for (const letter of letters) {
			letter.thin = 0;
			letter.speed = 0;
			letter.weight = HEAVY;
			letter.element.style.removeProperty('--weight');
		}
	}

	function aim(middle: number, now: number) {
		const lit = pointer
			? pointer.strength * bell(middle - pointer.x, SPREAD * em)
			: 0;

		if (!wave) return lit;

		const gone = (now - wave.began) / 1000 / WAVE;
		const reach = Math.max(wave.x - box.left, box.right - wave.x) + em;
		const ring = Math.abs(middle - wave.x) - gone * reach;

		return Math.max(lit, bell(ring, SPREAD * em) * (1 - gone * 0.5));
	}

	function frame(now: number) {
		if (calm.matches) return rest();
		if (wave && now - wave.began > WAVE * 1000) wave = undefined;

		const step = Math.min((now - last) / 1000, LONGEST);
		let moves = Boolean(wave);
		last = now;

		for (const letter of letters) {
			const to = aim(letter.middle, now);
			const pull =
				wave || to > letter.thin ? THINS : pointer ? TRAILS : release;

			// A spring that never overshoots, worked out exactly, so that it is the same at any frame rate.
			const off = letter.thin - to;
			const push = letter.speed + off * pull;
			const left = Math.exp(-pull * step);
			letter.thin = to + (off + push * step) * left;
			letter.speed = (letter.speed - push * pull * step) * left;
			// Closer than half a step of weight, and slow.
			if (
				Math.abs(to - letter.thin) > 0.01 ||
				Math.abs(letter.speed) > 0.1
			) {
				moves = true;
			}

			const weight =
				HEAVY -
				STEP *
					Math.round(
						((HEAVY - THIN) *
							Math.min(Math.max(letter.thin, 0), 1)) /
							STEP
					);
			if (weight === letter.weight) continue;
			letter.weight = weight;
			letter.element.style.setProperty('--weight', `${weight}`);
		}

		if (moves) request = requestAnimationFrame(frame);
		else if (pointer) request = 0;
		else rest();
	}

	function start() {
		if (request) return;
		name.dataset.lit = '';
		last = performance.now();
		request = requestAnimationFrame(frame);
	}

	const resizes = new ResizeObserver(() => {
		rest();
		letters = [];
		em = 0;
		look();
	});
	resizes.observe(name);

	// Works out the light from where the pointer was last, as the page can move under it.
	function look() {
		if (!cursor || calm.matches || !measured()) return;

		const x = cursor.x + scrollX;
		const y = cursor.y + scrollY;
		const away = Math.hypot(
			Math.max(box.left - x, x - box.right, 0) / NEAR,
			Math.max((box.top - y) / NEAR, (y - box.bottom) / box.below, 0)
		);
		release = y > box.bottom ? YIELDS : RESTS;

		// At once, as the copies would hide the colour that the browser gives to selected letters.
		if (isSelected(name)) {
			if (request || pointer) rest();
			return;
		}

		const near = away < 1;
		if (!near && !pointer) return;

		// Grows slowly at first, and fastest half way.
		const strength = (1 - away) ** 2 * (1 + 2 * away);
		pointer = near ? { x, strength } : undefined;
		start();
	}

	function follow({ pointerType, clientX, clientY }: PointerEvent) {
		if (pointerType === 'touch') return;
		cursor = { x: clientX, y: clientY };
		look();
	}

	addEventListener('pointermove', follow, { passive: true, signal });
	// Comes without a movement, for a pointer that was there before the page.
	addEventListener('pointerover', follow, { passive: true, signal });
	addEventListener('scroll', look, { passive: true, signal });
	document.addEventListener('selectionchange', look, { signal });
	name.addEventListener('animationend', look, { signal });
	document.documentElement.addEventListener(
		'pointerleave',
		() => {
			cursor = undefined;
			if (!pointer) return;
			pointer = undefined;
			start();
		},
		{ signal }
	);

	onTap(
		name,
		({ pageX }) => {
			if (calm.matches || isSelected(name) || !measured()) return;
			wave = { x: pageX, began: performance.now() };
			start();
		},
		signal
	);

	return () => {
		listeners.abort();
		resizes.disconnect();
		rest();
	};
}
