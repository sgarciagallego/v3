'use client';

import { useSearchParams } from 'next/navigation';

export default function Prompt({
	error = 'CredentialsSignin',
	children,
}: {
	error?: string;
	children: React.ReactNode;
}) {
	const searchParams = useSearchParams();

	if (searchParams.get('error') !== error) {
		return null;
	}

	return (
		<p role="alert" className="mb-x4! text-sh-keyword text-sm">
			{children}
		</p>
	);
}
