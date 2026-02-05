import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { 
  Sparkles,
  Send,
  Pin,
  Download,
  MessageCircle,
  TrendingUp,
  Clock,
  Star,
  MoreVertical,
  Copy,
  Share2,
  BarChart3,
  ChevronRight,
  Trash2,
  Info,
  LayoutDashboard,
  ExternalLink
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';
import { ExplainabilityPanel } from './ExplainabilityPanel';
import { PinToDashboardModal } from './PinToDashboardModal';
import { DownloadModal } from './DownloadModal';
import { FollowUpModal } from './FollowUpModal';
import { MoreOptionsMenu } from './MoreOptionsMenu';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface ResultCard {
  id: string;
  type: 'chart' | 'table' | 'kpi';
  title: string;
  data?: any;
  chartType?: 'bar' | 'line' | 'pie';
  xKey?: string;
  yKey?: string;
}

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  results: ResultCard[];
}

interface QuickInsightsWorkspaceProps {
  onNavigate?: (page: string, params?: any) => void;
  selectedDbId?: string;
  metadataTableName?: string;
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  type: 'assistant',
  content: "Hi! I'm your AI analytics assistant. Ask me anything about your data and I'll create visualizations and insights instantly.",
  timestamp: new Date(),
  results: []
};

export function QuickInsightsWorkspace({ onNavigate, selectedDbId, metadataTableName }: QuickInsightsWorkspaceProps = {}) {
  const hasApiContext = Boolean(selectedDbId && metadataTableName);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [explainPanelOpen, setExplainPanelOpen] = useState(false);
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null);
  const [selectedResultTitle, setSelectedResultTitle] = useState<string>('');

  const queryHistory = messages
    .filter((m) => m.type === 'user')
    .slice(-10)
    .reverse()
    .map((m) => ({ query: m.content, time: m.timestamp.toLocaleString(), pinned: false }));

  const savedQuestions: string[] = [];

  const handleSendMessage = async () => {
    const question = inputValue.trim();
    if (!question) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: question,
      timestamp: new Date(),
      results: []
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    if (hasApiContext && selectedDbId && metadataTableName) {
      try {
        const response = await quickInsightsApi.nlpQueryByDbId(selectedDbId, metadataTableName, question);
        const content = response.answer ?? '';
        const results: ResultCard[] = [];
        const rawResults = response.results || [];
        const xKey = response.x_axis || (rawResults[0] ? Object.keys(rawResults[0])[0] : '');
        const yKey = response.y_axis || (rawResults[0] && Object.keys(rawResults[0]).length > 1 ? Object.keys(rawResults[0])[1] : '');
        if (rawResults.length > 0 && xKey && yKey) {
          results.push({
            id: `result-${Date.now()}`,
            type: 'chart',
            title: 'Result',
            chartType: 'bar',
            data: rawResults as Record<string, unknown>[],
            xKey,
            yKey
          });
        } else if (rawResults.length > 0) {
          results.push({
            id: `result-${Date.now()}`,
            type: 'table',
            title: 'Result',
            data: rawResults
          });
        }
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content,
          timestamp: new Date(),
          results
        };
        setMessages(prev => [...prev, assistantMessage]);
        toast.success('Query processed successfully');
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Query failed';
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: `Sorry, I couldn't run that query: ${errorMessage}`,
          timestamp: new Date(),
          results: []
        }]);
        toast.error(errorMessage);
      } finally {
        setIsTyping(false);
      }
    } else {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'Please go to Quick Insights and select a database and tables first. Then you can ask questions here.',
        timestamp: new Date(),
        results: []
      }]);
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#FAFBFC] via-[#F9FAFB] to-[#FAFBFC] flex overflow-hidden">
      {/* Left Sidebar - Query History */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E5E9F0]">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-sm font-bold text-[#111827]">Quick Insights</h2>
          </div>
          <p className="text-xs text-[#9CA3AF]">Ask questions in natural language</p>
        </div>

        {/* Query History */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-6">
            <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2 mb-3">
              Recent Questions
            </div>
            <div className="space-y-1">
              {queryHistory.map((item, index) => (
                <button
                  key={index}
                  className="w-full group flex items-start gap-2 p-3 rounded-lg hover:bg-[#F3F5F9] transition-colors text-left"
                >
                  <Clock className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#374151] font-medium line-clamp-2">
                      {item.query}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF] mt-1">{item.time}</div>
                  </div>
                  {item.pinned && (
                    <Pin className="w-3.5 h-3.5 text-[#0052FF] flex-shrink-0 fill-[#0052FF]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Saved Questions */}
          <div>
            <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2 mb-3 flex items-center gap-2">
              <Star className="w-3 h-3" />
              Saved Questions
            </div>
            <div className="space-y-1">
              {savedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(question)}
                  className="w-full group flex items-center gap-2 p-3 rounded-lg hover:bg-[#F0F4FF] transition-colors text-left"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#0052FF] flex-shrink-0" />
                  <span className="text-xs text-[#374151] font-medium flex-1">
                    {question}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 border-t border-[#E5E9F0] space-y-2">
          <Button
            onClick={() => onNavigate && onNavigate('pinned-dashboard')}
            className="w-full h-10 text-xs bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/20"
          >
            <LayoutDashboard className="w-4 h-4 mr-2" />
            View Pinned Dashboards
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
          <Button
            variant="outline"
            className="w-full h-9 text-xs"
          >
            <Trash2 className="w-3.5 h-3.5 mr-2" />
            Clear History
          </Button>
        </div>
      </motion.div>

      {/* Main Content - Conversation Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <AnimatePresence mode="popLayout">
              {messages.map((message, messageIndex) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: messageIndex * 0.1 }}
                >
                  {message.type === 'user' ? (
                    // User Message
                    <div className="flex justify-end">
                      <div className="max-w-2xl">
                        <Card className="p-4 bg-gradient-to-br from-[#0052FF] to-[#00A3FF] border-none shadow-lg shadow-blue-500/20">
                          <p className="text-sm text-white leading-relaxed">
                            {message.content}
                          </p>
                        </Card>
                        <div className="text-xs text-[#9CA3AF] mt-2 text-right">
                          {message.timestamp.toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Assistant Message
                    <div className="flex justify-start">
                      <div className="max-w-3xl w-full">
                        {/* AI Avatar & Message */}
                        <div className="flex gap-3 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <Card className="p-4 bg-white border-[#E5E9F0]">
                              <p className="text-sm text-[#374151] leading-relaxed">
                                {message.content}
                              </p>
                            </Card>
                            <div className="text-xs text-[#9CA3AF] mt-2">
                              {message.timestamp.toLocaleTimeString('en-US', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Result Cards */}
                        {message.results && message.results.length > 0 && (
                          <div className="ml-11 space-y-4">
                            {message.results.map((result, resultIndex) => (
                              <motion.div
                                key={result.id}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ 
                                  duration: 0.5, 
                                  delay: resultIndex * 0.15,
                                  type: "spring",
                                  stiffness: 100
                                }}
                              >
                                <ResultCardComponent 
                                  result={result}
                                  setExplainPanelOpen={setExplainPanelOpen}
                                  setSelectedResultId={setSelectedResultId}
                                  setSelectedResultTitle={setSelectedResultTitle}
                                />
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <Card className="p-4 bg-white border-[#E5E9F0]">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-[#9CA3AF] rounded-full"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity, 
                            delay: i * 0.2 
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#9CA3AF]">Analyzing your data...</span>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>

        {/* Sticky Prompt Input Bar */}
        <div className="border-t border-[#E5E9F0] bg-white/80 backdrop-blur-lg">
          <div className="max-w-4xl mx-auto p-6">
            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-[#9CA3AF] font-medium">Try asking:</span>
                  {savedQuestions.slice(0, 3).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInputValue(question)}
                      className="px-3 py-1.5 bg-[#F3F5F9] hover:bg-[#F0F4FF] hover:text-[#0052FF] rounded-lg text-xs text-[#6B7280] transition-colors border border-transparent hover:border-[#D0DFFF]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white border-2 border-[#E5E9F0] rounded-xl hover:border-[#D0DFFF] focus-within:border-[#0052FF] transition-colors shadow-sm">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask anything about your data... (e.g., Show revenue by product category)"
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                size="sm"
                className="h-9 px-4 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-40"
              >
                <Send className="w-4 h-4 mr-1.5" />
                Ask
              </Button>
            </div>

            {/* Helper Text */}
            <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${hasApiContext ? 'bg-[#10B981]' : 'bg-[#9CA3AF]'}`} />
                <span>{hasApiContext ? 'Connected' : 'Select a database to get started'}</span>
              </div>
              <div className="w-px h-3 bg-[#E5E9F0]" />
              <span>Press Enter to send</span>
            </div>
          </div>
        </div>
      </div>

      {/* Explainability Panel */}
      <ExplainabilityPanel
        isOpen={explainPanelOpen}
        onClose={() => setExplainPanelOpen(false)}
        resultId={selectedResultId || ''}
        resultTitle={selectedResultTitle}
      />
    </div>
  );
}

function ResultCardComponent({ result, setExplainPanelOpen, setSelectedResultId, setSelectedResultTitle }: { result: ResultCard, setExplainPanelOpen: (open: boolean) => void, setSelectedResultId: (id: string | null) => void, setSelectedResultTitle: (title: string) => void }) {
  const [showActions, setShowActions] = useState(false);

  if (result.type === 'kpi') {
    return (
      <Card
        className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-lg transition-all group"
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-[#9CA3AF] font-medium uppercase tracking-wider mb-2">
              {result.title}
            </div>
            <div className="text-3xl font-bold text-[#111827] mb-2">
              {result.data.value}
            </div>
            <Badge className={`${
              result.data.trend === 'up'
                ? 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]'
                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
            }`}>
              <TrendingUp className="w-3 h-3 mr-1" />
              {result.data.change}
            </Badge>
          </div>
          
          <AnimatePresence>
            {showActions && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-1"
              >
                <ActionButtons
                  resultId={result.id}
                  resultTitle={result.title}
                  setExplainPanelOpen={setExplainPanelOpen}
                  setSelectedResultId={setSelectedResultId}
                  setSelectedResultTitle={setSelectedResultTitle}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    );
  }

  if (result.type === 'table' && Array.isArray(result.data) && result.data.length > 0) {
    const keys = Object.keys(result.data[0] as object);
    return (
      <Card className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] transition-all group">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[#111827]">{result.title}</h3>
        </div>
        <div className="overflow-x-auto max-h-64 overflow-y-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E9F0]">
                {keys.map((k) => (
                  <th key={k} className="px-3 py-2 text-left font-semibold text-[#6B7280]">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(result.data as Record<string, unknown>[]).map((row, i) => (
                <tr key={i} className="border-b border-[#F3F5F9] hover:bg-[#FAFBFC]">
                  {keys.map((k) => (
                    <td key={k} className="px-3 py-2 text-[#374151]">{String(row[k] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    );
  }

  if (result.type === 'chart') {
    const xKey = result.xKey || (result.chartType === 'bar' ? 'month' : 'day');
    const yKey = result.yKey || (result.chartType === 'bar' ? 'North' : 'value');
    const dataKeys = result.data?.[0] ? Object.keys(result.data[0] as object).filter((k) => k !== xKey) : [yKey];
    return (
      <Card
        className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-lg transition-all group"
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[#111827]">{result.title}</h3>
          <AnimatePresence>
            {showActions && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="flex items-center gap-1">
                <ActionButtons resultId={result.id} resultTitle={result.title} setExplainPanelOpen={setExplainPanelOpen} setSelectedResultId={setSelectedResultId} setSelectedResultTitle={setSelectedResultTitle} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {result.chartType === 'bar' ? (
              <BarChart data={result.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                <XAxis dataKey={xKey} tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#E5E9F0' }} tickLine={false} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E9F0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ fill: '#F3F5F9' }} />
                <Legend iconType="circle" />
                {dataKeys.map((dk, i) => (
                  <Bar key={dk} dataKey={dk} fill={['#0052FF', '#10B981', '#F59E0B', '#8B5CF6'][i % 4]} radius={[4, 4, 0, 0]} />
                ))}
              </BarChart>
            ) : (
              <LineChart data={result.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                <XAxis dataKey={xKey} tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#E5E9F0' }} tickLine={false} />
                <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E9F0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                {dataKeys.map((dk) => (
                  <Line key={dk} type="monotone" dataKey={dk} stroke="#0052FF" strokeWidth={2} dot={{ fill: '#0052FF', r: 4 }} />
                ))}
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </Card>
    );
  }

  return null;
}

function ActionButtons({
  resultId,
  resultTitle,
  setExplainPanelOpen,
  setSelectedResultId,
  setSelectedResultTitle
}: {
  resultId: string;
  resultTitle: string;
  setExplainPanelOpen: (open: boolean) => void;
  setSelectedResultId: (id: string | null) => void;
  setSelectedResultTitle: (title: string) => void;
}) {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [followUpModalOpen, setFollowUpModalOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement | null>(null);

  const handlePin = (dashboardId: string) => {
    console.log(`Pinned ${resultId} to dashboard ${dashboardId}`);
    // Show success toast or notification
  };

  const handleFollowup = (question: string) => {
    console.log(`Follow-up question: ${question}`);
    // Add the follow-up question to the chat
  };

  const handleMoreAction = (action: string) => {
    console.log(`Action ${action} on ${resultId}`);
    // Handle different actions
    switch (action) {
      case 'copy':
        // Copy data to clipboard
        break;
      case 'share':
        // Copy share link
        break;
      case 'embed':
        // Copy embed code
        break;
      case 'delete':
        // Delete the result
        break;
      // ... handle other actions
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setPinModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Pin to dashboard"
      >
        <Pin className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setDownloadModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Download"
      >
        <Download className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setFollowUpModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Ask follow-up"
      >
        <MessageCircle className="w-3.5 h-3.5" />
      </Button>
      <Button
        ref={moreButtonRef}
        variant="ghost"
        size="sm"
        onClick={() => setMoreMenuOpen(!moreMenuOpen)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="More options"
      >
        <MoreVertical className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Explain"
        onClick={() => {
          setExplainPanelOpen(true);
          setSelectedResultId(resultId);
          setSelectedResultTitle(resultTitle);
        }}
      >
        <Info className="w-3.5 h-3.5" />
      </Button>

      {/* Modals */}
      <PinToDashboardModal
        isOpen={pinModalOpen}
        onClose={() => setPinModalOpen(false)}
        resultTitle={resultTitle}
        onPin={handlePin}
      />

      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        resultTitle={resultTitle}
        resultType="chart"
      />

      <FollowUpModal
        isOpen={followUpModalOpen}
        onClose={() => setFollowUpModalOpen(false)}
        resultTitle={resultTitle}
        onAskFollowup={handleFollowup}
      />

      <MoreOptionsMenu
        isOpen={moreMenuOpen}
        onClose={() => setMoreMenuOpen(false)}
        resultId={resultId}
        resultTitle={resultTitle}
        onAction={handleMoreAction}
        buttonRef={moreButtonRef as React.RefObject<HTMLButtonElement>}
      />
    </>
  );
}