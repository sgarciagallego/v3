export default function isSelected(node: Node) {
	const selection = getSelection();

	return selection?.type === 'Range' && selection.containsNode(node, true);
}
