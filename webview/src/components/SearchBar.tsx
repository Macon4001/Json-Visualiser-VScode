import React from 'react';
import {
  TreePine,
  Network,
  Maximize2,
  Minimize2,
  X,
  Search
} from 'lucide-react';
import { ViewMode } from '../types';
import './SearchBar.css';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onExpandAll,
  onCollapseAll,
}) => {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={16} />
        <input
          type="text"
          className="search-input"
          placeholder="Search keys, values, paths..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="view-controls">
        <div className="view-toggle">
          <button
            className={`view-toggle-btn ${viewMode === 'tree' ? 'active' : ''}`}
            onClick={() => onViewModeChange('tree')}
            title="Tree view"
          >
            <TreePine size={16} />
            <span>Tree</span>
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'graph' ? 'active' : ''}`}
            onClick={() => onViewModeChange('graph')}
            title="Graph view"
          >
            <Network size={16} />
            <span>Graph</span>
          </button>
        </div>

        {viewMode === 'tree' && (
          <div className="tree-controls">
            <button
              className="control-btn"
              onClick={onExpandAll}
              title="Expand all"
            >
              <Maximize2 size={16} />
            </button>
            <button
              className="control-btn"
              onClick={onCollapseAll}
              title="Collapse all"
            >
              <Minimize2 size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
