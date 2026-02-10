import { useEffect, useState } from 'react';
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
  onInputSubmit?: (value: string) => void;
  inputRequestId?: string;
  showInput?: boolean;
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
  onInputSubmit,
  inputRequestId,
  showInput,
  images,
}: NotebookCellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [localContent, setLocalContent] = useState(content);
  const [hasRun, setHasRun] = useState(false);
  const [inputValue, setInputValue] = useState(externalInputValue);

  useEffect(() => {
    setInputValue(externalInputValue || '');
  }, [externalInputValue]);

  // Detect if output looks like HTML (for rendering tables / rich outputs)
  const isHtmlOutput = (text?: string) => {
    if (!text) return false;
    const trimmed = text.trim().toLowerCase();
    // Basic heuristics – enough to catch df.to_html() etc.
    return (
      trimmed.startsWith('<table') ||
      trimmed.startsWith('<!doctype html') ||
      trimmed.startsWith('<html') ||
      trimmed.includes('<table') ||
      trimmed.includes('<thead') ||
      trimmed.includes('<tbody')
    );
  };

  // Detect if output looks like a table (CSV, pandas DataFrame, or space-aligned)
  const isTableOutput = (text?: string) => {
    if (!text) return false;
    const lines = text
      .trim()
      .split('\n')
      .filter((l) => l.trim().length > 0);
    
    if (lines.length < 2) return false;

    // Check for CSV format (comma, tab, semicolon, pipe delimited)
    const delimiters = [',', '\t', ';', '|'];
    for (const d of delimiters) {
      const firstLineCols = lines[0].split(d).filter(c => c.trim().length > 0);
      if (firstLineCols.length >= 2) {
        // Check if at least 60% of lines have similar column count
        const matchingLines = lines.filter(line => {
          const cols = line.split(d).filter(c => c.trim().length > 0);
          return cols.length >= 2 && Math.abs(cols.length - firstLineCols.length) <= 2;
        });
        if (matchingLines.length >= Math.max(2, Math.ceil(lines.length * 0.6))) {
          return true;
        }
      }
    }

    // Check for pandas DataFrame format (space-aligned columns)
    // Look for lines with multiple consecutive spaces (2 or more)
    const linesWithMultipleSpaces = lines.filter(line => /\s{2,}/.test(line));
    
    if (linesWithMultipleSpaces.length >= 2) {
      // Check if first line looks like a header (has text, not just numbers)
      const firstLine = lines[0];
      const hasText = /[a-zA-Z]/.test(firstLine);
      // Check if we can split by multiple spaces into at least 2 columns
      const firstLineCols = firstLine.split(/\s{2,}/).filter(c => c.trim().length > 0);
      if (hasText && firstLineCols.length >= 2) {
        return true;
      }
      // Even without text, if we have consistent column structure, it's likely a table
      if (firstLineCols.length >= 2) {
        const consistentCols = lines.filter(line => {
          const cols = line.split(/\s{2,}/).filter(c => c.trim().length > 0);
          return cols.length >= 2;
        });
        if (consistentCols.length >= Math.max(2, Math.ceil(lines.length * 0.6))) {
          return true;
        }
      }
    }

    return false;
  };

  const renderTable = (text: string) => {
    const lines = text
      .trim()
      .split('\n')
      .filter((l) => l.trim().length > 0);

    if (lines.length === 0) return null;

    // Try CSV format first
    const delimiters = [',', '\t', ';', '|'];
    let delimiter: string | null = null;
    let bestMatch = 0;

    for (const d of delimiters) {
      const firstLineCols = lines[0].split(d).filter(c => c.trim().length > 0);
      if (firstLineCols.length >= 2) {
        const matchingLines = lines.filter(line => {
          const cols = line.split(d).filter(c => c.trim().length > 0);
          return Math.abs(cols.length - firstLineCols.length) <= 1;
        });
        if (matchingLines.length > bestMatch) {
          bestMatch = matchingLines.length;
          delimiter = d;
        }
      }
    }

    if (delimiter) {
      // Render CSV table
      const [headerLine, ...rowLines] = lines;
      const headers = headerLine.split(delimiter).map((h) => h.trim()).filter(h => h.length > 0);

      const rows = rowLines.map((line) => {
        const cols = line.split(delimiter).map((cell) => cell.trim());
        // Align columns to headers
        const alignedCols = headers.map((_, idx) => cols[idx] || '');
        return alignedCols;
      });

      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-full">
            <thead>
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="border border-[#2a3441] bg-[#111827] px-3 py-2 text-left text-xs font-medium text-gray-200 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((cols, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-[#020617]' : 'bg-[#020617]/70'}>
                  {cols.map((c, cIdx) => (
                    <td
                      key={cIdx}
                      className="border border-[#2a3441] px-3 py-1 text-xs text-gray-100 whitespace-nowrap"
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Try pandas DataFrame format (space-aligned) - use simple space-split parsing
    const [headerLine, ...rowLines] = lines;
    // Split by 2+ spaces (pandas DataFrame format)
    const headers = headerLine.split(/\s{2,}/).map(h => h.trim()).filter(h => h.length > 0);
    
    if (headers.length >= 2) {
      const rows = rowLines.map(line => {
        // Split by 2+ spaces and align to headers
        const cols = line.split(/\s{2,}/).map(c => c.trim());
        // Ensure we have the right number of columns
        const alignedCols = headers.map((_, idx) => cols[idx] || '');
        return alignedCols;
      }).filter(row => row.some(c => c.length > 0));

      if (rows.length > 0) {
        return (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-full">
              <thead>
                <tr>
                  {headers.map((h, idx) => (
                    <th
                      key={idx}
                      className="border border-[#2a3441] bg-[#111827] px-3 py-2 text-left text-xs font-medium text-gray-200 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((cols, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-[#020617]' : 'bg-[#020617]/70'}>
                    {cols.map((c, cIdx) => (
                      <td
                        key={cIdx}
                        className="border border-[#2a3441] px-3 py-1 text-xs text-gray-100 whitespace-nowrap"
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
    }

    return null;
  };

  // Detect and render simple XML tabular data (best-effort)
  const isXmlOutput = (text?: string) => {
    if (!text) return false;
    const trimmed = text.trim();
    // Check if it looks like XML (starts with < and contains XML-like tags)
    if (!trimmed.startsWith('<')) return false;
    // Check for XML-like structure (has opening and closing tags)
    const hasXmlTags = /<[^/>]+>/.test(trimmed) && /<\/[^>]+>/.test(trimmed);
    return hasXmlTags;
  };

  const renderXmlTable = (text: string) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(text, 'application/xml');
      const parserError = doc.getElementsByTagName('parsererror')[0];
      if (parserError) return null;

      const root = doc.documentElement;
      if (!root) return null;

      const children = Array.from(root.children);
      if (children.length === 0) return null;

      const tagCounts: Record<string, number> = {};
      children.forEach((child) => {
        tagCounts[child.nodeName] = (tagCounts[child.nodeName] || 0) + 1;
      });
      const rowTag = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
      if (!rowTag) return null;

      const rows = Array.from(root.getElementsByTagName(rowTag));
      if (rows.length === 0) return null;

      const firstRowChildren = Array.from(rows[0].children);
      if (firstRowChildren.length === 0) return null;

      const headers = firstRowChildren.map((c) => c.nodeName);

      return (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {headers.map((h, idx) => (
                <th
                  key={idx}
                  className="border border-[#2a3441] bg-[#111827] px-3 py-2 text-left text-xs font-medium text-gray-200"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => {
              const cols = headers.map(
                (h) => row.getElementsByTagName(h)[0]?.textContent ?? '',
              );
              return (
                <tr key={rIdx}>
                  {cols.map((c, cIdx) => (
                    <td
                      key={cIdx}
                      className="border border-[#2a3441] bg-[#020617] px-3 py-1 text-xs text-gray-100"
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    } catch {
      return null;
    }
  };


  // Show the "Input value" field only for code cells that actually use input()
  const needsInput = type === 'code' && /\binput\s*\(/.test(localContent || '');
  const shouldShowInput = Boolean(showInput ?? inputRequestId);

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

  const handleInputSubmit = () => {
    if (!onInputSubmit) return;
    onInputSubmit(inputValue);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleInputSubmit();
    }
  };

  return (
    <div className="group relative mb-4">
      {/* Cell Container */}
      <div className="bg-[#1a2332] rounded-xl border border-[#2a3441] hover:border-[#C21807]/30 transition-colors focus-within:border-[#F5C518] focus-within:ring-2 focus-within:ring-[#F5C518]/60">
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

          <div className="flex items-center gap-2 opacity-100">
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
            {needsInput && shouldShowInput && (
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
                      onKeyDown={handleInputKeyDown}
                      className="flex-1 bg-[#0f1621] border border-[#2a3441] rounded px-2 py-1 text-xs text-gray-200 focus:outline-none focus:border-[#C21807]"
                    />
                    {onInputSubmit && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleInputSubmit}
                        className="h-7 px-2 bg-[#1a2840] text-gray-200 border border-[#2a3441] hover:bg-[#22314a]"
                      >
                        Send
                      </Button>
                    )}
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
                        isHtmlOutput(output) ? (
                          // Render HTML output (e.g. pandas df.to_html()) as rich content
                          <div
                            className="notebook-html-output text-left text-gray-100 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_td]:border [&_th]:border-[#2a3441] [&_td]:border-[#2a3441] [&_th]:bg-[#111827] [&_td]:bg-[#020617] [&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-1 [&_tbody_tr:nth-child(even)_td]:bg-[#020617] [&_tbody_tr:nth-child(odd)_td]:bg-[#020617]/70 overflow-auto"
                            // eslint-disable-next-line react/no-danger
                            dangerouslySetInnerHTML={{ __html: output }}
                          />
                        ) : isTableOutput(output) ? (
                          renderTable(output) ?? (
                            <pre className="whitespace-pre-wrap m-0">{output}</pre>
                          )
                        ) : isXmlOutput(output) ? (
                          renderXmlTable(output) ?? (
                            <pre className="whitespace-pre-wrap m-0">{output}</pre>
                          )
                        ) : (
                          <pre className="whitespace-pre-wrap m-0">{output}</pre>
                        )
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
