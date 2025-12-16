import { useState } from 'react';
import { Play, MoreVertical, Trash2, ChevronDown, ChevronUp, Copy, Clock } from 'lucide-react';
import { Button } from '../../ui/button';
import { copyToClipboard } from '../../../utils/clipboard';

interface NotebookCellProps {
  id: string;
  type: 'code' | 'markdown';
  content: string;
  output?: string;
  executionTime?: number;
  language?: 'python' | 'r' | 'sql';
  onRun?: () => void;
  onDelete?: () => void;
  onContentChange?: (content: string) => void;
  isRunning?: boolean;
}

export function NotebookCell({
  id,
  type,
  content,
  output,
  executionTime,
  language = 'python',
  onRun,
  onDelete,
  onContentChange,
  isRunning = false
}: NotebookCellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [localContent, setLocalContent] = useState(content);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setLocalContent(newContent);
    onContentChange?.(newContent);
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(content);
    // Optional: You can add toast notification here if needed
    if (success) {
      console.log('Content copied to clipboard');
    }
  };

  return (
    <div className="group relative mb-4">
      {/* Cell Container */}
      <div className="bg-[#1a2332] rounded-xl border border-[#2a3441] hover:border-[#C21807]/30 transition-colors">
        {/* Cell Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-[#2a3441]">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 hover:bg-[#2a3441] rounded"
            >
              {collapsed ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronUp className="w-4 h-4 text-gray-400" />
              )}
            </button>
            <span className="text-xs text-gray-500">
              [{type === 'code' ? language.toUpperCase() : 'MD'}]
            </span>
            {executionTime && (
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                {executionTime}ms
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {type === 'code' && (
              <Button
                size="sm"
                onClick={onRun}
                disabled={isRunning}
                className="h-7 px-2 bg-[#C21807] hover:bg-[#A11505] text-white"
              >
                <Play className="w-3 h-3 mr-1" />
                {isRunning ? 'Running...' : 'Run'}
              </Button>
            )}
            <button 
              className="p-1 hover:bg-[#2a3441] rounded"
              onClick={handleCopy}
              title="Copy cell content"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </button>
            <button 
              className="p-1 hover:bg-[#2a3441] rounded"
              title="More options"
            >
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={onDelete}
              className="p-1 hover:bg-red-900/20 rounded"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </div>
        </div>

        {!collapsed && (
          <>
            {/* Cell Input */}
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#0f1621] border-r border-[#2a3441] flex items-start justify-center pt-3">
                <span className="text-xs text-gray-600">In [{id}]</span>
              </div>
              <textarea
                value={localContent}
                onChange={handleContentChange}
                className="w-full bg-transparent text-gray-300 font-mono text-sm p-4 pl-14 resize-none focus:outline-none min-h-[100px]"
                spellCheck={false}
                style={{ fontFamily: 'monospace' }}
              />
            </div>

            {/* Cell Output */}
            {output && (
              <div className="border-t border-[#2a3441]">
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#0f1621] border-r border-[#2a3441] flex items-start justify-center pt-3">
                    <span className="text-xs text-gray-600">Out [{id}]</span>
                  </div>
                  <div className="p-4 pl-14 text-sm text-gray-300 font-mono bg-[#0f1621]">
                    <pre className="whitespace-pre-wrap">{output}</pre>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
