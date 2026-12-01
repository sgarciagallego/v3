import Link from 'next/link';

import Mark from '@/components/atoms/mark';
import cn from '@/utils/cn';

const states =
	'outline-none hover:bg-background-hover focus-visible:bg-tone-100 focus-visible:text-tone-0 active:bg-tone-100 active:text-tone-0';

export default function Breadcrumb({ path }: { path: string }) {
	const segment = path.split('/')[1];
	const label = segment.charAt(0).toUpperCase() + segment.slice(1);

	return (
		<header className="mb-x7 flex h-x6 items-center gap-x4 font-heading text-tone-100">
			<Link
				href="/"
				aria-label="Home"
				className={cn('p-x3 text-h2', states)}
			>
				<Mark className="block size-[1cap]" />
			</Link>
			<p className="mb-0 flex items-center gap-x4 text-h3 before:font-light before:text-tone-50 before:content-['/']">
				<Link
					href={`/${segment}`}
					className={cn(
						'font-extrabold tracking-[-0.0375em]',
						states
					)}
				>
					{label}
				</Link>
			</p>
		</header>
	);
}
