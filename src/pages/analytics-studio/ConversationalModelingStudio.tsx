import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Send,
  Undo,
  CheckCircle2,
  ChevronLeft,
  Database,
  Table2,
  ArrowRight,
  Clock,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  Trash2,
  Eye,
  X,
  Play,
  Save,
  BarChart3
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { DataPreviewPanel } from './DataPreviewPanel';

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  transformation?: {
    summary: string;
    changes: string[];
    rowsAffected: number;
    columnsAffected: string[];
    dataPreview?: {
      before: Record<string, any>[];
      after: Record<string, any>[];
      changedColumns: string[];
      removedColumns: string[];
      addedColumns: string[];
    };
  };
  tableContext?: string;
}

interface TableSchema {
  name: string;
  columns: {
    name: string;
    type: string;
    nullable: boolean;
  }[];
  rowCount: string;
}

interface ConversationalModelingStudioProps {
  selectedTables: string[];
  onBack?: () => void;
  onSwitchTable?: (tableName: string) => void;
  onProceedToAnalytics?: () => void;
}

export function ConversationalModelingStudio({
  selectedTables,
  onBack,
  onSwitchTable,
  onProceedToAnalytics
}: ConversationalModelingStudioProps) {
  const [currentTable, setCurrentTable] = useState<string>(selectedTables[0] || 'revenue_transactions');
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewMessageId, setPreviewMessageId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: `You're now working on **${selectedTables[0] || 'revenue_transactions'}**. It has 456,000 rows and 12 columns. What would you like to do?`,
      timestamp: new Date(),
      tableContext: selectedTables[0] || 'revenue_transactions'
    }
  ]);

  // Mock table schemas
  const tableSchemas: Record<string, TableSchema> = {
    revenue_transactions: {
      name: 'revenue_transactions',
      rowCount: '456K',
      columns: [
        { name: 'transaction_id', type: 'text', nullable: false },
        { name: 'customer_id', type: 'text', nullable: false },
        { name: 'amount', type: 'number', nullable: false },
        { name: 'city', type: 'text', nullable: true },
        { name: 'region', type: 'text', nullable: true },
        { name: 'date', type: 'date', nullable: false },
        { name: 'product_id', type: 'text', nullable: true },
        { name: 'quantity', type: 'number', nullable: false },
        { name: 'discount', type: 'number', nullable: true },
        { name: 'status', type: 'text', nullable: false },
        { name: 'payment_method', type: 'text', nullable: true },
        { name: 'salary', type: 'number', nullable: true }
      ]
    },
    customer_profiles: {
      name: 'customer_profiles',
      rowCount: '125K',
      columns: [
        { name: 'customer_id', type: 'text', nullable: false },
        { name: 'name', type: 'text', nullable: false },
        { name: 'email', type: 'text', nullable: false },
        { name: 'phone', type: 'text', nullable: true },
        { name: 'city', type: 'text', nullable: true },
        { name: 'state', type: 'text', nullable: true },
        { name: 'age', type: 'number', nullable: true },
        { name: 'signup_date', type: 'date', nullable: false }
      ]
    },
    product_catalog: {
      name: 'product_catalog',
      rowCount: '2.4K',
      columns: [
        { name: 'product_id', type: 'text', nullable: false },
        { name: 'name', type: 'text', nullable: false },
        { name: 'category', type: 'text', nullable: false },
        { name: 'price', type: 'number', nullable: false },
        { name: 'cost', type: 'number', nullable: false },
        { name: 'stock', type: 'number', nullable: false }
      ]
    }
  };

  const suggestions = [
    'Remove salary column',
    'Rename city to Location',
    'Filter rows where amount > 1000',
    'Create profit as price minus cost',
    'Group by region and sum amount'
  ];

  const getColumnIcon = (type: string) => {
    switch (type) {
      case 'number':
        return Hash;
      case 'date':
        return Calendar;
      case 'boolean':
        return ToggleLeft;
      default:
        return Type;
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || isProcessing) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
      tableContext: currentTable
    };

    setMessages(prev => [...prev, userMessage]);
    const userInstruction = inputValue;
    setInputValue('');
    setIsProcessing(true);

    // Simulate AI processing
    setTimeout(() => {
      // Generate mock data preview based on the transformation
      const beforeData: Record<string, any>[] = [
        { transaction_id: 'TXN001', customer_id: 'C1234', amount: 2500, city: 'Mumbai', region: 'West', salary: 45000, status: 'completed' },
        { transaction_id: 'TXN002', customer_id: 'C1235', amount: 1800, city: 'Delhi', region: 'North', salary: 52000, status: 'completed' },
        { transaction_id: 'TXN003', customer_id: 'C1236', amount: 3200, city: 'Bangalore', region: 'South', salary: 48000, status: 'pending' },
        { transaction_id: 'TXN004', customer_id: 'C1237', amount: 2100, city: 'Chennai', region: 'South', salary: 51000, status: 'completed' },
      ];

      let afterData = [...beforeData];
      let removedColumns: string[] = [];
      let addedColumns: string[] = [];
      let changedColumns: string[] = [];

      // Detect transformation type from user instruction
      const instruction = userInstruction.toLowerCase();

      if (instruction.includes('remove') || instruction.includes('drop')) {
        if (instruction.includes('salary')) {
          afterData = beforeData.map(row => {
            const { salary, ...rest } = row;
            return rest;
          });
          removedColumns = ['salary'];
        }
      } else if (instruction.includes('rename')) {
        if (instruction.includes('city') && instruction.includes('location')) {
          afterData = beforeData.map(row => {
            const { city, ...rest } = row;
            return { ...rest, Location: city };
          });
          addedColumns = ['Location'];
          removedColumns = ['city'];
          changedColumns = ['Location'];
        }
      } else if (instruction.includes('filter')) {
        if (instruction.includes('amount > 1000') || instruction.includes('amount>1000')) {
          afterData = beforeData.filter(row => row.amount > 1000);
        }
      } else if (instruction.includes('create')) {
        if (instruction.includes('profit')) {
          afterData = beforeData.map(row => ({
            ...row,
            profit: row.amount * 0.3 // Mock calculation
          }));
          addedColumns = ['profit'];
        }
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `I've applied your transformation to **${currentTable}**.`,
        timestamp: new Date(),
        transformation: {
          summary: `Applied: "${userInstruction}"`,
          changes: [
            'Transformation completed successfully',
            'Data schema updated',
            'All rows processed'
          ],
          rowsAffected: parseInt(tableSchemas[currentTable]?.rowCount.replace('K', '000') || '0'),
          columnsAffected: removedColumns.length > 0 ? removedColumns : addedColumns.length > 0 ? addedColumns : ['multiple'],
          dataPreview: {
            before: beforeData,
            after: afterData,
            changedColumns,
            removedColumns,
            addedColumns
          }
        },
        tableContext: currentTable
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsProcessing(false);
    }, 2000);
  };

  const handleUndo = (messageId: string) => {
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex > 0) {
      // Remove the assistant message and the user message before it
      setMessages(prev => prev.filter((_, index) => 
        index !== messageIndex && index !== messageIndex - 1
      ));
    }
  };

  const handleSwitchTable = (tableName: string) => {
    setCurrentTable(tableName);
    
    const switchMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: `Switched to **${tableName}**. It has ${tableSchemas[tableName]?.rowCount} rows and ${tableSchemas[tableName]?.columns.length} columns. What transformations would you like to apply?`,
      timestamp: new Date(),
      tableContext: tableName
    };

    setMessages(prev => [...prev, switchMessage]);
    onSwitchTable?.(tableName);
  };

  const currentSchema = tableSchemas[currentTable];

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-[#FAFBFC] via-[#FFFFFF] to-[#F9FAFB]">
      {/* Header */}
      <div className="h-16 bg-white/90 backdrop-blur-lg border-b border-[#E5E9F0] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onBack && (
            <Button
              onClick={onBack}
              variant="ghost"
              size="sm"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}

          <div className="flex items-center gap-3 pl-4 border-l border-[#E5E9F0]">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#111827]">Data Transformation Studio</h1>
              <p className="text-xs text-[#9CA3AF]">
                {currentTable} • {currentSchema?.rowCount} rows
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
            {messages.filter(m => m.type === 'assistant' && m.transformation).length} transformations
          </Badge>
        </div>
      </div>

      {/* Table Switcher */}
      {selectedTables.length > 1 && (
        <div className="bg-gradient-to-r from-[#F0F4FF] via-[#F9FAFB] to-[#F0F4FF] border-b border-[#E5E9F0] px-6 py-3">
          <div className="flex items-center gap-3 overflow-x-auto">
            <span className="text-xs font-semibold text-[#6B7280] flex-shrink-0">
              Working on:
            </span>
            {selectedTables.map((table) => (
              <button
                key={table}
                onClick={() => handleSwitchTable(table)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex-shrink-0 ${
                  currentTable === table
                    ? 'bg-[#0052FF] text-white shadow-md shadow-blue-500/20'
                    : 'bg-white text-[#6B7280] hover:bg-[#F3F5F9] border border-[#E5E9F0]'
                }`}
              >
                <Table2 className="w-3 h-3 inline-block mr-1.5" />
                {table}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Completion Banner - Show when there are transformations */}
      <AnimatePresence>
        {messages.filter(m => m.type === 'assistant' && m.transformation).length > 0 && onProceedToAnalytics && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-[#D1FAE5] via-[#D1FAE5] to-[#A7F3D0] border-b border-[#A7F3D0]"
          >
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#10B981] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#065F46]">
                      {messages.filter(m => m.type === 'assistant' && m.transformation).length} transformation{messages.filter(m => m.type === 'assistant' && m.transformation).length > 1 ? 's' : ''} applied successfully!
                    </h3>
                    <p className="text-xs text-[#059669] mt-0.5">
                      Your data is ready for analysis. Continue transforming or proceed to analytics generation.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {selectedTables.length > 1 && (
                    <Button
                      onClick={onBack}
                      variant="outline"
                      size="sm"
                      className="h-10 bg-white hover:bg-[#F9FAFB] border-[#A7F3D0] text-[#065F46] font-semibold"
                    >
                      <Table2 className="w-4 h-4 mr-2" />
                      Transform Another Table
                    </Button>
                  )}
                  <Button
                    onClick={onProceedToAnalytics}
                    size="sm"
                    className="h-10 px-6 bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white font-semibold shadow-lg shadow-green-500/30"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Generate Analytics
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden flex">
        {/* Left Sidebar - Schema */}
        <div className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col">
          <div className="p-4 border-b border-[#E5E9F0]">
            <h3 className="text-sm font-bold text-[#111827] mb-1">Table Schema</h3>
            <p className="text-xs text-[#9CA3AF]">{currentTable}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <Card className="p-4 border-[#E5E9F0] mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-4 h-4 text-[#0052FF]" />
                <div>
                  <div className="text-xs font-semibold text-[#111827]">{currentSchema?.name}</div>
                  <div className="text-[10px] text-[#9CA3AF]">{currentSchema?.rowCount} rows</div>
                </div>
              </div>

              <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                Columns ({currentSchema?.columns.length})
              </div>

              <div className="space-y-2">
                {currentSchema?.columns.map((column) => {
                  const Icon = getColumnIcon(column.type);
                  return (
                    <div
                      key={column.name}
                      className="flex items-center gap-2 px-2 py-1.5 bg-[#F9FAFB] rounded-lg"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-[#374151] truncate">
                          {column.name}
                        </div>
                        <div className="text-[10px] text-[#9CA3AF]">{column.type}</div>
                      </div>
                      {column.nullable && (
                        <Badge className="bg-white text-[#9CA3AF] border-[#E5E9F0] text-[9px]">
                          nullable
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="space-y-2">
              <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                Quick Actions
              </div>
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(suggestion)}
                  className="w-full px-3 py-2 bg-gradient-to-r from-[#F9FAFB] to-[#F3F5F9] hover:from-[#F0F4FF] hover:to-[#EBF3FF] rounded-lg text-xs text-left text-[#374151] font-medium transition-all border border-[#E5E9F0] hover:border-[#D0DFFF]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto space-y-4">
              <AnimatePresence mode="popLayout">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* System Message */}
                    {message.type === 'system' && (
                      <div className="flex justify-center">
                        <div className="px-4 py-2 bg-[#F0F4FF] rounded-full text-xs text-[#0052FF] font-medium border border-[#D0DFFF]">
                          <Database className="w-3 h-3 inline-block mr-1.5" />
                          {message.content.split('**').map((part, i) => 
                            i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                          )}
                        </div>
                      </div>
                    )}

                    {/* User Message */}
                    {message.type === 'user' && (
                      <div className="flex justify-end">
                        <div className="max-w-lg">
                          <Card className="p-4 bg-gradient-to-br from-[#0052FF] to-[#00A3FF] border-0 text-white">
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <div className="flex items-center gap-2 mt-2 text-[10px] text-white/70">
                              <Clock className="w-3 h-3" />
                              {message.timestamp.toLocaleTimeString('en-US', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </div>
                          </Card>
                        </div>
                      </div>
                    )}

                    {/* Assistant Message */}
                    {message.type === 'assistant' && (
                      <div className="flex justify-start">
                        <div className="max-w-2xl">
                          <Card className="p-5 border-[#E5E9F0] bg-white shadow-md">
                            <div className="flex items-start gap-3 mb-4">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-4 h-4 text-white" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm text-[#374151] leading-relaxed mb-3">
                                  {message.content.split('**').map((part, i) => 
                                    i % 2 === 1 ? <strong key={i} className="text-[#111827]">{part}</strong> : part
                                  )}
                                </p>

                                {message.transformation && (
                                  <div className="space-y-3">
                                    {/* Changes */}
                                    <div>
                                      <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                                        Changes Applied
                                      </div>
                                      <ul className="space-y-1.5">
                                        {message.transformation.changes.map((change, index) => (
                                          <li key={index} className="flex items-start gap-2 text-xs text-[#6B7280]">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0 mt-0.5" />
                                            <span>{change}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>

                                    {/* Impact */}
                                    <div className="flex items-center gap-3 pt-3 border-t border-[#E5E9F0]">
                                      <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-xs">
                                        {message.transformation.rowsAffected.toLocaleString()} rows
                                      </Badge>
                                      <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-xs">
                                        {message.transformation.columnsAffected.length} columns
                                      </Badge>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 pt-3 border-t border-[#E5E9F0]">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleUndo(message.id)}
                                        className="h-8 text-xs"
                                      >
                                        <Undo className="w-3 h-3 mr-1.5" />
                                        Undo this step
                                      </Button>
                                      {message.transformation.dataPreview && (
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => setPreviewMessageId(message.id)}
                                          className="h-8 text-xs text-[#0052FF] hover:text-[#0041CC]"
                                        >
                                          <Eye className="w-3 h-3 mr-1.5" />
                                          View Data Preview
                                        </Button>
                                      )}
                                      <div className="flex-1" />
                                      <div className="text-[10px] text-[#9CA3AF] flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {message.timestamp.toLocaleTimeString('en-US', { 
                                          hour: '2-digit', 
                                          minute: '2-digit' 
                                        })}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </Card>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Processing Indicator */}
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <Card className="p-4 border-[#E5E9F0] bg-white">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 bg-[#8B5CF6] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className="text-xs text-[#9CA3AF]">Processing transformation...</span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-[#E5E9F0] bg-white/90 backdrop-blur-lg p-6">
            <div className="max-w-3xl mx-auto">
              {/* Suggestions (show when no transformations yet) */}
              {messages.filter(m => m.type === 'assistant').length === 0 && (
                <div className="mb-4">
                  <div className="text-xs text-[#9CA3AF] font-medium mb-3">
                    Try these transformations:
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {suggestions.slice(0, 3).map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setInputValue(suggestion)}
                        className="px-3 py-2 bg-gradient-to-r from-[#F9FAFB] to-[#F3F5F9] hover:from-[#F0F4FF] hover:to-[#EBF3FF] rounded-lg text-xs text-[#374151] font-medium transition-all border border-[#E5E9F0] hover:border-[#D0DFFF]"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Box */}
              <div className="flex items-center gap-3 px-5 py-4 bg-white border-2 border-[#E5E9F0] rounded-2xl hover:border-[#D0DFFF] focus-within:border-[#8B5CF6] transition-all shadow-sm">
                <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Describe what you want to do... (e.g., Remove salary column)"
                  className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                  disabled={isProcessing}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isProcessing}
                  size="sm"
                  className="h-10 px-5 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white font-semibold shadow-lg shadow-purple-500/30 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Apply
                    </>
                  )}
                </Button>
              </div>

              {/* Helper Text */}
              <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9CA3AF]">
                <span>Press Enter to apply</span>
                <div className="w-px h-3 bg-[#E5E9F0]" />
                <span>
                  {messages.filter(m => m.type === 'assistant' && m.transformation).length} transformations applied
                </span>
                {selectedTables.length > 1 && (
                  <>
                    <div className="w-px h-3 bg-[#E5E9F0]" />
                    <span>{selectedTables.length} tables selected</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Preview Panel */}
      {previewMessageId && (() => {
        const previewMessage = messages.find(m => m.id === previewMessageId);
        const preview = previewMessage?.transformation?.dataPreview;
        
        if (!preview) return null;

        return (
          <DataPreviewPanel
            isOpen={true}
            onClose={() => setPreviewMessageId(null)}
            beforeData={preview.before}
            afterData={preview.after}
            changedColumns={preview.changedColumns}
            removedColumns={preview.removedColumns}
            addedColumns={preview.addedColumns}
            transformation={previewMessage?.transformation?.summary || ''}
          />
        );
      })()}
    </div>
  );
}