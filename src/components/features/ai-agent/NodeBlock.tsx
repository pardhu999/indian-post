import { useState } from 'react';
import { Card } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { 
  Database, 
  Filter, 
  Tag, 
  Brain, 
  Play,
  Settings,
  Trash2,
  GripVertical,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface NodeBlockProps {
  node: {
    id: string;
    type: 'data' | 'preprocess' | 'label' | 'model' | 'action';
    name: string;
    status?: 'completed' | 'error' | 'pending';
    config?: Record<string, any>;
  };
  isSelected?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  style?: React.CSSProperties;
}

const nodeIcons = {
  data: Database,
  preprocess: Filter,
  label: Tag,
  model: Brain,
  action: Play
};

const nodeColors = {
  data: 'from-[#1976D2] to-[#1565C0]',
  preprocess: 'from-[#7B1FA2] to-[#6A1B9A]',
  label: 'from-[#F57C00] to-[#EF6C00]',
  model: 'from-[#C21807] to-[#A11505]',
  action: 'from-[#2E7D32] to-[#1B5E20]'
};

export function NodeBlock({ node, isSelected, onClick, onDelete, style }: NodeBlockProps) {
  const Icon = nodeIcons[node.type];
  const [isHovered, setIsHovered] = useState(false);

  const StatusIcon = node.status === 'completed' ? CheckCircle2 :
                    node.status === 'error' ? AlertCircle : null;

  return (
    <div 
      className="relative inline-block"
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card 
        className={`
          p-4 bg-white cursor-move transition-all border-2
          ${isSelected ? 'border-[#C21807] shadow-lg' : 'border-[#E0E3E6] hover:border-[#C21807]/50'}
          ${onClick ? 'cursor-pointer' : ''}
        `}
        onClick={onClick}
      >
        <div className="flex items-center gap-3 min-w-[200px]">
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${nodeColors[node.type]} flex items-center justify-center flex-shrink-0`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="font-semibold text-[#1A1A1A] text-sm truncate">{node.name}</h5>
            <p className="text-xs text-[#5C5F62] capitalize">{node.type}</p>
          </div>
          {StatusIcon && (
            <StatusIcon className={`w-4 h-4 ${
              node.status === 'completed' ? 'text-[#2E7D32]' : 'text-[#D32F2F]'
            }`} />
          )}
        </div>
      </Card>

      {/* Connection Points */}
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1976D2] rounded-full border-2 border-white shadow-sm" />
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1976D2] rounded-full border-2 border-white shadow-sm" />

      {/* Delete Button on Hover */}
      {isHovered && onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
