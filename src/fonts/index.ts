import { Bricolage_Grotesque } from 'next/font/google';
import localFont from 'next/font/local';

export const heading = Bricolage_Grotesque({
	subsets: ['latin'],
	display: 'swap',
	fallback: ['sans-serif'],
	variable: '--heading',
});

export const mono = localFont({
	src: [
		{
			path: './mono/roman/400.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: './mono/italic/400.woff2',
			weight: '400',
			style: 'italic',
		},
		{
			path: './mono/roman/800.woff2',
			weight: '800',
			style: 'normal',
		},
		{
			path: './mono/italic/800.woff2',
			weight: '800',
			style: 'italic',
		},
	],
	display: 'swap',
	fallback: ['monospace'],
	variable: '--mono',
});

export const sans = localFont({
	src: [
		{
			path: './sans/roman/400.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: './sans/italic/400.woff2',
			weight: '400',
			style: 'italic',
		},
		{
			path: './sans/roman/500.woff2',
			weight: '500',
			style: 'normal',
		},
		{
			path: './sans/italic/500.woff2',
			weight: '500',
			style: 'italic',
		},
	],
	display: 'swap',
	fallback: ['sans-serif'],
	variable: '--sans',
});

// Six letters of eight typefaces, for the word "everyone". The weight is which one.
export const everyone = localFont({
	src: [
		{ path: './everyone/didone.woff2', weight: '100' },
		{ path: './everyone/slab.woff2', weight: '200' },
		{ path: './everyone/blackletter.woff2', weight: '300' },
		{ path: './everyone/script.woff2', weight: '400' },
		{ path: './everyone/pixel.woff2', weight: '500' },
		{ path: './everyone/typewriter.woff2', weight: '600' },
		{ path: './everyone/inline.woff2', weight: '700' },
		{ path: './everyone/outline.woff2', weight: '800' },
	],
	display: 'swap',
	preload: false,
	adjustFontFallback: false,
	variable: '--everyone',
});
