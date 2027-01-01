import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';
import sharp from 'sharp';

import { getPosts } from '@/app/db/blog';
import { ogSize } from '@/utils/ogImage';

export function generateStaticParams() {
	return getPosts().map(post => ({ slug: post.slug }));
}

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function GET(
	_request: Request,
	props: { params: Promise<{ slug: string }> }
) {
	const { slug } = await props.params;
	const post = getPosts().find(post => post.slug === slug);

	if (!post) {
		return new Response('Not found', { status: 404 });
	}

	const [font, background] = await Promise.all([
		readFile(path.join(process.cwd(), 'src/fonts/static/og.ttf')),
		readFile(path.join(process.cwd(), 'public/opengraph-bg.jpg'), 'base64'),
	]);

	const card = new ImageResponse(
		<div
			style={{
				height: '100%',
				width: '100%',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'flex-start',
				justifyContent: 'center',
				backgroundImage: `url(data:image/jpeg;base64,${background})`,
			}}
		>
			<div
				style={{
					marginLeft: 64,
					marginRight: 64,
					paddingBottom: 128,
					display: 'flex',
					fontSize: 67.77805236,
					fontFamily: 'Bricolage_Grotesque',
					color: 'rgb(250 250 250)',
					lineHeight: 1.15,
					letterSpacing: '-0.0375em',
				}}
			>
				{post.metadata.title}
			</div>
		</div>,
		{
			...ogSize,
			fonts: [
				{ name: 'Bricolage_Grotesque', data: font, style: 'normal' },
			],
		}
	);

	const jpeg = await sharp(await card.arrayBuffer())
		.jpeg({ quality: 80, mozjpeg: true, chromaSubsampling: '4:4:4' })
		.toBuffer();

	return new Response(new Uint8Array(jpeg), {
		headers: { 'Content-Type': 'image/jpeg' },
	});
}
