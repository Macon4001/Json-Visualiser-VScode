export type JsonValueType = 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';

export interface TreeNode {
  key: string;
  value: any;
  type: JsonValueType;
  path: string;
  children?: TreeNode[];
  expanded: boolean;
}

export interface GraphNode {
  id: string;
  data: {
    label: string;
    type: JsonValueType;
    path: string;
    value?: any;
  };
  position: { x: number; y: number };
  type?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  animated?: boolean;
  style?: {
    stroke?: string;
    strokeWidth?: number;
  };
}

export type ViewMode = 'tree' | 'graph';

export interface VSCodeMessage {
  command: string;
  data?: any;
  error?: string;
  success?: boolean;
}
