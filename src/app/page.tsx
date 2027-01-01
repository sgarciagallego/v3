import type { Metadata } from 'next';

import Img from '@/components/atoms/image';
import JsonLd from '@/components/atoms/jsonld';
import Hyperlink from '@/components/atoms/link';
import Posts from '@/components/molecules/posts';
import PhotoGrid from '@/components/templates/grid/photo';
import Spacer from '@/components/templates/grid/spacer';
import carousel from '@/lib/carousel';
import { siteConfig, work } from '@/lib/constant';
import { person } from '@/lib/schema';

export const metadata: Metadata = {
	title: siteConfig.title,
	description:
		'I’m Sergio, a web developer based out of Cambridgeshire, and I love working with web technologies to bridge the human-computer divide.',
	alternates: {
		canonical: siteConfig.url,
	},
};

export default function HomePage() {
	return (
		<Spacer>
			<JsonLd data={{ '@context': 'https://schema.org', ...person }} />
			<section>
				<p>
					I’m a {work.currentRole} based out of Cambridgeshire, and
					currently work at{' '}
					<Hyperlink href={work.currentCompanyHref}>
						{work.currentCompany}
					</Hyperlink>
					. I create experiences designed to scale with{' '}
					<Hyperlink href="https://react.dev">React</Hyperlink>{' '}
					frameworks and{' '}
					<Hyperlink href="https://jamstack.org">Jamstack</Hyperlink>{' '}
					architecture to bridge the human-computer divide between
					business and people.
				</p>
			</section>
			<PhotoGrid>
				{carousel.map((image, index) => (
					<Img
						key={image.src}
						src={image.src}
						alt={image.alt}
						sizes="(min-width: 768px) 265px, 100vw"
						loading={index < 3 ? 'eager' : 'lazy'}
					/>
				))}
			</PhotoGrid>
			<section>
				<p>
					I write about personal and professional projects and
					hobbies, which I hope will help people out across the web! I
					won’t niche down, so you’ll notice that my writing follows
					my interests at the time.
				</p>
				<Posts trim />
			</section>
		</Spacer>
	);
}
