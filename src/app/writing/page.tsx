import type { Metadata } from 'next';

import Posts from '@/components/molecules/posts';
import { siteConfig } from '@/lib/constant';

export const metadata: Metadata = {
	title: 'Writing',
	description:
		'Friendly developer tutorials, write-ups on personal and professional projects, and advice from an unconventional perspective.',
	alternates: {
		canonical: `${siteConfig.url}/writing`,
	},
};

export default function WritingPage() {
	return (
		<>
			<header>
				<h1>Writing</h1>
			</header>
			<Posts />
		</>
	);
}
