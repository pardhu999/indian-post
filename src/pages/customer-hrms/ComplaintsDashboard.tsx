import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { StatusBadge } from '../../components/ip2/StatusBadge';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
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
  MessageSquare, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Send,
  RotateCcw,
  TrendingDown,
  Sparkles,
  FileText,
  Copy,
  Trash2,
  Settings,
  ArrowUpRight,
  Mail,
  Phone,
  User,
  MapPin,
  Calendar,
  Flag,
  MessageCircle,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  Activity
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useState } from 'react';
import { toast } from 'sonner';

const initialSentimentTrend = [
  { date: 'Jan 1', positive: 70, neutral: 20, negative: 10 },
  { date: 'Jan 8', positive: 72, neutral: 18, negative: 10 },
  { date: 'Jan 15', positive: 75, neutral: 17, negative: 8 },
  { date: 'Jan 22', positive: 78, neutral: 15, negative: 7 },
  { date: 'Jan 29', positive: 80, neutral: 14, negative: 6 },
];

const complaintsByType = [
  { name: 'Delivery Delay', value: 435, color: '#C21807' },
  { name: 'Lost Package', value: 278, color: '#F5C518' },
  { name: 'Damaged Item', value: 156, color: '#1976D2' },
  { name: 'Service Quality', value: 189, color: '#2E7D32' },
  { name: 'Other', value: 190, color: '#9C27B0' },
];

interface Complaint {
  id: string;
  type: string;
  status: 'resolved' | 'pending' | 'escalated';
  sentiment: 'positive' | 'neutral' | 'negative';
  region: string;
  time: string;
  aiAction: string;
  customer?: string;
  description?: string;
  priority?: string;
}

const initialComplaints: Complaint[] = [
  { 
    id: 'CMP-2024-001', 
    type: 'Delivery Delay', 
    status: 'resolved', 
    sentiment: 'negative',
    region: 'North Zone',
    time: '2 hours ago',
    aiAction: 'Auto-resolved with tracking update',
    customer: 'Rajesh Kumar',
    description: 'Package delayed by 3 days without notification',
    priority: 'Medium'
  },
  { 
    id: 'CMP-2024-002', 
    type: 'Lost Package', 
    status: 'pending', 
    sentiment: 'negative',
    region: 'South Zone',
    time: '3 hours ago',
    aiAction: 'Escalated to regional office',
    customer: 'Priya Sharma',
    description: 'Registered parcel not received after 10 days',
    priority: 'High'
  },
  { 
    id: 'CMP-2024-003', 
    type: 'Service Quality', 
    status: 'resolved', 
    sentiment: 'neutral',
    region: 'East Zone',
    time: '5 hours ago',
    aiAction: 'Auto-resolved with apology',
    customer: 'Amit Patel',
    description: 'Staff was rude during interaction',
    priority: 'Low'
  },
  { 
    id: 'CMP-2024-004', 
    type: 'Damaged Item', 
    status: 'pending', 
    sentiment: 'negative',
    region: 'West Zone',
    time: '6 hours ago',
    aiAction: 'Awaiting inspection',
    customer: 'Sunita Verma',
    description: 'Package received with visible damage',
    priority: 'High'
  },
];

export function ComplaintsDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [sentimentTrend, setSentimentTrend] = useState(initialSentimentTrend);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showEscalateDialog, setShowEscalateDialog] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterRegion, setFilterRegion] = useState<string>('all');
  const [filterSentiment, setFilterSentiment] = useState<string>('all');
  const [escalationReason, setEscalationReason] = useState('');
  const [escalationNotes, setEscalationNotes] = useState('');
  const [showStatsDetail, setShowStatsDetail] = useState<string | null>(null);

  // KPI values
  const [stats, setStats] = useState({
    total: 1248,
    autoResolved: 1124,
    pending: 87,
    escalated: 37
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing complaint data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      // Simulate data update
      setStats({
        total: stats.total + Math.floor(Math.random() * 10),
        autoResolved: stats.autoResolved + Math.floor(Math.random() * 5),
        pending: stats.pending + Math.floor(Math.random() * 3) - 1,
        escalated: stats.escalated + Math.floor(Math.random() * 2) - 1
      });
      toast.success('Data refreshed successfully!');
    }, 1500);
  };

  const handleFilter = () => {
    setShowFilterDialog(true);
  };

  const handleApplyFilters = () => {
    let filtered = [...initialComplaints];
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(c => c.status === filterStatus);
    }
    if (filterRegion !== 'all') {
      filtered = filtered.filter(c => c.region === filterRegion);
    }
    if (filterSentiment !== 'all') {
      filtered = filtered.filter(c => c.sentiment === filterSentiment);
    }
    
    setComplaints(filtered);
    setShowFilterDialog(false);
    toast.success(`Showing ${filtered.length} complaints`);
  };

  const handleClearFilters = () => {
    setFilterStatus('all');
    setFilterRegion('all');
    setFilterSentiment('all');
    setComplaints(initialComplaints);
    toast.info('Filters cleared');
  };

  const handleExport = () => {
    const formats = ['PDF', 'Excel', 'CSV'];
    const format = formats[Math.floor(Math.random() * formats.length)];
    toast.loading(`Exporting complaint data as ${format}...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Report exported as ${format}! Downloading...`);
    }, 1500);
  };

  const handleViewDetails = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setShowDetailsDialog(true);
  };

  const handleReopen = (complaint: Complaint) => {
    toast.loading('Reopening complaint...', { duration: 1000 });
    setTimeout(() => {
      const updated = complaints.map(c => 
        c.id === complaint.id ? { ...c, status: 'pending' as const } : c
      );
      setComplaints(updated);
      toast.success(`Complaint ${complaint.id} reopened`);
    }, 1000);
  };

  const handleEscalate = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setEscalationReason('');
    setEscalationNotes('');
    setShowEscalateDialog(true);
  };

  const handleEscalateConfirm = () => {
    if (!escalationReason.trim()) {
      toast.error('Please select an escalation reason');
      return;
    }
    
    toast.loading('Escalating complaint...', { duration: 1000 });
    setTimeout(() => {
      const updated = complaints.map(c => 
        c.id === selectedComplaint?.id ? { ...c, status: 'escalated' as const } : c
      );
      setComplaints(updated);
      setStats({ ...stats, pending: stats.pending - 1, escalated: stats.escalated + 1 });
      setShowEscalateDialog(false);
      toast.success(`Complaint ${selectedComplaint?.id} escalated successfully`);
    }, 1000);
  };

  const handleAutoResolve = (complaint: Complaint) => {
    toast.loading('AI resolving complaint...', { duration: 1500 });
    setTimeout(() => {
      const updated = complaints.map(c => 
        c.id === complaint.id ? { ...c, status: 'resolved' as const, aiAction: 'Auto-resolved by AI' } : c
      );
      setComplaints(updated);
      setStats({ ...stats, pending: stats.pending - 1, autoResolved: stats.autoResolved + 1 });
      toast.success(`Complaint ${complaint.id} auto-resolved by AI`);
    }, 1500);
  };

  const handleDeleteComplaint = (complaint: Complaint) => {
    toast.loading('Deleting complaint...', { duration: 1000 });
    setTimeout(() => {
      setComplaints(complaints.filter(c => c.id !== complaint.id));
      toast.success(`Complaint ${complaint.id} deleted`);
    }, 1000);
  };

  const handleCopyComplaintId = (id: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = id;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success(`Complaint ID ${id} copied to clipboard`);
    } catch (err) {
      toast.error('Failed to copy ID');
    }
    document.body.removeChild(textArea);
  };

  const handleSendEmail = (complaint: Complaint) => {
    toast.loading('Opening email client...', { duration: 1000 });
    setTimeout(() => {
      toast.success(`Email draft created for ${complaint.customer}`);
    }, 1000);
  };

  const handleCallCustomer = (complaint: Complaint) => {
    toast.info(`Initiating call to ${complaint.customer}...`);
  };

  // KPI Card click handlers
  const handleTotalComplaintsClick = () => {
    setShowStatsDetail('total');
  };

  const handleAutoResolvedClick = () => {
    setShowStatsDetail('autoResolved');
  };

  const handlePendingClick = () => {
    setShowStatsDetail('pending');
  };

  const handleEscalatedClick = () => {
    setShowStatsDetail('escalated');
  };

  const handleChartLegendClick = (type: string) => {
    toast.info(`Filtering by ${type} complaints...`);
  };

  const handleSentimentLegendClick = (sentiment: string) => {
    setFilterSentiment(sentiment.toLowerCase());
    handleApplyFilters();
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Complaint Resolver Dashboard"
        subtitle="AI-driven complaint management and sentiment analysis"
        icon={MessageSquare}
        actions={
          <>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleFilter}
            >
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleExport}
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
          </>
        }
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleTotalComplaintsClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Total Complaints</span>
            <MessageSquare className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.total.toLocaleString()}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-[#5C5F62]">This month</p>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-6 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                handleTotalComplaintsClick();
              }}
            >
              <ArrowUpRight className="w-3 h-3" />
            </Button>
          </div>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleAutoResolvedClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Auto-Resolved</span>
            <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.autoResolved.toLocaleString()}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-[#2E7D32]">
              {Math.round((stats.autoResolved / stats.total) * 100)}% success rate
            </p>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-6 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                handleAutoResolvedClick();
              }}
            >
              <ArrowUpRight className="w-3 h-3" />
            </Button>
          </div>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handlePendingClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Pending Action</span>
            <Clock className="w-5 h-5 text-[#FBC02D]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.pending}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-[#FBC02D]">Requires attention</p>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-6 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                handlePendingClick();
              }}
            >
              <ArrowUpRight className="w-3 h-3" />
            </Button>
          </div>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleEscalatedClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Escalated</span>
            <AlertCircle className="w-5 h-5 text-[#D32F2F]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.escalated}</p>
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-[#D32F2F]">High priority</p>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-6 text-xs"
              onClick={(e) => {
                e.stopPropagation();
                handleEscalatedClick();
              }}
            >
              <ArrowUpRight className="w-3 h-3" />
            </Button>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sentiment Trend */}
        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Sentiment Trend Analysis</h3>
              <p className="text-sm text-[#5C5F62] mt-1">Customer satisfaction over time</p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => toast.info('Downloading chart as image...')}
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sentimentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
              <XAxis dataKey="date" stroke="#5C5F62" />
              <YAxis stroke="#5C5F62" />
              <Tooltip />
              <Line type="monotone" dataKey="positive" stroke="#2E7D32" strokeWidth={3} dot={{ fill: '#2E7D32' }} />
              <Line type="monotone" dataKey="neutral" stroke="#1976D2" strokeWidth={2} dot={{ fill: '#1976D2' }} />
              <Line type="monotone" dataKey="negative" stroke="#D32F2F" strokeWidth={2} dot={{ fill: '#D32F2F' }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-4 text-sm">
            <button
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
              onClick={() => handleSentimentLegendClick('positive')}
            >
              <div className="w-3 h-3 rounded-full bg-[#2E7D32]"></div>
              <span className="text-[#5C5F62]">Positive (80%)</span>
            </button>
            <button
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
              onClick={() => handleSentimentLegendClick('neutral')}
            >
              <div className="w-3 h-3 rounded-full bg-[#1976D2]"></div>
              <span className="text-[#5C5F62]">Neutral (14%)</span>
            </button>
            <button
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
              onClick={() => handleSentimentLegendClick('negative')}
            >
              <div className="w-3 h-3 rounded-full bg-[#D32F2F]"></div>
              <span className="text-[#5C5F62]">Negative (6%)</span>
            </button>
          </div>
        </Card>

        {/* Complaints by Type */}
        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Complaints by Type</h3>
              <p className="text-sm text-[#5C5F62] mt-1">Distribution analysis</p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => toast.info('Downloading chart as image...')}
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={complaintsByType}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {complaintsByType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
            {complaintsByType.map((type) => (
              <button
                key={type.name}
                className="flex items-center gap-2 hover:opacity-70 transition-opacity text-left"
                onClick={() => handleChartLegendClick(type.name)}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }}></div>
                <span className="text-[#5C5F62]">{type.name}: {type.value}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Complaints Table */}
      <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-[20px] font-medium text-[#1A1A1A]">Recent Complaints</h3>
            <p className="text-sm text-[#5C5F62] mt-1">Latest customer feedback</p>
          </div>
          <Badge className="bg-[#C21807]/10 text-[#C21807]">
            {complaints.length} Items
          </Badge>
        </div>
        <div className="space-y-3">
          {complaints.map((complaint) => (
            <div 
              key={complaint.id} 
              className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <button
                    className="font-mono text-sm font-medium text-[#1A1A1A] hover:text-[#C21807] transition-colors"
                    onClick={() => handleCopyComplaintId(complaint.id)}
                    title="Click to copy"
                  >
                    {complaint.id}
                  </button>
                  <StatusBadge 
                    status={complaint.status === 'resolved' ? 'success' : complaint.status === 'escalated' ? 'error' : 'pending'} 
                    label={complaint.status}
                  />
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    complaint.sentiment === 'negative' 
                      ? 'bg-[#D32F2F]/10 text-[#D32F2F]' 
                      : complaint.sentiment === 'positive'
                      ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                      : 'bg-[#1976D2]/10 text-[#1976D2]'
                  }`}>
                    {complaint.sentiment}
                  </span>
                  {complaint.priority && (
                    <Badge 
                      variant="outline"
                      className={`text-xs ${
                        complaint.priority === 'High' ? 'border-red-500 text-red-600' : 
                        complaint.priority === 'Medium' ? 'border-yellow-500 text-yellow-600' : 
                        'border-gray-500 text-gray-600'
                      }`}
                    >
                      {complaint.priority}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {complaint.status === 'resolved' && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleReopen(complaint)}
                      title="Reopen complaint"
                    >
                      <RotateCcw className="w-3 h-3 mr-1" />
                      Reopen
                    </Button>
                  )}
                  {complaint.status === 'pending' && (
                    <>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleAutoResolve(complaint)}
                        title="Auto-resolve with AI"
                        className="bg-[#2E7D32]/10 hover:bg-[#2E7D32]/20 text-[#2E7D32] border-[#2E7D32]"
                      >
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Resolve
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEscalate(complaint)}
                        title="Escalate to higher authority"
                      >
                        <Flag className="w-3 h-3 mr-1" />
                        Escalate
                      </Button>
                    </>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleSendEmail(complaint)}
                    title="Send email"
                  >
                    <Mail className="w-3 h-3" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleCallCustomer(complaint)}
                    title="Call customer"
                  >
                    <Phone className="w-3 h-3" />
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-[#C21807] hover:bg-[#A11505]"
                    onClick={() => handleViewDetails(complaint)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 hover:bg-red-50"
                    onClick={() => handleDeleteComplaint(complaint)}
                    title="Delete complaint"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-[#5C5F62] mb-1">Type</p>
                  <p className="text-[#1A1A1A] font-medium">{complaint.type}</p>
                </div>
                <div>
                  <p className="text-[#5C5F62] mb-1">Region</p>
                  <p className="text-[#1A1A1A]">{complaint.region}</p>
                </div>
                <div>
                  <p className="text-[#5C5F62] mb-1">Time</p>
                  <p className="text-[#1A1A1A]">{complaint.time}</p>
                </div>
                <div>
                  <p className="text-[#5C5F62] mb-1">AI Action</p>
                  <p className="text-[#1A1A1A]">{complaint.aiAction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Filter Dialog */}
      <Dialog open={showFilterDialog} onOpenChange={setShowFilterDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Filter Complaints</DialogTitle>
            <DialogDescription>
              Refine your complaint view
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Region</Label>
              <Select value={filterRegion} onValueChange={setFilterRegion}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="North Zone">North Zone</SelectItem>
                  <SelectItem value="South Zone">South Zone</SelectItem>
                  <SelectItem value="East Zone">East Zone</SelectItem>
                  <SelectItem value="West Zone">West Zone</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Sentiment</Label>
              <Select value={filterSentiment} onValueChange={setFilterSentiment}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sentiments</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleClearFilters} className="flex-1">
              Clear
            </Button>
            <Button onClick={handleApplyFilters} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              Apply Filters
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#C21807]" />
              Complaint Details
            </DialogTitle>
            <DialogDescription>
              Complete information about {selectedComplaint?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Customer</span>
                </div>
                <p className="font-medium text-[#1A1A1A]">{selectedComplaint?.customer}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Region</span>
                </div>
                <p className="font-medium text-[#1A1A1A]">{selectedComplaint?.region}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Submitted</span>
                </div>
                <p className="font-medium text-[#1A1A1A]">{selectedComplaint?.time}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Flag className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Priority</span>
                </div>
                <Badge 
                  className={
                    selectedComplaint?.priority === 'High' ? 'bg-red-100 text-red-700' :
                    selectedComplaint?.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }
                >
                  {selectedComplaint?.priority}
                </Badge>
              </div>
            </div>

            <div className="p-4 bg-[#F5F7FA] rounded-lg">
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Description</h4>
              <p className="text-sm text-[#5C5F62]">{selectedComplaint?.description}</p>
            </div>

            <div className="p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-lg">
              <div className="flex items-start gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#C21807]" />
                <h4 className="font-semibold text-[#1A1A1A]">AI Analysis</h4>
              </div>
              <p className="text-sm text-[#5C5F62]">{selectedComplaint?.aiAction}</p>
            </div>

            <div className="flex items-center gap-2">
              <StatusBadge 
                status={selectedComplaint?.status === 'resolved' ? 'success' : selectedComplaint?.status === 'escalated' ? 'error' : 'pending'} 
                label={selectedComplaint?.status || ''}
              />
              <span className={`text-xs px-2 py-1 rounded-full ${
                selectedComplaint?.sentiment === 'negative' 
                  ? 'bg-[#D32F2F]/10 text-[#D32F2F]' 
                  : selectedComplaint?.sentiment === 'positive'
                  ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                  : 'bg-[#1976D2]/10 text-[#1976D2]'
              }`}>
                {selectedComplaint?.sentiment}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowDetailsDialog(false)} className="flex-1">
              Close
            </Button>
            <Button 
              onClick={() => {
                if (selectedComplaint) {
                  handleSendEmail(selectedComplaint);
                }
              }}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              <Mail className="w-4 h-4 mr-2" />
              Contact Customer
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Escalate Dialog */}
      <Dialog open={showEscalateDialog} onOpenChange={setShowEscalateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Escalate Complaint</DialogTitle>
            <DialogDescription>
              Escalate {selectedComplaint?.id} to higher authority
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Escalation Reason</Label>
              <Select value={escalationReason} onValueChange={setEscalationReason}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="complex">Complex Issue</SelectItem>
                  <SelectItem value="urgent">Urgent Priority</SelectItem>
                  <SelectItem value="vip">VIP Customer</SelectItem>
                  <SelectItem value="legal">Legal Matter</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Additional Notes</Label>
              <Textarea
                value={escalationNotes}
                onChange={(e) => setEscalationNotes(e.target.value)}
                placeholder="Add any relevant details..."
                className="mt-2 min-h-[100px]"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowEscalateDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleEscalateConfirm} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              <Flag className="w-4 h-4 mr-2" />
              Escalate
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stats Detail Dialog */}
      <Dialog open={showStatsDetail !== null} onOpenChange={() => setShowStatsDetail(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {showStatsDetail === 'total' && 'Total Complaints'}
              {showStatsDetail === 'autoResolved' && 'Auto-Resolved Complaints'}
              {showStatsDetail === 'pending' && 'Pending Complaints'}
              {showStatsDetail === 'escalated' && 'Escalated Complaints'}
            </DialogTitle>
            <DialogDescription>
              Detailed breakdown and insights
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-[#F5F7FA] rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#5C5F62]">Current Month</span>
                <Badge className="bg-[#C21807]/10 text-[#C21807]">
                  {showStatsDetail === 'total' && stats.total}
                  {showStatsDetail === 'autoResolved' && stats.autoResolved}
                  {showStatsDetail === 'pending' && stats.pending}
                  {showStatsDetail === 'escalated' && stats.escalated}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                <span className="text-sm text-[#2E7D32]">+12% from last month</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Average per Day</p>
                <p className="text-lg font-semibold text-[#1A1A1A]">
                  {showStatsDetail === 'total' && Math.round(stats.total / 30)}
                  {showStatsDetail === 'autoResolved' && Math.round(stats.autoResolved / 30)}
                  {showStatsDetail === 'pending' && Math.round(stats.pending / 30)}
                  {showStatsDetail === 'escalated' && Math.round(stats.escalated / 30)}
                </p>
              </div>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <p className="text-xs text-[#5C5F62] mb-1">Peak Day</p>
                <p className="text-lg font-semibold text-[#1A1A1A]">Yesterday</p>
              </div>
            </div>
          </div>
          <Button onClick={() => setShowStatsDetail(null)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
