import { GraphNode, GraphEdge } from '../types';
import { getValueType } from './parseJson';

export function buildGraph(data: any): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  let nodeIdCounter = 0;

  function traverse(
    value: any,
    key: string,
    path: string,
    parentId: string | null,
    depth: number
  ): string {
    const id = `node-${nodeIdCounter++}`;
    const type = getValueType(value);

    // Create node
    const node: GraphNode = {
      id,
      data: {
        label: key,
        type,
        path,
        value: value // Store the full value for copying
      },
      position: { x: 0, y: 0 }, // Will be calculated later
      type: 'default'
    };

    nodes.push(node);

    // Create edge from parent
    if (parentId !== null) {
      edges.push({
        id: `edge-${parentId}-${id}`,
        source: parentId,
        target: id,
        type: 'default',
        animated: false,
        style: { stroke: getEdgeColor(type), strokeWidth: 2 }
      });
    }

    // Process children
    if (type === 'object' && value !== null) {
      Object.keys(value).forEach((k) => {
        const childPath = path === '' ? k : `${path}.${k}`;
        traverse(value[k], k, childPath, id, depth + 1);
      });
    } else if (type === 'array') {
      value.forEach((item: any, idx: number) => {
        traverse(item, `[${idx}]`, `${path}[${idx}]`, id, depth + 1);
      });
    }

    return id;
  }

  // Build the graph
  traverse(data, 'root', '', null, 0);

  // Calculate positions using parent-aware layout
  calculateParentAwareLayout(nodes, edges);

  return { nodes, edges };
}

function getEdgeColor(targetType: string): string {
  switch (targetType) {
    case 'object': return '#8B5CF6';
    case 'array': return '#3B82F6';
    case 'string': return '#10B981';
    case 'number': return '#F59E0B';
    case 'boolean': return '#EC4899';
    case 'null': return '#6B7280';
    default: return '#9CA3AF';
  }
}

function calculateParentAwareLayout(nodes: GraphNode[], edges: GraphEdge[]): void {
  // Build adjacency info
  const children = new Map<string, string[]>();
  const parents = new Map<string, string>();
  const depths = new Map<string, number>();
  const nodeMap = new Map<string, GraphNode>();

  nodes.forEach(node => nodeMap.set(node.id, node));

  edges.forEach(edge => {
    if (!children.has(edge.source)) {
      children.set(edge.source, []);
    }
    children.get(edge.source)!.push(edge.target);
    parents.set(edge.target, edge.source);
  });

  // Find root
  const root = nodes.find(n => !parents.has(n.id));
  if (!root) return;

  // Calculate depths
  function calculateDepth(nodeId: string, depth: number): void {
    depths.set(nodeId, depth);
    const childNodes = children.get(nodeId) || [];
    childNodes.forEach(childId => calculateDepth(childId, depth + 1));
  }

  calculateDepth(root.id, 0);

  // Group children by type for each parent
  const childrenByParentAndType = new Map<string, Map<string, GraphNode[]>>();

  edges.forEach(edge => {
    const child = nodeMap.get(edge.target)!;
    const parentId = edge.source;

    if (!childrenByParentAndType.has(parentId)) {
      childrenByParentAndType.set(parentId, new Map());
    }

    const typeMap = childrenByParentAndType.get(parentId)!;
    const childType = child.data.type;

    if (!typeMap.has(childType)) {
      typeMap.set(childType, []);
    }

    typeMap.get(childType)!.push(child);
  });

  // Type order for consistent Y positioning
  const typeOrder = ['object', 'array', 'string', 'number', 'boolean', 'null'];
  const TYPE_GROUP_HEIGHT = 110; // Vertical spacing between type groups
  const HORIZONTAL_SPACING = 900; // Horizontal spacing between nodes (increased for wider nodes)
  const DEPTH_SPACING = 280; // Vertical spacing between depths
  const BASE_Y = 80; // Starting Y position

  // Position root
  root.position = { x: 0, y: BASE_Y };

  // Position all other nodes depth by depth
  const maxDepth = Math.max(...Array.from(depths.values()));

  for (let depth = 1; depth <= maxDepth; depth++) {
    const nodesAtDepth = nodes.filter(n => depths.get(n.id) === depth);

    // Group by parent
    const nodesByParent = new Map<string, GraphNode[]>();
    nodesAtDepth.forEach(node => {
      const parentId = parents.get(node.id);
      if (parentId) {
        if (!nodesByParent.has(parentId)) {
          nodesByParent.set(parentId, []);
        }
        nodesByParent.get(parentId)!.push(node);
      }
    });

    // Process each parent's children
    nodesByParent.forEach((childNodes, parentId) => {
      const parent = nodeMap.get(parentId)!;
      const parentX = parent.position.x;

      // Group children by type
      const childrenByType = new Map<string, GraphNode[]>();
      childNodes.forEach(child => {
        const type = child.data.type;
        if (!childrenByType.has(type)) {
          childrenByType.set(type, []);
        }
        childrenByType.get(type)!.push(child);
      });

      // Calculate total width needed for all children
      const totalChildren = childNodes.length;
      const totalWidth = totalChildren * HORIZONTAL_SPACING;
      const startX = parentX - totalWidth / 2;

      // Position children by type, centered around parent
      let currentIndex = 0;

      typeOrder.forEach((type, typeIndex) => {
        const nodesOfType = childrenByType.get(type) || [];

        nodesOfType.forEach((node, nodeIndexInType) => {
          const x = startX + (currentIndex * HORIZONTAL_SPACING);
          // Add significant vertical offset within type group to prevent overlapping
          // Nodes of same type stack vertically with 80px spacing
          const y = BASE_Y + (depth * DEPTH_SPACING) + (typeIndex * TYPE_GROUP_HEIGHT) + (nodeIndexInType * 80);

          node.position = { x, y };
          currentIndex++;
        });
      });
    });
  }
}
