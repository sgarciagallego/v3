'use client';

import { useSession } from 'next-auth/react';

import Hyperlink from '@/components/atoms/link';
import List from '@/components/atoms/list';
import cn from '@/utils/cn';

export default function Navigation({ className }: { className?: string }) {
	const { status } = useSession();

	return (
		<nav className={cn('mb-x7 flex h-x6 items-center', className)}>
			<List type="ul" axis="horizontal">
				<li>
					<Hyperlink href="/">home</Hyperlink>
				</li>
				<li>
					<Hyperlink href="/work">work</Hyperlink>
				</li>
				<li>
					<Hyperlink href="/writing">writing</Hyperlink>
				</li>
				{status === 'authenticated' && (
					<li>
						<Hyperlink href="/portfolio">portfolio</Hyperlink>
					</li>
				)}
			</List>
		</nav>
	);
}
