const mark = 'entered';

const wait = 'waits';
const LONGEST = 1200;

export const recall = `(() => {
	const { dataset } = document.documentElement;
	try {
		if (sessionStorage.${mark}) dataset.${mark} = '';
	} catch {}
	if ('${mark}' in dataset || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	dataset.${wait} = '';
	const begin = () => {
		if (!('${wait}' in dataset)) return;
		delete dataset.${wait};
		document.dispatchEvent(new Event('${wait}'));
	};
	const late = setTimeout(() => {
		dataset.${mark} = '';
		begin();
	}, ${LONGEST});
	// Only the first, as the load fails when any does, and the fallback after it is a font that not every system has.
	const [family] = getComputedStyle(document.documentElement).getPropertyValue('--heading').split(',');
	document.fonts.load('800 1em ' + family, 'Sergio').catch(() => {}).then(() => {
		clearTimeout(late);
		requestAnimationFrame(() => requestAnimationFrame(begin));
	});
})()`;

export const isWaiting = () => wait in document.documentElement.dataset;

export function remember() {
	try {
		sessionStorage.setItem(mark, '1');
	} catch {}
}

export function skip() {
	document.documentElement.dataset[mark] = '';
}

export function finish(header: HTMLElement) {
	const listeners = new AbortController();
	const { signal } = listeners;

	for (const width of ['480px', '768px', '880px']) {
		matchMedia(`(min-width: ${width})`).addEventListener('change', skip, {
			signal,
		});
	}

	function follow() {
		const moves = header.getAnimations({ subtree: true });
		Promise.allSettled(moves.map(one => one.finished)).then(() => {
			if (!signal.aborted) skip();
		});
	}

	if (isWaiting()) {
		document.addEventListener(wait, follow, { once: true, signal });
	} else follow();

	return () => listeners.abort();
}
