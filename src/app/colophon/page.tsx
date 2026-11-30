import type { Metadata } from 'next';

import Hyperlink from '@/components/atoms/link';
import { siteConfig } from '@/lib/constant';

export const metadata: Metadata = {
	title: 'Colophon',
	description:
		'The blueprint for this website including typeset, technologies and credits. Take what you please and happy building!',
	alternates: {
		canonical: `${siteConfig.url}/colophon`,
	},
};

export default function ColophonPage() {
	return (
		<>
			<header>
				<h1>Mi casa es tu casa</h1>
			</header>
			<main>
				<ul>
					<li>
						Typeset in Bricolage Grotesque, Wotfard and Maple Mono.
					</li>
					<li>
						Built with TypeScript, Next.js, Tailwind CSS and MDX.
					</li>
					<li>
						Designed on Figma. Inspired by{' '}
						<Hyperlink href="https://leerob.io">
							Lee Robinson
						</Hyperlink>{' '}
						and{' '}
						<Hyperlink href="https://www.alexchantastic.com">
							Alex Chan
						</Hyperlink>
						.
					</li>
					<li>
						Full-width name thanks to Roman Komarov’s{' '}
						<Hyperlink href="https://kizu.dev/fit-to-width/">
							fit-to-width text
						</Hyperlink>{' '}
						technique.
					</li>
					<li>
						Text trimming thanks to Jason Bradberry’s{' '}
						<Hyperlink href="https://piccalil.li/blog/why-im-excited-about-text-box-trim-as-a-designer/">
							article on text-box-trim
						</Hyperlink>
						.
					</li>
				</ul>
			</main>
		</>
	);
}
