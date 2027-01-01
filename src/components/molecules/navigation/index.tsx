'use client';

import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';

import Hyperlink from '@/components/atoms/link';
import List from '@/components/atoms/list';
import cn from '@/utils/cn';

export default function Navigation({ className }: { className?: string }) {
	const { status } = useSession();
	const path = usePathname();
	const link = (href: string) => ({
		href,
		'aria-current': href === path ? ('page' as const) : undefined,
	});

	return (
		<nav className={cn('mb-x7 flex h-x6 items-center', className)}>
			<List type="ul" axis="horizontal">
				<li>
					<Hyperlink {...link('/')}>home</Hyperlink>
				</li>
				<li>
					<Hyperlink {...link('/work')}>work</Hyperlink>
				</li>
				<li>
					<Hyperlink {...link('/writing')}>writing</Hyperlink>
				</li>
				{status === 'authenticated' && (
					<li>
						<Hyperlink {...link('/portfolio')}>portfolio</Hyperlink>
					</li>
				)}
			</List>
		</nav>
	);
}
