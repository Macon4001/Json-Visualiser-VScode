import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import {
  Braces,
  ListOrdered,
  Quote,
  Hash,
  ToggleRight,
  CircleSlash
} from 'lucide-react';
import { JsonValueType } from '../types';
import './CustomNode.css';

interface CustomNodeData {
  label: string;
  type: JsonValueType;
  path: string;
  value?: any;
  highlighted?: boolean;
}

export const CustomNode: React.FC<NodeProps<CustomNodeData>> = ({ data }) => {
  const renderValue = () => {
    if (data.type === 'object' || data.type === 'array') {
      return null; // Don't show value for objects/arrays
    }

    const valueString = data.type === 'string'
      ? `"${String(data.value)}"`
      : String(data.value);

    return (
      <div className={`node-value value-${data.type}`}>
        {valueString}
      </div>
    );
  };

  const getTypeIcon = () => {
    const iconProps = { size: 16, strokeWidth: 2.5 };

    switch (data.type) {
      case 'object':
        return <Braces {...iconProps} />;
      case 'array':
        return <ListOrdered {...iconProps} />;
      case 'string':
        return <Quote {...iconProps} />;
      case 'number':
        return <Hash {...iconProps} />;
      case 'boolean':
        return <ToggleRight {...iconProps} />;
      case 'null':
        return <CircleSlash {...iconProps} />;
      default:
        return <CircleSlash {...iconProps} />;
    }
  };

  return (
    <div className={`custom-node custom-node-${data.type} ${data.highlighted ? 'node-highlighted' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />

      <div className="node-content">
        <div className="node-header">
          <div className={`node-icon node-icon-${data.type}`}>
            {getTypeIcon()}
          </div>
          <div className="node-label-section">
            <span className="node-label">{data.label}</span>
            {renderValue()}
          </div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="node-handle" />
    </div>
  );
};
