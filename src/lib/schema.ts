import { siteConfig, work } from '@/lib/constant';
import { social } from '@/lib/social';

export const person = {
	'@type': 'Person',
	'@id': `${siteConfig.url}/#person`,
	name: siteConfig.title,
	url: siteConfig.url,
	image: `${siteConfig.url}/avatar.jpeg`,
	jobTitle: work.currentRole,
	worksFor: {
		'@type': 'Organization',
		name: work.currentCompany,
		url: work.currentCompanyHref,
	},
	address: {
		'@type': 'PostalAddress',
		addressRegion: 'Cambridgeshire',
		addressCountry: 'GB',
	},
	sameAs: social
		.filter(network => network.href.startsWith('http'))
		.map(network => network.href),
};
