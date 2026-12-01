import { siteConfig } from '@/lib/constant';

export default function ogImage(title: string, image?: string) {
	return image
		? `${siteConfig.url}${image}`
		: `${siteConfig.url}/api/og?title=${encodeURIComponent(title)}`;
}
