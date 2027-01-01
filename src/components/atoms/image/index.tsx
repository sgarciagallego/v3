import path from 'node:path';

import Image, { type ImageProps } from 'next/image';
import sharp from 'sharp';

interface ImgProps extends Omit<ImageProps, 'width' | 'height'> {
	src: string;
	alt: string;
}

const privatePrefix = '/portfolio/media/';
const column = '(min-width: 768px) 704px, (min-width: 576px) 512px, 100vw';

function resolveImagePath(src: string) {
	return src.startsWith(privatePrefix)
		? path.join(
				process.cwd(),
				'content',
				'portfolio',
				'media',
				src.slice(privatePrefix.length)
			)
		: path.join(process.cwd(), 'public', src);
}

async function getImageMetadata(src: string) {
	const imagePath = resolveImagePath(src);
	const sharpImage = sharp(imagePath);
	const { autoOrient } = await sharpImage.metadata();
	const placeholder = await sharpImage
		.autoOrient()
		.resize(10)
		.webp()
		.toBuffer();
	const blurDataURL = `data:image/webp;base64,${placeholder.toString('base64')}`;

	return { ...autoOrient, blurDataURL };
}

export default async function Img(props: ImgProps) {
	const { src, alt, ...rest } = props;

	const { width, height, blurDataURL } = await getImageMetadata(src);

	return (
		<Image
			sizes={column}
			{...rest}
			src={src}
			unoptimized={src.startsWith(privatePrefix)}
			quality={80}
			alt={alt || ''}
			placeholder="blur"
			blurDataURL={blurDataURL}
			width={width}
			height={height}
			className="h-auto w-full rounded-parent object-cover"
		/>
	);
}
