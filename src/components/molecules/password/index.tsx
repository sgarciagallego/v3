// biome-ignore-all lint/correctness/useUniqueElementIds: ids pair the field with its label and error messages.
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Password() {
	const input = useRef<HTMLInputElement>(null);
	const [ready, setReady] = useState(false);
	const [visible, setVisible] = useState(false);
	const [empty, setEmpty] = useState(false);
	const [status, setStatus] = useState('');
	const failed = useSearchParams().get('error') !== null;

	useEffect(() => {
		setReady(true);

		if (failed) input.current?.focus();

		const form = input.current?.form;

		if (!form) return;

		const submit = (event: SubmitEvent) => {
			if (!input.current?.value) {
				event.preventDefault();
				setEmpty(true);
				input.current?.focus();
				return;
			}

			input.current.type = 'password';
			setVisible(false);
		};

		form.addEventListener('submit', submit);

		return () => form.removeEventListener('submit', submit);
	}, [failed]);

	const toggle = () => {
		setVisible(!visible);
		setStatus(
			visible ? 'Your password is hidden' : 'Your password is visible'
		);
	};

	const errors = [failed && 'password-error', empty && 'password-empty']
		.filter(Boolean)
		.join(' ');

	return (
		<>
			{empty && (
				<p
					id="password-empty"
					role="alert"
					className="mb-x4! text-sh-keyword text-sm"
				>
					<span className="sr-only">Error: </span>
					Enter your password
				</p>
			)}
			<div className="relative mb-x4 w-[calc(var(--spacing-x8)*3)] max-w-full">
				<input
					ref={input}
					id="password"
					name="password"
					type={visible ? 'text' : 'password'}
					autoComplete="current-password"
					autoCapitalize="none"
					spellCheck={false}
					aria-invalid={errors ? true : undefined}
					aria-describedby={errors || undefined}
					onChange={() => setEmpty(false)}
					className="mb-0 w-full px-x7"
				/>
				<button
					type="button"
					hidden={!ready}
					aria-controls="password"
					aria-label={visible ? 'Hide password' : 'Show password'}
					onClick={toggle}
					className="absolute inset-y-x3 right-x3 w-auto rounded-child border-transparent bg-transparent px-x4 text-sm text-tone-100 hover:border-transparent hover:bg-background-hover focus-visible:border-tone-100 focus-visible:bg-tone-100 focus-visible:text-tone-0 active:bg-tone-100 active:text-tone-0"
				>
					{visible ? 'Hide' : 'Show'}
				</button>
				<p aria-live="polite" className="sr-only">
					{status}
				</p>
			</div>
		</>
	);
}
