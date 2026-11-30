import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const token = process.env.PORTFOLIO_TOKEN;
const repo = process.env.PORTFOLIO_REPO ?? 'sgarciagallego/portfolio-content';
const target = path.join(process.cwd(), 'content', 'portfolio');

if (!token) {
	process.stdout.write(
		'[portfolio] PORTFOLIO_TOKEN not set, using local case studies.\n'
	);
	process.exit(0);
}

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-'));

try {
	execFileSync(
		'git',
		[
			'clone',
			'--depth',
			'1',
			`https://x-access-token:${token}@github.com/${repo}.git`,
			temp,
		],
		{ stdio: 'ignore' }
	);
} catch {
	fs.rmSync(temp, { recursive: true, force: true });
	process.stderr.write(
		`[portfolio] Could not clone ${repo}. Check PORTFOLIO_TOKEN.\n`
	);
	process.exit(1);
}

const files = fs
	.readdirSync(temp)
	.filter(file => path.extname(file) === '.mdx' && !file.startsWith('_'));

fs.mkdirSync(target, { recursive: true });

for (const file of files) {
	fs.copyFileSync(path.join(temp, file), path.join(target, file));
}

if (fs.existsSync(path.join(temp, 'media'))) {
	fs.cpSync(path.join(temp, 'media'), path.join(target, 'media'), {
		recursive: true,
	});
}

fs.rmSync(temp, { recursive: true, force: true });
process.stdout.write(
	`[portfolio] Fetched ${files.length} case studies from ${repo}.\n`
);
