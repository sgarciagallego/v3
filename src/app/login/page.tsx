// biome-ignore-all lint/correctness/useUniqueElementIds: only one error prompt renders, and its id pairs with the password field.
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import Prompt from '@/components/atoms/prompt';
import Password from '@/components/molecules/password';
import { authOptions } from '@/lib/auth';

export const metadata: Metadata = {
	title: 'Login',
	description:
		'Well well well. It looks like you’ve bumped into a protected page. Enter the password or else...',
	robots: { index: false, follow: false },
};

export default async function LoginPage() {
	const session = await getServerSession(authOptions);
	const cookieStore = await cookies();

	if (session) {
		redirect('/');
	}

	const csrfTokenCookie = `${
		process.env.NODE_ENV === 'production' ? '__Host-' : ''
	}next-auth.csrf-token`;
	const csrfToken = (await cookieStore)
		.get(csrfTokenCookie)
		?.value.split('|')[0];

	return (
		<main>
			<form
				method="POST"
				action="/api/auth/callback/credentials"
				className="height-fill"
			>
				<input
					name="csrfToken"
					type="hidden"
					defaultValue={csrfToken}
				/>
				<label htmlFor="password">
					<h1>
						<span aria-hidden="true">🔐</span>
						<span className="sr-only">Enter your password</span>
					</h1>
				</label>
				<Prompt id="password-error">
					{'Oh no, that’s not quite right!'}
				</Prompt>
				<Prompt id="password-error" error="Configuration">
					{'Something’s broken on my end. Try again later!'}
				</Prompt>
				<Password />
				<button type="submit">Log in</button>
			</form>
		</main>
	);
}
