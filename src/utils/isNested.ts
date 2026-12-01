export default function isNested(path: string) {
	return path.split('/').filter(Boolean).length > 1;
}
