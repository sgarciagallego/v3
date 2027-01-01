import { getCaseStudies, getPosts } from '@/app/db/blog';
import Hyperlink from '@/components/atoms/link';
import List from '@/components/atoms/list';
import cn from '@/utils/cn';
import counter from '@/utils/counter';
import formatDate from '@/utils/formatDate';

const properties = [
	'[&_ol]:ps-0',
	'[&_ol]:list-none',
	'[&_ol_a]:no-underline',
	'[&_h2]:mb-0',
	'trimmed:[&_h2]:py-[calc((1lh-1cap)/2)]',
	'trimmed:[&_h2]:-mt-[calc((1lh-1cap)/2)]',
	'trimmed:[&_h2]:mb-[calc(var(--spacing-x5)-(1lh-1cap)/2)]',
	'[&_h2]:w-fit',
	'[&_h2]:font-sans',
	'[&_h2]:text-base',
	'[&_h2]:leading-[1.75]',
	'[&_h2]:font-normal',
	'[&_h2]:tracking-normal',
	'[&_ol_p]:text-text',
	'[&_ol_p]:text-sm',
	'[&_ol_p]:font-mono',
].join(' ');

const deck = [
	'[&_ol]:grid',
	'[&_ol]:gap-x5',
	'lg:[&_ol]:grid-cols-2',
	'[&_ol:not(:last-child)]:mb-x5',
	'[&_li]:mb-0!',
	'[&_ol_a]:block',
	'[&_ol_a]:hairline',
	'[&_ol_a]:border-border',
	'[&_ol_a]:rounded-parent',
	'[&_ol_a]:bg-layer',
	'[&_ol_a]:px-[calc(var(--spacing-layer)*2)]',
	'[&_ol_a]:py-layer',
	'trimmed:[&_ol_a]:py-[calc(var(--spacing-layer)*3)]',
	'[&_ol_a:focus-visible]:border-tone-100',
	'[&_ol_a:focus-visible]:bg-layer-hover',
	'[&_ol_a:active]:border-tone-100',
	'[&_ol_a:active]:bg-layer-hover',
	'[&_ol_a:active>h2]:bg-layer-hover',
].join(' ');

const index = [
	'[&_li:not(:last-child)]:mb-x5!',
	'trimmed:[&_li:not(:last-child)]:mb-x6!',
	'[&_ol_a:hover:not(:active)>h2]:bg-background-hover',
	'[&_ol_a:focus-visible]:outline-hidden',
	'[&_ol_a:focus-visible>h2]:bg-tone-100',
	'[&_ol_a:focus-visible>h2]:text-tone-0',
	'[&_ol_a:focus-visible>h2]:no-underline',
	'[&_ol_a:active>h2]:bg-tone-100',
	'[&_ol_a:active>h2]:text-tone-0',
	'[&_ol_a:active>h2]:no-underline',
].join(' ');

function getItems(collection: 'writing' | 'portfolio') {
	if (collection === 'portfolio') {
		return getCaseStudies().map(({ slug, metadata, content }) => ({
			slug,
			title: metadata.title,
			date: metadata.started,
			detail: (
				<>
					<span>{counter(content)}</span>
					{' · '}
					<time dateTime={metadata.started}>
						{new Date(metadata.started).getFullYear()}
					</time>
				</>
			),
		}));
	}

	return getPosts().map(({ slug, metadata, content }) => ({
		slug,
		title: metadata.title,
		date: metadata.publishDate,
		detail: (
			<>
				<span>{counter(content)}</span>
				{' · '}
				<time dateTime={metadata.publishDate}>
					{formatDate(metadata.publishDate)}
				</time>
			</>
		),
	}));
}

export default function Posts({
	trim,
	collection = 'writing',
}: {
	trim?: boolean;
	collection?: 'writing' | 'portfolio';
}) {
	const posts = getItems(collection);
	const Element = trim ? 'div' : 'main';

	return (
		<Element className={cn(properties, trim ? deck : index)}>
			<List type="ol" axis="vertical">
				{posts
					.sort(
						(a, b) =>
							new Date(b.date).getTime() -
							new Date(a.date).getTime()
					)
					.slice(0, trim ? 4 : undefined)
					.map(post => (
						<li key={post.slug}>
							<Hyperlink href={`/${collection}/${post.slug}`}>
								<h2>{post.title}</h2>
								<p>{post.detail}</p>
							</Hyperlink>
						</li>
					))}
			</List>
			{trim && posts.length >= 4 && (
				<Hyperlink href={`/${collection}`}>View all</Hyperlink>
			)}
		</Element>
	);
}
