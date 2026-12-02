'use client';

import { useSearchParams } from 'next/navigation';

export default function Prompt({
	id,
	error = 'CredentialsSignin',
	children,
}: {
	id?: string;
	error?: string;
	children: React.ReactNode;
}) {
	const searchParams = useSearchParams();

	if (searchParams.get('error') !== error) {
		return null;
	}

	return (
		<p id={id} role="alert" className="mb-x4! text-sh-keyword text-sm">
			<span className="sr-only">Error: </span>
			{children}
		</p>
	);
}
