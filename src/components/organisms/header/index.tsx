'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import Name from '@/components/atoms/name';
import SkipLink from '@/components/atoms/skiplink';
import Slogan from '@/components/atoms/slogan';
import Breadcrumb from '@/components/molecules/breadcrumb';
import Navigation from '@/components/molecules/navigation';
import { finish, remember, skip } from '@/lib/entrance';
import isNested from '@/utils/isNested';

export default function Header() {
	const path = usePathname();
	const seen = useRef(false);
	const header = useRef<HTMLElement>(null);

	useEffect(() => {
		if (path === '/') {
			seen.current = true;
			remember();
			return header.current ? finish(header.current) : undefined;
		}
		if (seen.current) {
			skip();
		}
	}, [path]);

	return path === '/' ? (
		<>
			<SkipLink />
			<header
				ref={header}
				className="@container mb-x6 [&>nav]:mt-x6 [&>nav]:mb-0"
			>
				<Name />
				<Slogan />
				<Navigation />
			</header>
		</>
	) : (
		<>
			<SkipLink />
			{isNested(path) ? <Breadcrumb path={path} /> : <Navigation />}
		</>
	);
}
