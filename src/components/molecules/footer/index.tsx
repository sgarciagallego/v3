'use client';

import { usePathname } from 'next/navigation';

import Hyperlink from '@/components/atoms/link';
import List from '@/components/atoms/list';
import Navigation from '@/components/molecules/navigation';
import { social } from '@/lib/social';
import isNested from '@/utils/isNested';

export default function Footer() {
	const path = usePathname();

	return (
		<footer className="mt-x7 flex flex-wrap items-center justify-between gap-x-x5 gap-y-x3 max-sm:min-h-x7 sm:min-h-x6">
			{isNested(path) && <Navigation className="mb-0 h-auto" />}
			<List type="ul" axis="horizontal">
				{social.map(obj => (
					<li key={obj.name.toLowerCase()}>
						<Hyperlink href={obj.href}>{obj.name}</Hyperlink>
					</li>
				))}
			</List>
		</footer>
	);
}
