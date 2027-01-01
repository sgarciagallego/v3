type Face = {
	font: number;
	from: number;
};

const didone: Face = { font: 100, from: 700 };
const slab: Face = { font: 200, from: 800 };
const gothic: Face = { font: 300, from: 700 };
const script: Face = { font: 400, from: 600 };
const pixel: Face = { font: 500, from: 500 };
const typed: Face = { font: 600, from: 350 };
const inline: Face = { font: 700, from: 800 };
const outline: Face = { font: 800, from: 200 };

export const mixes: Face[][] = [
	[slab, pixel, didone, gothic, script, outline, typed, inline],
	[script, inline, gothic, pixel, typed, slab, outline, didone],
	[inline, outline, slab, typed, didone, pixel, script, gothic],
	[pixel, didone, script, slab, typed, inline, gothic, outline],
];

export const facesOf = (first: Face, then = first) => ({
	'--face': `${first.font}`,
	'--then': `${then.font}`,
	'--from': `${then.from}`,
});
