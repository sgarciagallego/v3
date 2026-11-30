import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content', 'portfolio', 'media');

const types: Record<string, string> = {
	'.webp': 'image/webp',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.avif': 'image/avif',
};

function listFiles(dir: string): string[] {
	if (!fs.existsSync(dir)) {
		return [];
	}

	return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
		const full = path.join(dir, entry.name);
		return entry.isDirectory() ? listFiles(full) : [full];
	});
}

export function generateStaticParams() {
	return listFiles(root)
		.filter(file => types[path.extname(file)])
		.map(file => ({ path: path.relative(root, file).split(path.sep) }));
}

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function GET(
	_request: Request,
	props: { params: Promise<{ path: string[] }> }
) {
	const params = await props.params;
	const file = path.join(root, ...params.path);
	const type = types[path.extname(file)];

	if (!file.startsWith(root) || !type || !fs.existsSync(file)) {
		return new Response('Not found', { status: 404 });
	}

	return new Response(fs.readFileSync(file), {
		headers: {
			'Content-Type': type,
			'Cache-Control': 'private, max-age=86400',
		},
	});
}
