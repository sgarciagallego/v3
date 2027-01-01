import { siteConfig } from '@/lib/constant';

export const ogSize = { width: 1200, height: 630 };

export default function ogImage(slug: string, title: string, image?: string) {
	return image
		? { url: `${siteConfig.url}${image}`, alt: title }
		: {
				url: `${siteConfig.url}/writing/${slug}/opengraph.jpg`,
				alt: `${title}, by ${siteConfig.title}`,
				type: 'image/jpeg',
				...ogSize,
			};
}
