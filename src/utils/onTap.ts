const LONG = 300; // in milliseconds, after which it is a long press
const FAR = 10; // in pixels, from where it is a drag

// A touch that is neither a scroll nor a long press. Not a click listener, as screen readers call an element with one clickable.
export default function onTap(
	element: HTMLElement,
	tap: (event: PointerEvent) => void,
	signal: AbortSignal
) {
	let down: PointerEvent | undefined;

	element.addEventListener(
		'pointerdown',
		event => {
			down =
				event.pointerType === 'touch' && event.isPrimary
					? event
					: undefined;
		},
		{ passive: true, signal }
	);
	element.addEventListener(
		'pointercancel',
		() => {
			down = undefined;
		},
		{ passive: true, signal }
	);
	element.addEventListener(
		'pointerup',
		event => {
			if (
				down?.pointerId === event.pointerId &&
				event.timeStamp - down.timeStamp < LONG &&
				Math.hypot(
					event.clientX - down.clientX,
					event.clientY - down.clientY
				) < FAR
			) {
				tap(event);
			}
			down = undefined;
		},
		{ passive: true, signal }
	);
}
