import { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Database,
  Table as TableIcon,
  Eye,
  Layers,
  Folder,
  File,
  FileCode,
  FileJson,
  GitBranch,
  Network,
  Activity,
  HardDrive,
  Cloud,
  Zap,
  Server,
  Box,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { HierarchyNode } from '../../utils/databaseHierarchy';

interface TreeViewProps {
  node: HierarchyNode;
  level?: number;
  onTableClick?: (tableName: string, nodeType: string) => void;
}

export function TreeView({ node, level = 0, onTableClick }: TreeViewProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2); // Auto-expand first 2 levels

  const hasChildren = node.children && node.children.length > 0;
  const isClickable = ['table', 'view', 'collection', 'index', 'measurement', 'node', 'relationship'].includes(node.type);

  const getIcon = (type: string) => {
    switch (type) {
      case 'server':
        return <Server className="w-4 h-4 text-[#C21807]" />;
      case 'database':
        return <Database className="w-4 h-4 text-[#0B1B34]" />;
      case 'schema':
        return <Layers className="w-4 h-4 text-[#2E7D32]" />;
      case 'table':
        return <TableIcon className="w-4 h-4 text-[#C21807]" />;
      case 'view':
        return <Eye className="w-4 h-4 text-[#F5C518]" />;
      case 'collection':
        return <FileJson className="w-4 h-4 text-[#C21807]" />;
      case 'keyspace':
        return <Layers className="w-4 h-4 text-[#0B1B34]" />;
      case 'index':
        return <Activity className="w-4 h-4 text-[#C21807]" />;
      case 'measurement':
        return <Activity className="w-4 h-4 text-[#C21807]" />;
      case 'bucket':
        return <HardDrive className="w-4 h-4 text-[#2E7D32]" />;
      case 'dataset':
        return <Folder className="w-4 h-4 text-[#2E7D32]" />;
      case 'node':
        return <Network className="w-4 h-4 text-[#C21807]" />;
      case 'relationship':
        return <GitBranch className="w-4 h-4 text-[#F5C518]" />;
      case 'procedure':
        return <FileCode className="w-4 h-4 text-[#5C5F62]" />;
      case 'function':
        return <FileCode className="w-4 h-4 text-[#5C5F62]" />;
      case 'trigger':
        return <Zap className="w-4 h-4 text-[#F5C518]" />;
      default:
        return <File className="w-4 h-4 text-[#5C5F62]" />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      server: 'Server',
      database: 'Database',
      schema: 'Schema',
      table: 'Table',
      view: 'View',
      collection: 'Collection',
      keyspace: 'Keyspace',
      index: 'Index',
      measurement: 'Measurement',
      bucket: 'Bucket',
      dataset: 'Dataset',
      node: 'Node',
      relationship: 'Relationship',
      procedure: 'Procedure',
      function: 'Function',
      trigger: 'Trigger',
    };
    return labels[type] || type;
  };

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else if (isClickable && onTableClick) {
      onTableClick(node.name, node.type);
    }
  };

  return (
    <div className="select-none">
      <div
        className={`flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-[#F5F7FA] cursor-pointer transition-colors group ${
          isClickable ? 'hover:bg-[#C21807]/5' : ''
        }`}
        style={{ paddingLeft: `${level * 20 + 12}px` }}
        onClick={handleClick}
      >
        {/* Expand/Collapse Icon */}
        {hasChildren && (
          <div className="flex-shrink-0">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-[#5C5F62]" />
            ) : (
              <ChevronRight className="w-4 h-4 text-[#5C5F62]" />
            )}
          </div>
        )}

        {/* Type Icon */}
        <div className="flex-shrink-0">
          {getIcon(node.type)}
        </div>

        {/* Node Name */}
        <div className="flex-1 min-w-0 flex items-center gap-2">
          <span className={`truncate ${isClickable ? 'font-medium text-[#C21807] group-hover:underline' : 'text-[#1A1A1A]'}`}>
            {node.name}
          </span>
          
          {/* Type Badge */}
          <Badge variant="outline" className="text-xs flex-shrink-0">
            {getTypeLabel(node.type)}
          </Badge>
        </div>

        {/* Metadata */}
        {node.metadata && (
          <div className="flex items-center gap-3 text-xs text-[#5C5F62] flex-shrink-0">
            {node.metadata.rowCount !== undefined && (
              <span>{node.metadata.rowCount.toLocaleString()} rows</span>
            )}
            {node.metadata.size && (
              <span>{node.metadata.size}</span>
            )}
            {node.metadata.lastUpdated && (
              <span className="hidden lg:inline">{node.metadata.lastUpdated}</span>
            )}
          </div>
        )}
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div className="border-l-2 border-[#E0E3E6] ml-6">
          {node.children!.map((child, index) => (
            <TreeView
              key={child.id || index}
              node={child}
              level={level + 1}
              onTableClick={onTableClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}
