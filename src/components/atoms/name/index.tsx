// biome-ignore-all lint/suspicious/noArrayIndexKey: letters of a fixed string; position is the identity.
'use client';

import { useEffect, useRef } from 'react';

import light from './light';

const words = ['Sergio', ' Garcia', ' Gallego'];
const sizes = ['sm', 'md', 'lg'];

// How wide the heading font has each letter at its heaviest, in ems, with the letter spacing of the name.
const widths: Record<string, number> = {
	' ': 0.21,
	S: 0.664,
	G: 0.73,
	a: 0.595,
	c: 0.57,
	e: 0.59,
	g: 0.605,
	i: 0.285,
	l: 0.285,
	o: 0.61,
	r: 0.445,
};
const SPACING = -0.0375;

const widthOf = (text: string) =>
	text.split('').reduce((sum, letter) => sum + widths[letter] + SPACING, 0);

// For each length of the name: how far a letter is from the middle, and how late it lands, on a curve.
function placeOf(word: number, position: number) {
	const before =
		widthOf(
			words.slice(0, word).join('') + words[word].slice(0, position)
		) +
		(widths[words[word][position]] + SPACING) / 2;

	return Object.fromEntries(
		sizes.slice(word).flatMap((size, index) => {
			const half = widthOf(words.slice(0, word + index + 1).join('')) / 2;
			const away = half - before;

			return [
				[`--middle-${size}`, `${away.toFixed(3)}em`],
				[`--late-${size}`, ((away / half) ** 2).toFixed(3)],
			];
		})
	);
}

export default function Name() {
	const text = useRef<HTMLSpanElement>(null);

	useEffect(() => (text.current ? light(text.current) : undefined), []);

	return (
		<h1 className="name">
			<span className="name-space">
				<span ref={text} className="name-text">
					{words.map((word, index) => (
						<span key={word} className={`name-${sizes[index]}`}>
							{word.split('').map((letter, position) =>
								letter === ' ' ? (
									letter
								) : (
									<span
										key={position}
										className="glyph"
										data-letter={letter}
										style={
											placeOf(
												index,
												position
											) as React.CSSProperties
										}
									>
										{letter}
									</span>
								)
							)}
						</span>
					))}
				</span>
			</span>
			<span className="name-measure" aria-hidden="true">
				{words.map((word, index) => (
					<span key={word} className={`name-${sizes[index]}`}>
						{word.split('').map((letter, position) => (
							<span key={position}>{letter}</span>
						))}
					</span>
				))}
			</span>
		</h1>
	);
}
