import { useState } from 'react';
import { Play, MoreVertical, Trash2, ChevronDown, ChevronUp, Copy, Clock } from 'lucide-react';
import { Button } from '../../ui/button';
import { copyToClipboard } from '../../../utils/clipboard';

interface ImageData {
  type: string;
  data: string;
  width?: number;
  height?: number;
}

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
  inputValue?: string;
  onInputChange?: (value: string) => void;
  images?: ImageData[];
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
  isRunning = false,
  inputValue: externalInputValue = '',
  onInputChange,
  images,
}: NotebookCellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [localContent, setLocalContent] = useState(content);
  const [hasRun, setHasRun] = useState(false);
  const [inputValue, setInputValue] = useState(externalInputValue);

  // Show the "Input value" field only for code cells that actually use input()
  const needsInput =
    type === 'code' && /\binput\s*\(/.test(localContent || '');

  const handleRunClick = () => {
    setHasRun(true);
    onRun?.();
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setLocalContent(newContent);
    onContentChange?.(newContent);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Basic Python-style editing helpers: Tab to indent, Enter to keep indent
    const textarea = e.currentTarget;
    const { selectionStart, selectionEnd } = textarea;
    const value = localContent;

    // Insert spaces instead of switching focus
    if (e.key === 'Tab') {
      e.preventDefault();
      const indent = '    '; // 4-space indent
      const newValue =
        value.slice(0, selectionStart) + indent + value.slice(selectionEnd);
      setLocalContent(newValue);
      onContentChange?.(newValue);

      // Restore caret after the inserted indent
      requestAnimationFrame(() => {
        textarea.selectionStart = textarea.selectionEnd =
          selectionStart + indent.length;
      });
      return;
    }

    // Auto-indent new line based on current line's indentation
    if (e.key === 'Enter') {
      e.preventDefault();

      const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
      const currentLine = value.slice(lineStart, selectionStart);
      const indentMatch = currentLine.match(/^\s*/);
      const currentIndent = indentMatch ? indentMatch[0] : '';

      // Simple Python rule: if line ends with ':' add one extra indent level
      const extraIndent = currentLine.trim().endsWith(':') ? '    ' : '';
      const insertText = `\n${currentIndent}${extraIndent}`;

      const newValue =
        value.slice(0, selectionStart) + insertText + value.slice(selectionEnd);
      setLocalContent(newValue);
      onContentChange?.(newValue);

      requestAnimationFrame(() => {
        const newPos = selectionStart + insertText.length;
        textarea.selectionStart = textarea.selectionEnd = newPos;
      });
    }
  };

  const handleCopy = async () => {
    await copyToClipboard(content);
    // Optional: You can add toast notification here if needed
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
                onClick={handleRunClick}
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
            <div className="relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#0f1621] border-r border-[#2a3441] flex items-start justify-center pt-3 z-10">
                <span className="text-xs text-gray-600">In</span>
              </div>
              <div className="pl-14 overflow-hidden">
                <textarea
                  value={localContent}
                  onChange={handleContentChange}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-gray-300 font-mono text-sm p-4 resize-none focus:outline-none min-h-[100px] max-h-[500px] overflow-y-auto"
                  spellCheck={false}
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
            </div>

            {/* Value input row shown after Run is clicked, only for cells using input() */}
            {hasRun && needsInput && (
              <div className="border-t border-[#2a3441]">
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#0f1621] border-r border-[#2a3441] flex items-start justify-center pt-3">
                    <span className="text-xs text-gray-600">In</span>
                  </div>
                  <div className="pl-14 pr-4 py-3 flex items-center gap-3">
                    <span className="text-xs text-gray-400">Input value</span>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => {
                        const val = e.target.value;
                        setInputValue(val);
                        onInputChange?.(val);
                      }}
                      className="flex-1 bg-[#0f1621] border border-[#2a3441] rounded px-2 py-1 text-xs text-gray-200 focus:outline-none focus:border-[#C21807]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Cell Output */}
            {(output || images) && (
              <div className="border-t border-[#2a3441]">
                <div className="relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#0f1621] border-r border-[#2a3441] flex items-start justify-center pt-3 z-10">
                    <span className="text-xs text-gray-600">Out</span>
                  </div>
                  <div className="pl-14 overflow-hidden">
                    <div className="p-4 text-sm text-gray-300 font-mono bg-[#0f1621] max-h-[500px] overflow-y-auto">
                      {/* Display images if available */}
                      {images && images.length > 0 && (
                        <div className="mb-4 space-y-4">
                          {images.map((img, index) => {
                            // Handle base64 image data
                            const imageSrc = img.data.startsWith('data:')
                              ? img.data
                              : `data:${img.type};base64,${img.data}`;
                            
                            return (
                              <div key={index} className="flex justify-center">
                                <img
                                  src={imageSrc}
                                  alt={`Output image ${index + 1}`}
                                  style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    ...(img.width && img.height
                                      ? { width: `${img.width}px`, height: `${img.height}px` }
                                      : {}),
                                  }}
                                  className="rounded border border-[#2a3441]"
                                />
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {/* Display text output if available */}
                      {output && (
                        <pre className="whitespace-pre-wrap m-0">{output}</pre>
                      )}
                    </div>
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
