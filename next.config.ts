import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';
const isPreview = process.env.VERCEL_ENV === 'preview';

const vercelLive = isPreview ? ' https://vercel.live' : '';
const vercelScripts = isDev ? ' https://va.vercel-scripts.com' : '';

const contentSecurityPolicy = [
	"default-src 'self'",
	`script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${vercelScripts}${vercelLive}`,
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' blob: data:",
	"font-src 'self'",
	`connect-src 'self'${vercelLive}`,
	`frame-src 'self'${vercelLive}`,
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'",
	'upgrade-insecure-requests',
].join('; ');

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
					value: contentSecurityPolicy,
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
