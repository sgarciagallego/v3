import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getCaseStudies } from '@/app/db/blog';
import Headline from '@/components/atoms/headline';
import Subtitle from '@/components/atoms/subtitle';
import Meta from '@/components/molecules/meta';

export function generateStaticParams() {
	return getCaseStudies().map(study => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
	const params = await props.params;
	const study = getCaseStudies().find(study => study.slug === params.slug);

	if (!study) {
		return;
	}

	const { title, description } = study.metadata;

	return {
		title,
		description,
		robots: { index: false, follow: false },
	};
}

export default async function CaseStudyPage(props: {
	params: Promise<{ slug: string }>;
}) {
	const params = await props.params;
	const study = getCaseStudies().find(study => study.slug === params.slug);

	if (!study) {
		notFound();
	}

	const { title, summary, publishDate } = study.metadata;
	const { default: CaseStudy } = await import(
		`@content/portfolio/${params.slug}.mdx`
	);

	return (
		<>
			<header>
				<Headline>{title}</Headline>
				<Subtitle>{summary}</Subtitle>
				<Meta words={study.content} publishDate={publishDate} />
			</header>
			<main>
				<article>
					<CaseStudy />
				</article>
			</main>
		</>
	);
}
