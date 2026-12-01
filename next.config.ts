import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
	outputFileTracingIncludes: {
		'/api/og': ['./src/fonts/static/og.ttf'],
	},
	images: {
		qualities: [100],
	},
	headers: async () => [
		{
			source: '/:path*',
			headers: [
				{ key: 'X-Content-Type-Options', value: 'nosniff' },
				{
					key: 'Referrer-Policy',
					value: 'strict-origin-when-cross-origin',
				},
				{
					key: 'Permissions-Policy',
					value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
				},
				{
					key: 'Content-Security-Policy',
					value: "frame-ancestors 'none'",
				},
			],
		},
	],
};

const withMDX = createMDX({
	options: {
		remarkPlugins: ['remark-frontmatter'],
	},
});

export default withMDX(nextConfig);
