import { useState } from 'react';
import { Card } from '../../ui/card';
import { Button } from '../../ui/button';
import { ScrollArea } from '../../ui/scroll-area';
import { Badge } from '../../ui/badge';
import { 
  Terminal, 
  Download, 
  Trash2, 
  ChevronDown,
  ChevronUp,
  Search,
  Filter
} from 'lucide-react';

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
}

interface LogConsoleProps {
  logs: LogEntry[];
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onClear?: () => void;
  onExport?: () => void;
}

export function LogConsole({ 
  logs, 
  isCollapsed = false, 
  onToggleCollapse,
  onClear,
  onExport 
}: LogConsoleProps) {
  const [filter, setFilter] = useState<string>('all');

  const levelColors = {
    info: 'text-[#1976D2]',
    warning: 'text-[#F57C00]',
    error: 'text-[#D32F2F]',
    success: 'text-[#2E7D32]'
  };

  const levelBadges = {
    info: 'bg-[#1976D2]/10 text-[#1976D2] border-[#1976D2]/20',
    warning: 'bg-[#F57C00]/10 text-[#F57C00] border-[#F57C00]/20',
    error: 'bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20',
    success: 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20'
  };

  const filteredLogs = filter === 'all' 
    ? logs 
    : logs.filter(log => log.level === filter);

  return (
    <Card className="bg-[#0B1B34] border-none shadow-lg">
      <div className="p-4 border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-[#F5C518]" />
          <h3 className="font-semibold text-white">Console Logs</h3>
          <Badge variant="outline" className="bg-[#1E3A5F] text-white border-[#2E4A6F]">
            {filteredLogs.length} entries
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1 bg-[#1E3A5F] text-white text-sm rounded border border-[#2E4A6F] outline-none"
          >
            <option value="all">All Levels</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
            <option value="success">Success</option>
          </select>
          {onExport && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onExport}
              className="text-white hover:bg-[#1E3A5F] h-8"
            >
              <Download className="w-4 h-4" />
            </Button>
          )}
          {onClear && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClear}
              className="text-white hover:bg-[#1E3A5F] h-8"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          {onToggleCollapse && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onToggleCollapse}
              className="text-white hover:bg-[#1E3A5F] h-8"
            >
              {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <ScrollArea className="h-64">
          <div className="p-4 space-y-1 font-mono text-sm">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-8 text-[#5C5F62]">
                No logs to display
              </div>
            ) : (
              filteredLogs.map((log, index) => (
                <div 
                  key={index}
                  className="flex gap-3 py-1 hover:bg-[#1E3A5F]/50 px-2 rounded transition-colors"
                >
                  <span className="text-[#5C5F62] flex-shrink-0">{log.timestamp}</span>
                  <Badge 
                    variant="outline" 
                    className={`${levelBadges[log.level]} flex-shrink-0 h-5 text-xs`}
                  >
                    {log.level.toUpperCase()}
                  </Badge>
                  <span className="text-[#E0E3E6] flex-1">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      )}
    </Card>
  );
}
