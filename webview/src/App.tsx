import { useState, useEffect, useCallback } from 'react';
import { TreeView } from './components/TreeView';
import { GraphView } from './components/GraphView';
import { SearchBar } from './components/SearchBar';
import { TreeNode, ViewMode, VSCodeMessage, GraphNode, GraphEdge } from './types';
import { parseJsonToTree, filterTree, toggleNodeExpansion, expandAll, collapseAll } from './utils/parseJson';
import { buildGraph } from './utils/buildGraph';
import './App.css';

// VS Code API
declare const acquireVsCodeApi: () => {
  postMessage: (message: any) => void;
  setState: (state: any) => void;
  getState: () => any;
};

const vscode = acquireVsCodeApi();

function App() {
  const [rawData, setRawData] = useState<any>(null);
  const [tree, setTree] = useState<TreeNode | null>(null);
  const [filteredTree, setFilteredTree] = useState<TreeNode | null>(null);
  const [graphNodes, setGraphNodes] = useState<GraphNode[]>([]);
  const [graphEdges, setGraphEdges] = useState<GraphEdge[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('tree');
  const [error, setError] = useState<string | null>(null);

  // Handle messages from the extension
  useEffect(() => {
    const handleMessage = (event: MessageEvent<VSCodeMessage>) => {
      const message = event.data;

      switch (message.command) {
        case 'updateJson':
          if (message.success) {
            setRawData(message.data);
            setError(null);
          } else {
            setError(message.error || 'Failed to parse JSON');
            setRawData(null);
          }
          break;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Parse JSON to tree structure
  useEffect(() => {
    if (rawData) {
      try {
        const parsedTree = parseJsonToTree(rawData);
        setTree(parsedTree);
      } catch (err) {
        setError('Failed to parse JSON structure');
        setTree(null);
      }
    } else {
      setTree(null);
    }
  }, [rawData]);

  // Build graph from JSON
  useEffect(() => {
    if (rawData) {
      try {
        const { nodes, edges } = buildGraph(rawData);
        setGraphNodes(nodes);
        setGraphEdges(edges);
      } catch (err) {
        console.error('Failed to build graph:', err);
        setGraphNodes([]);
        setGraphEdges([]);
      }
    } else {
      setGraphNodes([]);
      setGraphEdges([]);
    }
  }, [rawData]);

  // Filter tree based on search term
  useEffect(() => {
    if (tree) {
      if (searchTerm) {
        const filtered = filterTree(tree, searchTerm);
        setFilteredTree(filtered);
      } else {
        setFilteredTree(tree);
      }
    } else {
      setFilteredTree(null);
    }
  }, [tree, searchTerm]);

  const handleToggle = useCallback((path: string) => {
    setTree(prevTree => {
      if (prevTree) {
        return toggleNodeExpansion(prevTree, path);
      }
      return prevTree;
    });
  }, []);

  const handleCopyPath = useCallback((path: string, value?: any, type?: string) => {
    // Copy the actual value instead of the path
    let textToCopy = path;

    if (value !== undefined) {
      if (type === 'string') {
        textToCopy = `"${value}"`;
      } else if (type === 'object' || type === 'array') {
        textToCopy = JSON.stringify(value, null, 2);
      } else {
        textToCopy = String(value);
      }
    }

    vscode.postMessage({
      command: 'copyPath',
      path: textToCopy
    });
  }, []);

  const handleExpandAll = useCallback(() => {
    setTree(prevTree => {
      if (prevTree) {
        return expandAll(prevTree);
      }
      return prevTree;
    });
  }, []);

  const handleCollapseAll = useCallback(() => {
    setTree(prevTree => {
      if (prevTree) {
        return collapseAll(prevTree);
      }
      return prevTree;
    });
  }, []);

  return (
    <div className="app">
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onExpandAll={handleExpandAll}
        onCollapseAll={handleCollapseAll}
      />

      <div className="content">
        {error ? (
          <div className="error-message">
            <div className="error-icon">⚠️</div>
            <div className="error-text">{error}</div>
          </div>
        ) : !rawData ? (
          <div className="empty-state">
            <div className="empty-icon">📄</div>
            <div className="empty-text">Open a JSON file or select JSON text</div>
            <div className="empty-hint">
              Press <kbd>Ctrl+Shift+J</kbd> (or <kbd>Cmd+Shift+J</kbd> on Mac)
            </div>
          </div>
        ) : viewMode === 'tree' ? (
          <TreeView
            tree={filteredTree}
            onToggle={handleToggle}
            onCopyPath={handleCopyPath}
          />
        ) : (
          <GraphView
            nodes={graphNodes}
            edges={graphEdges}
            onCopyPath={handleCopyPath}
          />
        )}
      </div>
    </div>
  );
}

export default App;
