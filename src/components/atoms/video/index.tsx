import path from 'node:path';

import sharp from 'sharp';

export default async function Video({
	src,
	alt,
}: {
	src: string;
	alt: string;
}) {
	const poster = `${src}.webp`;
	const { width, height } = await sharp(
		path.join(process.cwd(), 'public', poster)
	).metadata();

	return (
		<video
			aria-label={alt}
			className="mb-x6 h-auto w-full rounded-parent"
			controls
			height={height}
			muted
			playsInline
			poster={poster}
			preload="none"
			width={width}
		>
			<source src={`${src}.mp4`} type="video/mp4" />
			<source src={`${src}.webm`} type="video/webm" />
			<a href={`${src}.mp4`}>{alt}</a>
		</video>
	);
}
