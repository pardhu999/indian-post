import { PageHeader } from '../../components/ip2/PageHeader';
import { KPICard } from '../../components/ip2/KPICard';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { StatusBadge } from '../../components/ip2/StatusBadge';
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
  AlertTriangle, 
  Shield, 
  TrendingDown, 
  Eye,
  Clock,
  MapPin,
  Search,
  Filter,
  Download,
  RefreshCw,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Info,
  TrendingUp,
  Activity,
  Users,
  FileText,
  Bell,
  Settings,
  Play,
  Pause,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Zap,
  Brain,
  AlertCircle,
  CheckCircle,
  Lock,
  Unlock,
  Send,
  Archive,
  Flag,
  UserCheck,
  Ban,
  Plus,
  ChevronDown,
  BarChart3,
  Sparkles,
  History,
  Share2,
  Copy,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, BarChart, Bar, LineChart, Line, Legend } from 'recharts';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

interface Alert {
  id: number;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  time: string;
  location: string;
  confidence: number;
  status: 'active' | 'investigating' | 'resolved' | 'dismissed';
  assignedTo?: string;
  category: string;
  details?: string;
}

const initialAnomalyData = [
  { x: 10, y: 20, severity: 'low', type: 'Transaction', id: 1 },
  { x: 25, y: 45, severity: 'high', type: 'Delivery', id: 2 },
  { x: 40, y: 30, severity: 'medium', type: 'Access', id: 3 },
  { x: 55, y: 65, severity: 'high', type: 'Transaction', id: 4 },
  { x: 70, y: 25, severity: 'low', type: 'Employee', id: 5 },
  { x: 85, y: 55, severity: 'medium', type: 'Transaction', id: 6 },
];

const initialAlerts: Alert[] = [
  {
    id: 1,
    title: 'Unusual Transaction Pattern',
    description: 'Multiple high-value transactions from Circle 12 outside business hours',
    severity: 'high',
    time: '15 minutes ago',
    location: 'Circle 12, North Zone',
    confidence: 94,
    status: 'active',
    category: 'Transaction',
    details: 'Detected 5 transactions totaling ₹2.5L between 11 PM - 2 AM. Average transaction value 50% higher than normal.'
  },
  {
    id: 2,
    title: 'Anomalous Delivery Route',
    description: 'Delivery agent deviated from optimized route multiple times',
    severity: 'medium',
    time: '1 hour ago',
    location: 'Circle 8, South Zone',
    confidence: 87,
    status: 'active',
    category: 'Delivery',
    details: 'Agent #DL-2845 deviated from route 4 times. Potential unauthorized stops detected.'
  },
  {
    id: 3,
    title: 'Irregular Access Attempt',
    description: 'Database access from unusual IP address',
    severity: 'high',
    time: '2 hours ago',
    location: 'System Network',
    confidence: 92,
    status: 'active',
    category: 'Access',
    details: 'Login attempt from IP: 192.168.45.23 (Not in whitelist). 3 failed attempts before success.'
  },
  {
    id: 4,
    title: 'Duplicate Record Entry',
    description: 'Same complaint submitted with different IDs',
    severity: 'low',
    time: '3 hours ago',
    location: 'Circle 15, East Zone',
    confidence: 78,
    status: 'active',
    category: 'Data',
    details: 'Same complaint text detected in records #CP-1234 and #CP-1289. Possible data entry error.'
  },
];

const trendData = [
  { month: 'Jan', detected: 45, resolved: 42, falsePositive: 3 },
  { month: 'Feb', detected: 52, resolved: 48, falsePositive: 4 },
  { month: 'Mar', detected: 38, resolved: 36, falsePositive: 2 },
  { month: 'Apr', detected: 61, resolved: 57, falsePositive: 4 },
  { month: 'May', detected: 49, resolved: 46, falsePositive: 3 },
  { month: 'Jun', detected: 43, resolved: 41, falsePositive: 2 },
];

const categoryData = [
  { name: 'Transaction', value: 45, color: '#C21807' },
  { name: 'Delivery', value: 28, color: '#1976D2' },
  { name: 'Access', value: 18, color: '#FBC02D' },
  { name: 'Data', value: 9, color: '#2E7D32' },
];

export function FraudDetection() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [anomalyData, setAnomalyData] = useState(initialAnomalyData);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showAlertDialog, setShowAlertDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [stats, setStats] = useState({
    activeAlerts: 7,
    resolvedToday: 23,
    detectionRate: 96,
    avgResponseTime: 12
  });
  const [investigationNotes, setInvestigationNotes] = useState('');
  const [assignee, setAssignee] = useState('');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#D32F2F';
      case 'medium': return '#FBC02D';
      case 'low': return '#1976D2';
      default: return '#5C5F62';
    }
  };

  // KPI Card Click Handlers
  const handleActiveAlertsClick = () => {
    setFilterStatus('active');
    toast.info('Showing active alerts');
  };

  const handleResolvedTodayClick = () => {
    setFilterStatus('resolved');
    toast.info('Showing resolved alerts');
  };

  const handleDetectionRateClick = () => {
    toast.info('Opening detection rate analytics...');
  };

  const handleResponseTimeClick = () => {
    toast.info('Opening response time breakdown...');
  };

  // Alert Action Handlers
  const handleInvestigate = (alert: Alert) => {
    setSelectedAlert(alert);
    setShowAlertDialog(true);
    setAlerts(alerts.map(a => 
      a.id === alert.id ? { ...a, status: 'investigating' as const } : a
    ));
    toast.info(`Investigating: ${alert.title}`);
  };

  const handleDismiss = (alertId: number) => {
    setAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, status: 'dismissed' as const } : a
    ));
    setStats({ ...stats, activeAlerts: stats.activeAlerts - 1 });
    toast.success('Alert dismissed');
  };

  const handleResolve = (alertId: number) => {
    setAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, status: 'resolved' as const } : a
    ));
    setStats({ 
      ...stats, 
      activeAlerts: stats.activeAlerts - 1,
      resolvedToday: stats.resolvedToday + 1
    });
    toast.success('Alert marked as resolved');
    setShowAlertDialog(false);
  };

  const handleEscalate = (alert: Alert) => {
    toast.success('Alert escalated to senior analyst');
  };

  const handleAssign = (alertId: number, assignee: string) => {
    setAlerts(alerts.map(a => 
      a.id === alertId ? { ...a, assignedTo: assignee } : a
    ));
    toast.success(`Alert assigned to ${assignee}`);
  };

  const handleBlock = (alert: Alert) => {
    toast.success('Source blocked - Added to blacklist');
  };

  const handleArchive = (alertId: number) => {
    setAlerts(alerts.filter(a => a.id !== alertId));
    toast.success('Alert archived');
  };

  const handleFlag = (alert: Alert) => {
    toast.success('Alert flagged for review');
  };

  const handleSendReport = () => {
    toast.loading('Generating and sending report...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Report sent successfully');
    }, 1500);
  };

  const handleCopyDetails = (alert: Alert) => {
    const text = `${alert.title}\n${alert.description}\nLocation: ${alert.location}\nConfidence: ${alert.confidence}%`;
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('Alert details copied to clipboard');
    } catch (err) {
      toast.error('Failed to copy details');
    }
    document.body.removeChild(textArea);
  };

  const handleViewDetails = (alert: Alert) => {
    setSelectedAlert(alert);
    setShowAlertDialog(true);
  };

  // Top Action Handlers
  const handleRefresh = () => {
    toast.loading('Refreshing anomaly data...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Data refreshed successfully');
    }, 1500);
  };

  const handleToggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    toast.success(isMonitoring ? 'Monitoring paused' : 'Monitoring resumed');
  };

  const handleDownloadReport = () => {
    setShowReportDialog(true);
  };

  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  const handleExportReport = (format: string) => {
    toast.loading(`Exporting report as ${format}...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Report exported as ${format}!`);
      setShowReportDialog(false);
    }, 1500);
  };

  const handleCreateAlert = () => {
    toast.info('Opening alert creation form...');
  };

  const handleViewHistory = () => {
    toast.info('Opening alert history...');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Chart Interaction Handlers
  const handleAnomalyClick = (data: any) => {
    if (data && data.payload) {
      toast.info(`${data.payload.type} anomaly - Risk Score: ${data.payload.y}`);
    }
  };

  // Filter alerts based on search and filters
  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || alert.category === filterCategory;
    return matchesSearch && matchesSeverity && matchesStatus && matchesCategory;
  });

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Fraud & Anomaly Detection"
        subtitle="Real-time monitoring and explainable AI insights"
        icon={AlertTriangle}
        actions={
          <>
            <div className="flex items-center gap-2">
              <Badge 
                variant={isMonitoring ? "default" : "secondary"}
                className={isMonitoring ? "bg-green-600" : ""}
              >
                {isMonitoring ? (
                  <>
                    <Activity className="w-3 h-3 mr-1 animate-pulse" />
                    Live
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 mr-1" />
                    Paused
                  </>
                )}
              </Badge>
            </div>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleToggleMonitoring}
            >
              {isMonitoring ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Resume
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleRefresh}
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleDownloadReport}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleViewHistory}>
                  <History className="w-4 h-4 mr-2" />
                  View History
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleCreateAlert}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Alert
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div onClick={handleActiveAlertsClick} className="cursor-pointer">
          <KPICard
            title="Active Alerts"
            value={stats.activeAlerts.toString()}
            change={`${Math.floor(stats.activeAlerts * 0.3)} require immediate action`}
            changeType="negative"
            icon={AlertTriangle}
            iconColor="#D32F2F"
          />
        </div>
        <div onClick={handleResolvedTodayClick} className="cursor-pointer">
          <KPICard
            title="Resolved Today"
            value={stats.resolvedToday.toString()}
            change="+12% from yesterday"
            changeType="positive"
            icon={Shield}
            iconColor="#2E7D32"
          />
        </div>
        <div onClick={handleDetectionRateClick} className="cursor-pointer">
          <KPICard
            title="Detection Rate"
            value={`${stats.detectionRate}%`}
            change="+2% this month"
            changeType="positive"
            icon={Eye}
            iconColor="#1976D2"
          />
        </div>
        <div onClick={handleResponseTimeClick} className="cursor-pointer">
          <KPICard
            title="Avg Response Time"
            value={`${stats.avgResponseTime}m`}
            change="-8m improvement"
            changeType="positive"
            icon={Clock}
            iconColor="#FBC02D"
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Anomaly Scatter Plot */}
        <Card className="col-span-8 p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[20px] font-medium text-[#1A1A1A]">Anomaly Detection Heatmap</h3>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toast.info('Switching to grid view...')}
              >
                <BarChart3 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toast.info('Exporting chart...')}
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
              <XAxis type="number" dataKey="x" name="Time" stroke="#5C5F62" />
              <YAxis type="number" dataKey="y" name="Risk Score" stroke="#5C5F62" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter 
                name="Anomalies" 
                data={anomalyData} 
                fill="#8884d8"
                onClick={handleAnomalyClick}
                style={{ cursor: 'pointer' }}
              >
                {anomalyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getSeverityColor(entry.severity)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#D32F2F]"></div>
              <span className="text-[#5C5F62]">High Severity</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FBC02D]"></div>
              <span className="text-[#5C5F62]">Medium Severity</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1976D2]"></div>
              <span className="text-[#5C5F62]">Low Severity</span>
            </div>
          </div>
        </Card>

        {/* Category Distribution */}
        <Card className="col-span-4 p-6 bg-white rounded-xl shadow-sm border-none">
          <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-4">Alert Categories</h3>
          <div className="space-y-4">
            {categoryData.map((category) => (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C5F62]">{category.name}</span>
                  <span className="font-medium text-[#1A1A1A]">{category.value}%</span>
                </div>
                <div className="w-full bg-[#E0E3E6] rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{ 
                      width: `${category.value}%`,
                      backgroundColor: category.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-[#F5F7FA] rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#C21807]" />
              <h4 className="text-sm font-semibold text-[#1A1A1A]">AI Insights</h4>
            </div>
            <p className="text-xs text-[#5C5F62]">
              Transaction anomalies increased by 15% this week. Consider reviewing authentication protocols.
            </p>
          </div>
        </Card>
      </div>

      {/* Trend Analysis */}
      <Card className="p-6 bg-white rounded-xl shadow-sm border-none mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[20px] font-medium text-[#1A1A1A]">Detection Trends</h3>
          <div className="flex items-center gap-2">
            <Select defaultValue="6months">
              <SelectTrigger className="w-32 h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">1 Month</SelectItem>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
            <XAxis dataKey="month" stroke="#5C5F62" />
            <YAxis stroke="#5C5F62" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="detected" stroke="#C21807" strokeWidth={2} name="Detected" />
            <Line type="monotone" dataKey="resolved" stroke="#2E7D32" strokeWidth={2} name="Resolved" />
            <Line type="monotone" dataKey="falsePositive" stroke="#FBC02D" strokeWidth={2} name="False Positive" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Alerts Feed */}
      <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[20px] font-medium text-[#1A1A1A]">Recent Alerts</h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {filteredAlerts.length} alerts
            </Badge>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5C5F62]" />
            <Input
              placeholder="Search alerts..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filterSeverity} onValueChange={setFilterSeverity}>
            <SelectTrigger>
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="investigating">Investigating</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="dismissed">Dismissed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Transaction">Transaction</SelectItem>
              <SelectItem value="Delivery">Delivery</SelectItem>
              <SelectItem value="Access">Access</SelectItem>
              <SelectItem value="Data">Data</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] transition-colors group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-[#1A1A1A]">{alert.title}</h4>
                      <StatusBadge 
                        status={alert.severity === 'high' ? 'error' : alert.severity === 'medium' ? 'warning' : 'info'}
                        label={alert.severity}
                      />
                      <Badge variant="outline" className="text-xs">
                        {alert.category}
                      </Badge>
                      {alert.status !== 'active' && (
                        <Badge 
                          variant="secondary"
                          className={
                            alert.status === 'resolved' ? 'bg-green-100 text-green-700' :
                            alert.status === 'investigating' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }
                        >
                          {alert.status}
                        </Badge>
                      )}
                      {alert.assignedTo && (
                        <Badge variant="outline" className="text-xs">
                          <UserCheck className="w-3 h-3 mr-1" />
                          {alert.assignedTo}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-[#5C5F62] mb-2">{alert.description}</p>
                    <div className="flex items-center gap-4 text-xs text-[#5C5F62]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{alert.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{alert.location}</span>
                      </div>
                      <div>
                        <span>Confidence: </span>
                        <span className="font-medium text-[#2E7D32]">{alert.confidence}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    {alert.status === 'active' && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDismiss(alert.id)}
                        >
                          Dismiss
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-[#C21807] hover:bg-[#A11505]"
                          onClick={() => handleInvestigate(alert)}
                        >
                          Investigate
                        </Button>
                      </>
                    )}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(alert)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopyDetails(alert)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleEscalate(alert)}>
                          <ArrowUpRight className="w-4 h-4 mr-2" />
                          Escalate
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleFlag(alert)}>
                          <Flag className="w-4 h-4 mr-2" />
                          Flag
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleBlock(alert)}>
                          <Ban className="w-4 h-4 mr-2" />
                          Block Source
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleArchive(alert.id)}
                          className="text-red-600"
                        >
                          <Archive className="w-4 h-4 mr-2" />
                          Archive
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* AI Explanation */}
                <div className="mt-3 p-3 bg-white rounded-lg border border-[#E0E3E6]">
                  <div className="flex items-center gap-2 mb-1">
                    <Brain className="w-4 h-4 text-[#C21807]" />
                    <p className="text-xs font-medium text-[#5C5F62]">AI Explanation:</p>
                  </div>
                  <p className="text-sm text-[#1A1A1A]">
                    Pattern detected based on {alert.severity === 'high' ? 'multiple deviation factors and historical anomalies' : 'statistical analysis of normal behavior patterns'}.
                    Model confidence: {alert.confidence}%
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-[#2E7D32]" />
              <p className="text-[#5C5F62]">No alerts match your filters</p>
            </div>
          )}
        </div>
      </Card>

      {/* Alert Investigation Dialog */}
      <Dialog open={showAlertDialog} onOpenChange={setShowAlertDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              Alert Investigation
              {selectedAlert && (
                <StatusBadge 
                  status={selectedAlert.severity === 'high' ? 'error' : selectedAlert.severity === 'medium' ? 'warning' : 'info'}
                  label={selectedAlert.severity}
                />
              )}
            </DialogTitle>
            <DialogDescription>
              {selectedAlert?.title}
            </DialogDescription>
          </DialogHeader>

          {selectedAlert && (
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="analysis">Analysis</TabsTrigger>
                <TabsTrigger value="actions">Actions</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Category</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedAlert.category}</p>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Confidence</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedAlert.confidence}%</p>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Location</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedAlert.location}</p>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Time</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedAlert.time}</p>
                  </div>
                </div>
                <div className="p-4 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-2">Description</p>
                  <p className="text-sm text-[#1A1A1A]">{selectedAlert.description}</p>
                </div>
                {selectedAlert.details && (
                  <div className="p-4 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-2">Additional Details</p>
                    <p className="text-sm text-[#1A1A1A]">{selectedAlert.details}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="analysis" className="space-y-4 py-4">
                <div className="p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-5 h-5 text-[#C21807]" />
                    <h4 className="font-semibold text-[#1A1A1A]">AI Analysis</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p className="text-[#5C5F62]">
                      <strong>Risk Assessment:</strong> {selectedAlert.severity === 'high' ? 'High' : selectedAlert.severity === 'medium' ? 'Medium' : 'Low'} risk detected
                    </p>
                    <p className="text-[#5C5F62]">
                      <strong>Pattern Match:</strong> Similar incidents found in historical data
                    </p>
                    <p className="text-[#5C5F62]">
                      <strong>Recommendation:</strong> Immediate investigation recommended
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Investigation Notes</Label>
                  <Textarea
                    value={investigationNotes}
                    onChange={(e) => setInvestigationNotes(e.target.value)}
                    placeholder="Add notes about your investigation..."
                    rows={4}
                  />
                </div>
              </TabsContent>

              <TabsContent value="actions" className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Assign To</Label>
                  <Select value={assignee} onValueChange={setAssignee}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select analyst" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="John Doe">John Doe - Senior Analyst</SelectItem>
                      <SelectItem value="Jane Smith">Jane Smith - Fraud Specialist</SelectItem>
                      <SelectItem value="Mike Johnson">Mike Johnson - Security Lead</SelectItem>
                    </SelectContent>
                  </Select>
                  {assignee && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAssign(selectedAlert.id, assignee)}
                      className="mt-2"
                    >
                      <UserCheck className="w-4 h-4 mr-2" />
                      Assign Alert
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={() => handleEscalate(selectedAlert)}
                  >
                    <ArrowUpRight className="w-4 h-4 mr-2" />
                    Escalate
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleBlock(selectedAlert)}
                  >
                    <Ban className="w-4 h-4 mr-2" />
                    Block Source
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleFlag(selectedAlert)}
                  >
                    <Flag className="w-4 h-4 mr-2" />
                    Flag for Review
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSendReport}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Report
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          )}

          <div className="flex gap-2 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={() => setShowAlertDialog(false)}
              className="flex-1"
            >
              Close
            </Button>
            {selectedAlert?.status !== 'resolved' && (
              <Button 
                onClick={() => handleResolve(selectedAlert?.id || 0)}
                className="flex-1 bg-[#2E7D32] hover:bg-[#1B5E20]"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark as Resolved
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detection Settings</DialogTitle>
            <DialogDescription>
              Configure anomaly detection parameters
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Sensitivity Level</Label>
              <Select defaultValue="high">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Fewer alerts</SelectItem>
                  <SelectItem value="medium">Medium - Balanced</SelectItem>
                  <SelectItem value="high">High - More alerts</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Auto-escalation Threshold</Label>
              <Select defaultValue="90">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="80">80% Confidence</SelectItem>
                  <SelectItem value="90">90% Confidence</SelectItem>
                  <SelectItem value="95">95% Confidence</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Alert Notifications</Label>
              <Select defaultValue="all">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Alerts</SelectItem>
                  <SelectItem value="high">High Severity Only</SelectItem>
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowSettingsDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => { 
                toast.success('Settings saved'); 
                setShowSettingsDialog(false); 
              }}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Save Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Export Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Export Report</DialogTitle>
            <DialogDescription>
              Choose export format and data range
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Report Type</Label>
              <Select defaultValue="summary">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Executive Summary</SelectItem>
                  <SelectItem value="detailed">Detailed Analysis</SelectItem>
                  <SelectItem value="technical">Technical Report</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Date Range</Label>
              <Select defaultValue="today">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Export Format</Label>
              <div className="grid grid-cols-2 gap-2">
                {['PDF', 'Excel', 'CSV', 'JSON'].map((format) => (
                  <Button
                    key={format}
                    variant="outline"
                    onClick={() => handleExportReport(format)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {format}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowReportDialog(false)}
            className="w-full"
          >
            Cancel
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
