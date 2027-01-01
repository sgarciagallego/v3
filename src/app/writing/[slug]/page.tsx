import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPosts } from '@/app/db/blog';
import Headline from '@/components/atoms/headline';
import JsonLd from '@/components/atoms/jsonld';
import Subtitle from '@/components/atoms/subtitle';
import Meta from '@/components/molecules/meta';
import { siteConfig } from '@/lib/constant';
import { person } from '@/lib/schema';
import ogImage from '@/utils/ogImage';

export function generateStaticParams() {
	return getPosts().map(post => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
	const params = await props.params;
	const post = getPosts().find(post => post.slug === params.slug);

	if (!post) {
		return;
	}

	const {
		title,
		publishDate: publishedTime,
		description,
		opengraph_image,
	} = post.metadata;
	const image = ogImage(post.slug, title, opengraph_image);

	return {
		title,
		description,
		alternates: {
			canonical: `${siteConfig.url}/writing/${post.slug}`,
		},
		openGraph: {
			title,
			description,
			type: 'article',
			publishedTime,
			url: `${siteConfig.url}/writing/${post.slug}`,
			images: [image],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [image],
		},
	};
}

export default async function PostPage(props: {
	params: Promise<{ slug: string }>;
}) {
	const params = await props.params;
	const post = getPosts().find(post => post.slug === params.slug);

	if (!post) {
		notFound();
	}

	const { default: Post } = await import(
		`@content/writing/${params.slug}.mdx`
	);

	const { title, description, publishDate, opengraph_image } = post.metadata;
	const url = `${siteConfig.url}/writing/${post.slug}`;
	const published = new Date(publishDate).toISOString();

	return (
		<>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'BlogPosting',
					headline: title,
					description,
					datePublished: published,
					dateModified: published,
					url,
					mainEntityOfPage: url,
					image: ogImage(post.slug, title, opengraph_image).url,
					inLanguage: 'en-GB',
					author: person,
				}}
			/>
			<header>
				<Headline>{title}</Headline>
				<Subtitle>{post.metadata.summary}</Subtitle>
				<Meta
					words={post.content}
					publishDate={post.metadata.publishDate}
				/>
			</header>
			<main>
				<article>
					<Post />
				</article>
			</main>
		</>
	);
}
