import React from 'react';
import { TreeNode } from '../types';
import { Copy } from 'lucide-react';
import './TreeView.css';

interface TreeViewProps {
  tree: TreeNode | null;
  onToggle: (path: string) => void;
  onCopyPath: (path: string, value?: any, type?: string) => void;
}

export const TreeView: React.FC<TreeViewProps> = ({ tree, onToggle, onCopyPath }) => {
  if (!tree) {
    return <div className="tree-view-empty">No data to display</div>;
  }

  return (
    <div className="tree-view">
      <TreeNodeComponent node={tree} onToggle={onToggle} onCopyPath={onCopyPath} level={0} />
    </div>
  );
};

interface TreeNodeComponentProps {
  node: TreeNode;
  onToggle: (path: string) => void;
  onCopyPath: (path: string, value?: any, type?: string) => void;
  level: number;
}

const TreeNodeComponent: React.FC<TreeNodeComponentProps> = ({ node, onToggle, onCopyPath, level }) => {
  const hasChildren = node.children && node.children.length > 0;
  const isExpandable = node.type === 'object' || node.type === 'array';

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExpandable) {
      onToggle(node.path);
    }
  };

  const handleCopyPath = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCopyPath(node.path, node.value, node.type);
  };

  const renderValue = () => {
    if (node.type === 'object') {
      return <span className="value-preview">{`{ ${Object.keys(node.value || {}).length} keys }`}</span>;
    }
    if (node.type === 'array') {
      return <span className="value-preview">{`[ ${node.value?.length || 0} items ]`}</span>;
    }
    if (node.type === 'string') {
      return <span className="value-string">"{String(node.value)}"</span>;
    }
    if (node.type === 'number') {
      return <span className="value-number">{String(node.value)}</span>;
    }
    if (node.type === 'boolean') {
      return <span className="value-boolean">{String(node.value)}</span>;
    }
    if (node.type === 'null') {
      return <span className="value-null">null</span>;
    }
    return null;
  };

  return (
    <div className="tree-node" style={{ paddingLeft: `${level * 20}px` }}>
      <div className="tree-node-content" onClick={handleCopyPath} title="Click to copy value">
        {isExpandable && (
          <span className="tree-node-toggle" onClick={handleToggle}>
            {node.expanded ? '▼' : '▶'}
          </span>
        )}
        {!isExpandable && <span className="tree-node-toggle-spacer"></span>}

        <span className="tree-node-key">{node.key}:</span>
        <span className={`tree-node-value tree-node-value-${node.type}`}>
          {renderValue()}
        </span>

        <button
          className="tree-node-copy-btn"
          onClick={handleCopyPath}
          title="Copy value"
        >
          <Copy size={14} />
        </button>
      </div>

      {isExpandable && node.expanded && hasChildren && (
        <div className="tree-node-children">
          {node.children!.map((child) => (
            <TreeNodeComponent
              key={child.path}
              node={child}
              onToggle={onToggle}
              onCopyPath={onCopyPath}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};
