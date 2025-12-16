import { Card } from '../../ui/card';
import { Badge } from '../../ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../ui/dropdown-menu';
import {
  Bot,
  MoreVertical,
  Play,
  Pause,
  Edit3,
  Copy,
  Trash2,
  TrendingUp,
  Activity,
  Calendar
} from 'lucide-react';

interface AgentCardProps {
  agent: {
    id: string;
    name: string;
    type: string;
    accuracy: number;
    status: 'active' | 'training' | 'paused' | 'draft';
    owner: string;
    lastTrained: string;
    predictions: number;
  };
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onToggleStatus: () => void;
}

export function AgentCard({ agent, onEdit, onDuplicate, onDelete, onToggleStatus }: AgentCardProps) {
  const statusColors = {
    active: 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20',
    training: 'bg-[#1976D2]/10 text-[#1976D2] border-[#1976D2]/20',
    paused: 'bg-[#F57C00]/10 text-[#F57C00] border-[#F57C00]/20',
    draft: 'bg-[#5C5F62]/10 text-[#5C5F62] border-[#5C5F62]/20'
  };

  const accuracyColor = agent.accuracy >= 90 ? 'text-[#2E7D32]' : 
                        agent.accuracy >= 75 ? 'text-[#1976D2]' : 
                        'text-[#F57C00]';

  return (
    <Card className="p-5 bg-white hover:shadow-lg transition-all border border-[#E0E3E6] group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-[#1A1A1A] mb-1">{agent.name}</h4>
            <p className="text-sm text-[#5C5F62]">{agent.type}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity rounded hover:bg-gray-100 flex items-center justify-center">
              <MoreVertical className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onEdit}>
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Agent
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDuplicate}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onToggleStatus}>
              {agent.status === 'active' ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Activate
                </>
              )}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onDelete} className="text-red-600">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#5C5F62]">Accuracy</span>
          <span className={`text-lg font-bold ${accuracyColor}`}>{agent.accuracy}%</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-[#5C5F62]">Status</span>
          <Badge variant="outline" className={statusColors[agent.status]}>
            {agent.status}
          </Badge>
        </div>

        <div className="pt-3 border-t border-[#E0E3E6] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#5C5F62]">
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3" />
              {agent.predictions.toLocaleString()} predictions
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#5C5F62]">
            <span>Owner: {agent.owner}</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {agent.lastTrained}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
