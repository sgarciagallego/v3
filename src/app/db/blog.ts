import fs from 'node:fs';
import path from 'node:path';

type Metadata = {
	title: string;
	summary: string;
	description: string;
	publishDate: string;
	opengraph_image?: string;
};

type CaseStudyMetadata = Metadata & {
	started: string;
};

function parseFrontmatter<T extends Metadata>(fileContent: string) {
	const frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
	const match = frontmatterRegex.exec(fileContent);

	if (!match) {
		throw new Error('Expected YAML frontmatter at the top of the file.');
	}

	const frontmatterBlock = match[1];
	const content = fileContent.replace(frontmatterRegex, '').trim();
	const frontmatterLines = frontmatterBlock.trim().split('\n');
	const metadata: Record<string, string> = {};

	frontmatterLines.forEach(line => {
		const [key, ...valueArr] = line.split(': ');
		let value = valueArr.join(': ').trim();
		value = value.replace(/^['"](.*)['"]$/, '$1');
		metadata[key.trim()] = value;
	});

	return { metadata: metadata as T, content };
}

function getMDXFiles(dir: string) {
	if (!fs.existsSync(dir)) {
		return [];
	}

	return fs
		.readdirSync(dir)
		.filter(file => path.extname(file) === '.mdx' && !file.startsWith('_'));
}

function readMDXFile<T extends Metadata>(filePath: string) {
	const rawContent = fs.readFileSync(filePath, 'utf-8');
	return parseFrontmatter<T>(rawContent);
}

function getMDXData<T extends Metadata>(dir: string) {
	const mdxFiles = getMDXFiles(dir);
	return mdxFiles.map(file => {
		const { metadata, content } = readMDXFile<T>(path.join(dir, file));
		const slug = path.basename(file, path.extname(file));
		return {
			metadata,
			slug,
			content,
		};
	});
}

export function getPosts() {
	return getMDXData<Metadata>(path.join(process.cwd(), 'content', 'writing'));
}

export function getCaseStudies() {
	return getMDXData<CaseStudyMetadata>(
		path.join(process.cwd(), 'content', 'portfolio')
	);
}
