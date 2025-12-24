import { TreeNode, JsonValueType } from '../types';

export function getValueType(value: any): JsonValueType {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value as JsonValueType;
}

export function parseJsonToTree(data: any, key: string = 'root', path: string = ''): TreeNode {
  const type = getValueType(data);

  const node: TreeNode = {
    key,
    value: data,
    type,
    path,
    expanded: path === '' || path.split('.').length <= 1 // Auto-expand root and first level
  };

  if (type === 'object' && data !== null) {
    node.children = Object.keys(data).map((k) =>
      parseJsonToTree(data[k], k, path === '' ? k : `${path}.${k}`)
    );
  } else if (type === 'array') {
    node.children = data.map((item: any, index: number) =>
      parseJsonToTree(item, `[${index}]`, `${path}[${index}]`)
    );
  }

  return node;
}

export function filterTree(node: TreeNode, searchTerm: string): TreeNode | null {
  if (!searchTerm) return node;

  const lowerSearch = searchTerm.toLowerCase();

  // Check if current node matches
  const nodeMatches =
    node.key.toLowerCase().includes(lowerSearch) ||
    node.path.toLowerCase().includes(lowerSearch) ||
    (typeof node.value === 'string' && node.value.toLowerCase().includes(lowerSearch)) ||
    String(node.value).toLowerCase().includes(lowerSearch);

  // Check children recursively
  const filteredChildren = node.children
    ?.map(child => filterTree(child, searchTerm))
    .filter(child => child !== null) as TreeNode[] | undefined;

  // If node matches or has matching children, include it
  if (nodeMatches || (filteredChildren && filteredChildren.length > 0)) {
    return {
      ...node,
      children: filteredChildren,
      expanded: true // Auto-expand when filtering
    };
  }

  return null;
}

export function toggleNodeExpansion(node: TreeNode, path: string): TreeNode {
  if (node.path === path) {
    return { ...node, expanded: !node.expanded };
  }

  if (node.children) {
    return {
      ...node,
      children: node.children.map(child => toggleNodeExpansion(child, path))
    };
  }

  return node;
}

export function expandAll(node: TreeNode): TreeNode {
  return {
    ...node,
    expanded: true,
    children: node.children?.map(child => expandAll(child))
  };
}

export function collapseAll(node: TreeNode): TreeNode {
  return {
    ...node,
    expanded: node.path === '', // Keep root expanded
    children: node.children?.map(child => collapseAll(child))
  };
}
