import React, { useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  Node,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  useReactFlow,
  ReactFlowProvider,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { GraphNode, GraphEdge } from '../types';
import { CustomNode } from './CustomNode';
import { RotateCcw, Maximize2 } from 'lucide-react';
import './GraphView.css';

interface GraphViewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  onCopyPath: (path: string, value?: any, type?: string) => void;
}

const nodeTypes = {
  default: CustomNode,
};

const GraphViewContent: React.FC<GraphViewProps> = ({ nodes: initialNodes, edges: initialEdges, onCopyPath }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const { fitView } = useReactFlow();

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Build parent map for path tracing
  const parentMap = React.useMemo(() => {
    const map = new Map<string, string>();
    initialEdges.forEach(edge => {
      map.set(edge.target, edge.source);
    });
    return map;
  }, [initialEdges]);

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      // Copy the value
      if (node.data?.path !== undefined) {
        onCopyPath(node.data.path, node.data.value, node.data.type);
      }

      // Highlight path to root
      const pathToRoot: string[] = [node.id];
      let currentId = node.id;

      // Trace back to root
      while (parentMap.has(currentId)) {
        const parentId = parentMap.get(currentId)!;
        pathToRoot.push(parentId);
        currentId = parentId;
      }

      // Highlight nodes in path
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: {
            ...n.data,
            highlighted: pathToRoot.includes(n.id),
          },
        }))
      );

      // Highlight edges in path with gold color
      setEdges((eds) =>
        eds.map((e) => {
          const isInPath = pathToRoot.includes(e.target) && pathToRoot.includes(e.source);
          return {
            ...e,
            animated: isInPath,
            style: {
              ...e.style,
              stroke: isInPath ? '#FCD34D' : e.style?.stroke,
              strokeWidth: isInPath ? 5 : 2,
            },
          };
        })
      );
    },
    [onCopyPath, parentMap, setNodes, setEdges]
  );

  const clearHighlights = useCallback(() => {
    // Clear all highlights
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: {
          ...n.data,
          highlighted: false,
        },
      }))
    );

    // Restore edges to original state
    setEdges(initialEdges);
  }, [setNodes, setEdges, initialEdges]);

  const onPaneClick = useCallback(() => {
    // Clear highlights when clicking background
    clearHighlights();
  }, [clearHighlights]);

  const handleResetPositions = useCallback(() => {
    // Reset nodes to their original positions
    setNodes(initialNodes);
    clearHighlights();
  }, [initialNodes, setNodes, clearHighlights]);

  const handleFitView = useCallback(() => {
    // Fit view to show all nodes
    fitView({ duration: 300, padding: 0.2 });
  }, [fitView]);

  // Update nodes and edges when props change
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  if (initialNodes.length === 0) {
    return (
      <div className="graph-view-empty">
        No data to display
      </div>
    );
  }

  return (
    <div className="graph-view">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: false,
        }}
      >
        <Controls />
        <Panel position="top-right" className="graph-reset-panel">
          <button
            className="graph-reset-btn"
            onClick={handleResetPositions}
            title="Reset node positions to original layout"
          >
            <RotateCcw size={16} />
            <span>Reset Positions</span>
          </button>
          <button
            className="graph-reset-btn"
            onClick={handleFitView}
            title="Fit all nodes in view"
          >
            <Maximize2 size={16} />
            <span>Fit View</span>
          </button>
        </Panel>
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
        />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export const GraphView: React.FC<GraphViewProps> = (props) => {
  return (
    <ReactFlowProvider>
      <GraphViewContent {...props} />
    </ReactFlowProvider>
  );
};
