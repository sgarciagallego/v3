// biome-ignore-all lint/suspicious/noArrayIndexKey: characters of a fixed string; position is the identity.
type Size = 'sm' | 'md' | 'lg';

const words: { text: string; size: Size }[] = [
	{ text: 'Sergio', size: 'sm' },
	{ text: ' Garcia', size: 'md' },
	{ text: ' Gallego', size: 'lg' },
];

const sizes: Size[] = ['sm', 'md', 'lg'];

const multipliers: Record<Size, number> = { sm: 0.027, md: 0.009, lg: 0.003 };

const characters = words.flatMap(word =>
	word.text.split('').map(char => ({ char, size: word.size }))
);

const lettersIn = (size: Size) =>
	characters.filter(
		character =>
			character.char !== ' ' &&
			sizes.indexOf(character.size) <= sizes.indexOf(size)
	).length;

const quadraticCurve = (index: number, size: Size) => {
	const total = lettersIn(size);
	const mid = total % 2 === 0 ? total / 2 - 0.5 : Math.floor(total / 2);

	return `${(multipliers[size] * (index - mid) ** 2).toFixed(2)}s`;
};

const delays = (letter: number, size: Size) =>
	Object.fromEntries(
		sizes
			.filter(variant => sizes.indexOf(size) <= sizes.indexOf(variant))
			.map(variant => [
				`--delay-${variant}`,
				quadraticCurve(letter, variant),
			])
	) as React.CSSProperties;

export default function Name() {
	let letter = -1;

	return (
		<h1 className="name">
			<span className="name-space">
				<span className="name-text">
					{characters.map(({ char, size }, index) => {
						if (char !== ' ') letter++;

						return (
							<span
								key={index}
								className={`name-${size}`}
								style={
									char === ' '
										? undefined
										: delays(letter, size)
								}
							>
								{char}
							</span>
						);
					})}
				</span>
			</span>
			<span className="name-measure" aria-hidden="true">
				{characters.map(({ char, size }, index) => (
					<span key={index} className={`name-${size}`}>
						{char}
					</span>
				))}
			</span>
		</h1>
	);
}
