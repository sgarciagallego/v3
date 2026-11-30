import path from 'node:path';

import Image, { type ImageProps } from 'next/image';
import sharp from 'sharp';

interface ImgProps extends Omit<ImageProps, 'width' | 'height'> {
	src: string;
	alt: string;
}

const privatePrefix = '/portfolio/media/';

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
	const metadata = await sharpImage.metadata();
	const placeholder = await sharpImage.resize(10).toBuffer();
	const base64 = placeholder.toString('base64');
	const blurDataURL = `data:image/png;base64,${base64}`;

	return {
		width: metadata.width,
		height: metadata.height,
		blurDataURL,
	};
}

export default async function Img(props: ImgProps) {
	const { src, alt, ...rest } = props;

	const { width, height, blurDataURL } = await getImageMetadata(src);

	return (
		<Image
			{...rest}
			src={src}
			unoptimized={src.startsWith(privatePrefix)}
			quality={100}
			alt={alt || ''}
			placeholder="blur"
			blurDataURL={blurDataURL}
			width={width}
			height={height}
			className="h-auto w-full rounded-parent object-cover"
		/>
	);
}
