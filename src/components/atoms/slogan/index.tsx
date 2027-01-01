// biome-ignore-all lint/suspicious/noArrayIndexKey: letters of a fixed string; position is the identity.
'use client';

import { useEffect, useRef } from 'react';

import mix from './mix';
import { facesOf, mixes } from './mixes';

const words = ['Building', 'the', 'web', 'for'];

const order = (value: number) => ({ '--order': value }) as React.CSSProperties;

export default function Slogan() {
	const last = useRef<HTMLSpanElement>(null);

	useEffect(() => (last.current ? mix(last.current) : undefined), []);

	return (
		<h2 className="slogan">
			{words.map((word, index) => (
				<span key={word} className="slogan-word" style={order(index)}>
					{word}{' '}
				</span>
			))}
			<span
				ref={last}
				className="slogan-word slogan-last"
				style={order(words.length)}
			>
				{'everyone'.split('').map((letter, index) => (
					<span
						key={index}
						className="glyph"
						data-letter={letter}
						style={{ ...order(index), ...facesOf(mixes[0][index]) }}
					>
						{letter}
					</span>
				))}
			</span>
		</h2>
	);
}
