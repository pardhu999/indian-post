import React, { useState, useRef, useEffect } from 'react';
import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import { 
  MessageCircle, 
  Send, 
  BookOpen, 
  Database,
  FileText,
  CheckCircle,
  Settings,
  Download,
  Upload,
  RefreshCw,
  Copy,
  Trash2,
  MoreVertical,
  Plus,
  Search,
  Filter,
  TrendingUp,
  BarChart3,
  Users,
  Clock,
  Zap,
  Brain,
  ChevronDown,
  FileSearch,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  History,
  Share2,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  Eye,
  Play,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  sources?: Array<{ name: string; confidence: number; url?: string }>;
  timestamp: string;
  rating?: 'helpful' | 'not-helpful';
  bookmarked?: boolean;
}

interface KnowledgeSource {
  name: string;
  icon: any;
  records: string;
  status: 'active' | 'syncing' | 'error';
  lastSync?: string;
  size?: string;
}

const initialKnowledgeSources: KnowledgeSource[] = [
  { name: 'Mail Operations Manual', icon: BookOpen, records: '1,245', status: 'active', lastSync: '2 mins ago', size: '24.5 MB' },
  { name: 'Service Guidelines', icon: FileText, records: '856', status: 'active', lastSync: '5 mins ago', size: '18.2 MB' },
  { name: 'Policy Documents', icon: Database, records: '432', status: 'active', lastSync: '10 mins ago', size: '12.8 MB' },
  { name: 'Training Materials', icon: BookOpen, records: '678', status: 'active', lastSync: '15 mins ago', size: '32.1 MB' },
];

const suggestedQuestions = [
  'What is the complaint resolution process?',
  'Show delivery SLA for priority mail',
  'Explain banking transaction limits',
  'How to handle RTI requests?',
  'What are the fraud detection policies?',
  'How to process international shipments?',
];

export function RAGConsole() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I can help you search across all India Post knowledge bases. Ask me anything about operations, policies, or procedures.',
      timestamp: new Date().toLocaleTimeString(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [knowledgeSources, setKnowledgeSources] = useState<KnowledgeSource[]>(initialKnowledgeSources);
  const [showSourceDialog, setShowSourceDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showHistoryDialog, setShowHistoryDialog] = useState(false);
  const [selectedSource, setSelectedSource] = useState<KnowledgeSource | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'syncing' | 'error'>('all');
  const [modelSettings, setModelSettings] = useState({
    temperature: '0.7',
    maxTokens: '2048',
    topP: '0.9',
    model: 'gpt-4'
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [stats, setStats] = useState({
    totalQueries: 1248,
    avgResponseTime: 1.2,
    accuracy: 96.5,
    knowledgeBases: 4
  });
  const [isChatExpanded, setIsChatExpanded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<number | null>(null);

  const chatHistory = [
    { id: 1, date: 'Today, 2:30 PM', query: 'What is the complaint resolution process?', responses: 3 },
    { id: 2, date: 'Today, 11:45 AM', query: 'Show delivery SLA for priority mail', responses: 2 },
    { id: 3, date: 'Yesterday, 4:20 PM', query: 'Explain banking transaction limits', responses: 4 },
    { id: 4, date: 'Yesterday, 10:15 AM', query: 'How to handle RTI requests?', responses: 2 },
    { id: 5, date: 'Dec 14, 3:15 PM', query: 'International shipment processing', responses: 5 },
    { id: 6, date: 'Dec 14, 9:30 AM', query: 'Fraud detection policies', responses: 3 },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) {
      toast.error('Please enter a question');
      return;
    }

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);
    setStats({ ...stats, totalQueries: stats.totalQueries + 1 });

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: generateResponse(input),
        sources: [
          { name: 'Mail Operations Manual', confidence: 96, url: '#manual' },
          { name: 'Service Guidelines 2024', confidence: 92, url: '#guidelines' },
          { name: 'Departmental Circular DB', confidence: 88, url: '#circulars' },
        ],
        timestamp: new Date().toLocaleTimeString(),
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      toast.success('Response generated successfully');
    }, 1500);
  };

  const generateResponse = (query: string) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('complaint')) {
      return 'The complaint resolution process requires initial categorization, severity assessment, and automated routing to the appropriate team. Average resolution time is 48 hours. All complaints are logged in the centralized system with unique tracking IDs.';
    } else if (lowerQuery.includes('delivery') || lowerQuery.includes('sla')) {
      return 'Priority mail SLA: Domestic - 24-48 hours, International - 3-7 days. Express delivery - Same day within city, Next day intercity. All deliveries are tracked in real-time with automatic notifications.';
    } else if (lowerQuery.includes('banking') || lowerQuery.includes('transaction')) {
      return 'Banking transaction limits: Individual - ₹2 lakh per day, Business - ₹10 lakh per day. All transactions above ₹50,000 require additional verification. NEFT/RTGS available 24/7 with instant confirmation.';
    } else if (lowerQuery.includes('rti')) {
      return 'RTI requests must be processed within 30 days. Applications should be submitted via the official portal or in person at designated offices. Public Information Officers are responsible for timely responses.';
    } else if (lowerQuery.includes('fraud')) {
      return 'Fraud detection uses AI-powered algorithms monitoring transactions in real-time. Suspicious activities trigger automatic alerts. All staff must complete quarterly fraud awareness training.';
    } else if (lowerQuery.includes('international') || lowerQuery.includes('shipment')) {
      return 'International shipments require customs declaration forms, proper packaging, and prohibited items check. Processing time: 2-3 business days. Track using international tracking number.';
    } else {
      return `Based on the departmental knowledge base: I found relevant information about "${query}". This data is current as of the latest sync and has been verified across multiple sources.`;
    }
  };

  const handleQuestionClick = (question: string) => {
    setInput(question);
    toast.info('Question loaded - click Send to submit');
  };

  const handleSourceClick = (source: KnowledgeSource) => {
    setSelectedSource(source);
    setShowSourceDialog(true);
  };

  const handleRefreshSource = (sourceName: string) => {
    setKnowledgeSources(knowledgeSources.map(s => 
      s.name === sourceName ? { ...s, status: 'syncing' as const } : s
    ));
    toast.loading(`Syncing ${sourceName}...`, { duration: 2000 });
    
    setTimeout(() => {
      setKnowledgeSources(knowledgeSources.map(s => 
        s.name === sourceName ? { ...s, status: 'active' as const, lastSync: 'Just now' } : s
      ));
      toast.success(`${sourceName} synced successfully`);
    }, 2000);
  };

  const handleRefreshAll = () => {
    setKnowledgeSources(knowledgeSources.map(s => ({ ...s, status: 'syncing' as const })));
    toast.loading('Syncing all knowledge sources...', { duration: 3000 });
    
    setTimeout(() => {
      setKnowledgeSources(knowledgeSources.map(s => ({ ...s, status: 'active' as const, lastSync: 'Just now' })));
      toast.success('All sources synced successfully');
    }, 3000);
  };

  const handleCopyMessage = (content: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = content;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('Message copied to clipboard');
    } catch (err) {
      toast.error('Failed to copy message');
    }
    document.body.removeChild(textArea);
  };

  const handleDeleteMessage = (messageId: number) => {
    setMessages(messages.filter(m => m.id !== messageId));
    toast.success('Message deleted');
  };

  const handleRateMessage = (messageId: number, rating: 'helpful' | 'not-helpful') => {
    setMessages(messages.map(m => 
      m.id === messageId ? { ...m, rating } : m
    ));
    toast.success(rating === 'helpful' ? 'Thanks for your feedback!' : 'Feedback noted, we\'ll improve');
  };

  const handleBookmarkMessage = (messageId: number) => {
    setMessages(messages.map(m => 
      m.id === messageId ? { ...m, bookmarked: !m.bookmarked } : m
    ));
    const message = messages.find(m => m.id === messageId);
    toast.success(message?.bookmarked ? 'Bookmark removed' : 'Message bookmarked');
  };

  const handleShareMessage = (content: string) => {
    toast.success('Share link copied to clipboard');
  };

  const handleClearChat = () => {
    setMessages([{
      id: 1,
      type: 'ai',
      content: 'Chat cleared. How can I help you today?',
      timestamp: new Date().toLocaleTimeString(),
    }]);
    toast.success('Chat history cleared');
  };

  const handleExportChat = () => {
    setShowExportDialog(true);
  };

  const handleExportConfirm = (format: string) => {
    toast.loading(`Exporting chat as ${format}...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Chat exported as ${format}! Downloading...`);
      setShowExportDialog(false);
    }, 1500);
  };

  const handleViewHistory = () => {
    setShowHistoryDialog(true);
  };

  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully');
    setShowSettingsDialog(false);
  };

  const handleSourceLink = (url?: string) => {
    if (url) {
      toast.info('Opening source document...');
    }
  };

  const handleAddSource = () => {
    toast.info('Opening knowledge source manager...');
  };

  const handleUploadDocuments = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(false);
    toast.info(`File selected: ${file.name}`);
    // Reset the input so the same file can be selected again if needed
    event.target.value = '';
  };

  const handleSearchSources = (query: string) => {
    setSearchQuery(query);
    if (query) {
      toast.info(`Searching for: ${query}`);
    }
  };

  const filteredSources = knowledgeSources.filter(source => {
    const matchesSearch = source.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || source.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Stats click handlers
  const handleTotalQueriesClick = () => {
    toast.info('Showing detailed query analytics...');
  };

  const handleResponseTimeClick = () => {
    toast.info('Showing response time metrics...');
  };

  const handleAccuracyClick = () => {
    toast.info('Showing accuracy breakdown...');
  };

  const handleKnowledgeBasesClick = () => {
    toast.info('Managing knowledge base connections...');
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      {/* Hidden file input for document upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={handleFileChange}
      />
      <PageHeader
        title="Unified RAG Console"
        subtitle="Conversational AI interface for querying organizational knowledge"
        icon={MessageCircle}
        actions={
          <>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleViewHistory}
            >
              <History className="w-4 h-4" />
              History
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleRefreshAll}
            >
              <RefreshCw className="w-4 h-4" />
              Sync All
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleExportChat}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Chat
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleClearChat}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Chat
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSettings}>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleTotalQueriesClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Total Queries</span>
            <MessageCircle className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.totalQueries.toLocaleString()}</p>
          <p className="text-sm text-[#5C5F62]">This month</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleResponseTimeClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Avg Response Time</span>
            <Clock className="w-5 h-5 text-[#1976D2]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.avgResponseTime}s</p>
          <p className="text-sm text-[#2E7D32]">-15% faster</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleAccuracyClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Accuracy</span>
            <TrendingUp className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.accuracy}%</p>
          <p className="text-sm text-[#2E7D32]">High confidence</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleKnowledgeBasesClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Knowledge Bases</span>
            <Database className="w-5 h-5 text-[#F5C518]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.knowledgeBases}</p>
          <p className="text-sm text-[#5C5F62]">Active sources</p>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Knowledge Sources Section */}
        <Card className="col-span-12 p-6 bg-white rounded-xl shadow-sm border-none mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-[#C21807]" />
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">Knowledge Sources</h3>
            </div>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search sources..."
                value={searchQuery}
                onChange={(e) => handleSearchSources(e.target.value)}
                className="h-9 w-64"
              />
              <Select value={filterStatus} onValueChange={(v: any) => setFilterStatus(v)}>
                <SelectTrigger className="h-9 w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="syncing">Syncing</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddSource}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Source
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleUploadDocuments}
                className="gap-2"
                disabled={isUploading}
              >
                <Upload className="w-4 h-4" />
                {isUploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {filteredSources.map((source, idx) => {
              const Icon = source.icon;
              return (
                <div 
                  key={idx} 
                  className="group flex flex-col gap-3 p-4 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg transition-colors cursor-pointer"
                  onClick={() => handleSourceClick(source)}
                >
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#C21807]" />
                    </div>
                    <div className="flex items-center gap-2">
                      {source.status === 'active' && <CheckCircle className="w-4 h-4 text-[#2E7D32]" />}
                      {source.status === 'syncing' && <RefreshCw className="w-4 h-4 text-[#1976D2] animate-spin" />}
                      {source.status === 'error' && <XCircle className="w-4 h-4 text-[#D32F2F]" />}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRefreshSource(source.name);
                        }}
                      >
                        <RefreshCw className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A] mb-1">{source.name}</p>
                    <p className="text-xs text-[#5C5F62]">{source.records} documents • {source.size}</p>
                    <p className="text-xs text-[#5C5F62] mt-1">Last sync: {source.lastSync}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* AI Assistant Section with Integrated History */}
        <Card className="col-span-12 bg-white rounded-xl shadow-sm border-none">
          <div className="p-4 border-b border-[#E0E3E6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#C21807]" />
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">AI Assistant</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsChatExpanded(!isChatExpanded);
                toast.info(isChatExpanded ? 'History shown' : 'History hidden');
              }}
              className="gap-2"
              title={isChatExpanded ? 'Show history' : 'Hide history'}
            >
              {isChatExpanded ? (
                <>
                  <History className="w-4 h-4" />
                  Show History
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4" />
                  Hide History
                </>
              )}
            </Button>
          </div>

          {/* Main chat layout */}
          {/* Increased height so the chat area is more prominent and fully visible */}
          <div className="flex h-[calc(100vh-420px)] min-h-[420px]">
            {/* History Sidebar */}
            {!isChatExpanded && (
              <div className="w-64 border-r border-[#E0E3E6] p-4 overflow-y-auto">
                <div className="flex items-center gap-2 mb-4">
                  <History className="w-4 h-4 text-[#C21807]" />
                  <h4 className="text-sm font-semibold text-[#1A1A1A]">Chat History</h4>
                </div>
                <div className="space-y-2">
                  {chatHistory.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedHistoryItem(item.id);
                        toast.info(`Loading chat: ${item.query}`);
                      }}
                      className={`w-full text-left p-3 rounded-lg text-xs transition-colors ${
                        selectedHistoryItem === item.id
                          ? 'bg-[#C21807]/10 border border-[#C21807]'
                          : 'bg-[#F5F7FA] hover:bg-[#E0E3E6]'
                      }`}
                    >
                      <p className="text-[#1A1A1A] font-medium mb-1 line-clamp-2">{item.query}</p>
                      <p className="text-[#5C5F62] text-[10px] mb-1">{item.date}</p>
                      <Badge variant="outline" className="text-[10px] h-4 px-1">
                        {item.responses} replies
                      </Badge>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Messages */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                      <div className="group relative">
                        <div
                          className={`p-4 rounded-xl ${
                            message.type === 'user'
                              ? 'bg-gradient-to-r from-[#C21807] to-[#F5C518] text-white'
                              : 'bg-[#F5F7FA] text-[#1A1A1A]'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        
                        {/* Message Actions */}
                        {message.type === 'ai' && (
                          <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2"
                              onClick={() => handleCopyMessage(message.content)}
                            >
                              <Copy className="w-3 h-3 mr-1" />
                              Copy
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2"
                              onClick={() => handleBookmarkMessage(message.id)}
                            >
                              <Bookmark className={`w-3 h-3 mr-1 ${message.bookmarked ? 'fill-current' : ''}`} />
                              {message.bookmarked ? 'Saved' : 'Save'}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2"
                              onClick={() => handleShareMessage(message.content)}
                            >
                              <Share2 className="w-3 h-3 mr-1" />
                              Share
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`h-7 px-2 ${message.rating === 'helpful' ? 'text-green-600' : ''}`}
                              onClick={() => handleRateMessage(message.id, 'helpful')}
                            >
                              <ThumbsUp className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`h-7 px-2 ${message.rating === 'not-helpful' ? 'text-red-600' : ''}`}
                              onClick={() => handleRateMessage(message.id, 'not-helpful')}
                            >
                              <ThumbsDown className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      {message.sources && (
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-[#5C5F62] mb-1 flex items-center gap-1">
                            <FileSearch className="w-3 h-3" />
                            Sources:
                          </p>
                          {message.sources.map((source, idx) => (
                            <div key={idx} className="group/source">
                              <div className="flex items-center gap-2 text-xs">
                                <div className="flex-1 bg-[#E0E3E6] rounded-full h-1.5">
                                  <div
                                    className="bg-[#2E7D32] h-1.5 rounded-full transition-all"
                                    style={{ width: `${source.confidence}%` }}
                                  />
                                </div>
                                <button
                                  className="text-[#5C5F62] hover:text-[#C21807] min-w-fit flex items-center gap-1"
                                  onClick={() => handleSourceLink(source.url)}
                                >
                                  {source.name} ({source.confidence}%)
                                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/source:opacity-100" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <p className="text-xs text-[#A0A3A6] mt-1">{message.timestamp}</p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%]">
                      <div className="p-4 rounded-xl bg-[#F5F7FA] text-[#1A1A1A]">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-[#C21807] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 bg-[#C21807] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 bg-[#C21807] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className="text-xs text-[#5C5F62]">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-[#E0E3E6]">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about policies, procedures, or operations..."
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleSend} 
                    className="bg-[#C21807] hover:bg-[#A11505]"
                    disabled={isTyping}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Source Details Dialog */}
      <Dialog open={showSourceDialog} onOpenChange={setShowSourceDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Knowledge Source Details</DialogTitle>
            <DialogDescription>
              {selectedSource?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Documents</p>
                <p className="text-lg font-semibold text-[#1A1A1A]">{selectedSource?.records}</p>
              </div>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Size</p>
                <p className="text-lg font-semibold text-[#1A1A1A]">{selectedSource?.size}</p>
              </div>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Last Sync</p>
                <p className="text-sm text-[#1A1A1A]">{selectedSource?.lastSync}</p>
              </div>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Status</p>
                <Badge className={
                  selectedSource?.status === 'active' ? 'bg-green-100 text-green-700' :
                  selectedSource?.status === 'syncing' ? 'bg-blue-100 text-blue-700' :
                  'bg-red-100 text-red-700'
                }>
                  {selectedSource?.status}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowSourceDialog(false)} className="flex-1">
              Close
            </Button>
            <Button 
              onClick={() => {
                if (selectedSource) {
                  handleRefreshSource(selectedSource.name);
                  setShowSourceDialog(false);
                }
              }}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>RAG Console Settings</DialogTitle>
            <DialogDescription>
              Configure AI model parameters
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Model</Label>
              <Select value={modelSettings.model} onValueChange={(v) => setModelSettings({ ...modelSettings, model: v })}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4">GPT-4</SelectItem>
                  <SelectItem value="gpt-3.5">GPT-3.5</SelectItem>
                  <SelectItem value="claude">Claude</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Temperature: {modelSettings.temperature}</Label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={modelSettings.temperature}
                onChange={(e) => setModelSettings({ ...modelSettings, temperature: e.target.value })}
                className="w-full mt-2"
              />
            </div>
            <div>
              <Label>Max Tokens</Label>
              <Input
                value={modelSettings.maxTokens}
                onChange={(e) => setModelSettings({ ...modelSettings, maxTokens: e.target.value })}
                className="mt-2"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowSettingsDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSaveSettings} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              Save Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Export Chat History</DialogTitle>
            <DialogDescription>
              Choose export format
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {['PDF', 'Text', 'JSON', 'Markdown'].map((format) => (
              <Button
                key={format}
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleExportConfirm(format)}
              >
                <Download className="w-4 h-4 mr-2" />
                Export as {format}
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={() => setShowExportDialog(false)} className="w-full">
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={showHistoryDialog} onOpenChange={setShowHistoryDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chat History</DialogTitle>
            <DialogDescription>
              Previous conversations
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4 max-h-96 overflow-y-auto">
            {chatHistory.map((item, idx) => (
              <div key={idx} className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] cursor-pointer transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-[#1A1A1A]">{item.query}</p>
                  <Badge variant="outline">{item.responses} replies</Badge>
                </div>
                <p className="text-xs text-[#5C5F62]">{item.date}</p>
              </div>
            ))}
          </div>
          <Button onClick={() => setShowHistoryDialog(false)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}