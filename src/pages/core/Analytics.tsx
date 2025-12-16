import { PageHeader } from '../../components/ip2/PageHeader';
import { SearchBar } from '../../components/ip2/SearchBar';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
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
  BarChart3, 
  Download, 
  Share2, 
  Save,
  TrendingUp,
  Calendar,
  Filter,
  RefreshCw,
  Eye,
  Sparkles,
  FileText,
  PieChart,
  LineChart as LineChartIcon,
  BarChart,
  Settings,
  Maximize2,
  Copy,
  Trash2,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingDown,
  Database
} from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';
import { useState } from 'react';
import { toast } from 'sonner';

const sampleData = [
  { month: 'Jan', mail: 24000, banking: 18000, services: 12000 },
  { month: 'Feb', mail: 26000, banking: 19500, services: 13500 },
  { month: 'Mar', mail: 25500, banking: 21000, services: 14000 },
  { month: 'Apr', mail: 28000, banking: 22500, services: 15500 },
  { month: 'May', mail: 27500, banking: 24000, services: 16000 },
  { month: 'Jun', mail: 30000, banking: 25500, services: 17500 },
];

const barChartData = [
  { region: 'North', volume: 45000 },
  { region: 'South', volume: 38000 },
  { region: 'East', volume: 42000 },
  { region: 'West', volume: 40000 },
];

const pieChartData = [
  { name: 'Mail', value: 40 },
  { name: 'Banking', value: 35 },
  { name: 'Services', value: 25 },
];

const COLORS = ['#C21807', '#1976D2', '#2E7D32'];

const initialRecentQueries = [
  { id: 1, query: 'Show delivery efficiency trend for 2024', time: '5 min ago', results: 3 },
  { id: 2, query: 'Compare banking transactions by region', time: '15 min ago', results: 4 },
  { id: 3, query: 'Analyze complaint resolution rate', time: '1 hour ago', results: 2 },
];

const savedReports = [
  { id: 1, name: 'Monthly Performance Report', date: '2024-06-15', type: 'Line Chart' },
  { id: 2, name: 'Regional Analysis', date: '2024-06-10', type: 'Bar Chart' },
  { id: 3, name: 'Service Distribution', date: '2024-06-05', type: 'Pie Chart' },
];

export function Analytics() {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [recentQueries, setRecentQueries] = useState(initialRecentQueries);
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area'>('line');
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showReportsDialog, setShowReportsDialog] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [reportName, setReportName] = useState('');
  const [dateRange, setDateRange] = useState('6months');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(['mail', 'banking', 'services']);
  const [showInsightDetails, setShowInsightDetails] = useState(false);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    toast.loading('Analyzing query with AI...', { duration: 1500 });
    
    setTimeout(() => {
      setShowResults(true);
      toast.success('Analysis complete!');
      
      // Add to recent queries
      const newQuery = {
        id: Date.now(),
        query: searchQuery,
        time: 'Just now',
        results: Math.floor(Math.random() * 5) + 1,
      };
      setRecentQueries([newQuery, ...recentQueries.slice(0, 4)]);
    }, 1500);
  };

  const handleRecentQueryClick = (queryText: string) => {
    setQuery(queryText);
    handleSearch(queryText);
  };

  const handleClearQuery = () => {
    setQuery('');
    setShowResults(false);
    toast.info('Query cleared');
  };

  // Chart actions
  const handleSaveReport = () => {
    setShowSaveDialog(true);
  };

  const handleSaveConfirm = () => {
    if (!reportName.trim()) {
      toast.error('Please enter a report name');
      return;
    }
    toast.success(`Report "${reportName}" saved successfully!`);
    setShowSaveDialog(false);
    setReportName('');
  };

  const handleShare = () => {
    setShowShareDialog(true);
  };

  const handleShareConfirm = (method: string) => {
    toast.success(`Sharing via ${method}...`);
    setShowShareDialog(false);
  };

  const handleExport = () => {
    const formats = ['PDF', 'Excel', 'CSV', 'PNG'];
    const format = formats[Math.floor(Math.random() * formats.length)];
    toast.loading(`Exporting as ${format}...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Report exported as ${format}! Downloading...`);
    }, 1500);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Data refreshed successfully!');
    }, 1500);
  };

  const handleFilter = () => {
    setShowFilterDialog(true);
  };

  const handleApplyFilters = () => {
    toast.success('Filters applied successfully!');
    setShowFilterDialog(false);
  };

  const handleMaximize = () => {
    toast.info('Opening chart in full screen...');
  };

  const handleCopyData = () => {
    const chartData = JSON.stringify(sampleData, null, 2);
    const textArea = document.createElement('textarea');
    textArea.value = chartData;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('Chart data copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy data');
    }
    document.body.removeChild(textArea);
  };

  // KPI Card actions
  const handleMailOpsClick = () => {
    toast.info('Opening detailed Mail Operations analytics...');
  };

  const handleBankingClick = () => {
    toast.info('Opening detailed Banking Services analytics...');
  };

  const handleCitizenServicesClick = () => {
    toast.info('Opening detailed Citizen Services analytics...');
  };

  const handleViewInsightDetails = () => {
    setShowInsightDetails(true);
  };

  const handleCopyInsight = () => {
    const insight = `Mail operations show a strong upward trend with 25% growth from January to June 2024. Banking services experienced the highest growth at 42%, while citizen services grew steadily at 46%. Peak performance was recorded in June across all departments.`;
    const textArea = document.createElement('textarea');
    textArea.value = insight;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('AI insight copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy insight');
    }
    document.body.removeChild(textArea);
  };

  const handleViewReports = () => {
    setShowReportsDialog(true);
  };

  const handleDeleteQuery = (id: number) => {
    setRecentQueries(recentQueries.filter(q => q.id !== id));
    toast.success('Query removed from history');
  };

  const handleChangeChartType = (type: 'line' | 'bar' | 'area') => {
    setChartType(type);
    toast.info(`Chart type changed to ${type}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Data Analytics & NLP Explorer"
        subtitle="Generate AI-powered insights through natural language queries"
        icon={BarChart3}
        actions={
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              onClick={handleViewReports}
              className="gap-2"
            >
              <FileText className="w-4 h-4" />
              Saved Reports
            </Button>
            <Button 
              variant="outline"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              onClick={handleFilter}
              className="gap-2 bg-[#C21807] hover:bg-[#A11505]"
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        }
      />

      {/* NLP Search */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <SearchBar 
            value={query}
            onChange={setQuery}
            onSubmit={handleSearch}
            placeholder="Ask: 'Show delivery trend for 2024' or 'Compare regional performance'"
            showAIIcon={true}
          />
          {query && (
            <Button 
              variant="outline" 
              onClick={handleClearQuery}
              className="whitespace-nowrap"
            >
              Clear
            </Button>
          )}
        </div>
        
        {/* Recent Queries */}
        <Card className="mt-4 p-4 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-[#5C5F62]">Recent Queries</p>
            <Badge variant="outline" className="text-xs">
              {recentQueries.length}
            </Badge>
          </div>
          <div className="space-y-2">
            {recentQueries.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg transition-colors group"
              >
                <button
                  onClick={() => handleRecentQueryClick(item.query)}
                  className="flex-1 text-left text-sm text-[#1A1A1A]"
                >
                  {item.query}
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#5C5F62]">{item.time}</span>
                  <Badge variant="outline" className="text-xs">
                    {item.results} charts
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteQuery(item.id);
                    }}
                  >
                    <Trash2 className="w-3 h-3 text-red-600" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {showResults ? (
        <>
          {/* AI Insight Card */}
          <Card className="p-6 bg-gradient-to-br from-[#C21807] to-[#F5C518] text-white rounded-xl shadow-lg mb-8 cursor-pointer hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold">AI-Powered Insight</h3>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20 h-8"
                      onClick={handleCopyInsight}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20 h-8"
                      onClick={handleViewInsightDetails}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-white/90 mb-4">
                  Mail operations show a strong upward trend with <strong>25% growth</strong> from January to June 2024. 
                  Banking services experienced the highest growth at <strong>42%</strong>, while citizen services grew steadily at <strong>46%</strong>. 
                  Peak performance was recorded in June across all departments.
                </p>
                <div className="flex items-center gap-4 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Jan - Jun 2024</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confidence: 96%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span>3 Data Sources</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Chart Type Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-[#5C5F62]">Chart Type:</span>
              <Button
                variant={chartType === 'line' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleChangeChartType('line')}
                className={chartType === 'line' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
              >
                <LineChartIcon className="w-4 h-4 mr-1" />
                Line
              </Button>
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleChangeChartType('bar')}
                className={chartType === 'bar' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
              >
                <BarChart className="w-4 h-4 mr-1" />
                Bar
              </Button>
              <Button
                variant={chartType === 'area' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleChangeChartType('area')}
                className={chartType === 'area' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
              >
                <PieChart className="w-4 h-4 mr-1" />
                Area
              </Button>
            </div>
          </div>

          {/* Visualization */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[20px] font-medium text-[#1A1A1A]">Departmental Performance Comparison</h3>
                <p className="text-sm text-[#5C5F62] mt-1">Interactive trend analysis</p>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={handleMaximize}
                  title="Maximize"
                >
                  <Maximize2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={handleCopyData}
                  title="Copy Data"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={handleSaveReport}
                >
                  <Save className="w-4 h-4" />
                  Save
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={handleExport}
                >
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={400}>
              {chartType === 'line' ? (
                <LineChart data={sampleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
                  <XAxis dataKey="month" stroke="#5C5F62" />
                  <YAxis stroke="#5C5F62" />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="mail" stroke="#C21807" strokeWidth={3} name="Mail Operations" />
                  <Line type="monotone" dataKey="banking" stroke="#1976D2" strokeWidth={3} name="Banking Services" />
                  <Line type="monotone" dataKey="services" stroke="#2E7D32" strokeWidth={3} name="Citizen Services" />
                </LineChart>
              ) : chartType === 'bar' ? (
                <RechartsBarChart data={sampleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
                  <XAxis dataKey="month" stroke="#5C5F62" />
                  <YAxis stroke="#5C5F62" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="mail" fill="#C21807" name="Mail Operations" />
                  <Bar dataKey="banking" fill="#1976D2" name="Banking Services" />
                  <Bar dataKey="services" fill="#2E7D32" name="Citizen Services" />
                </RechartsBarChart>
              ) : (
                <AreaChart data={sampleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E3E6" />
                  <XAxis dataKey="month" stroke="#5C5F62" />
                  <YAxis stroke="#5C5F62" />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="mail" stackId="1" stroke="#C21807" fill="#C21807" fillOpacity={0.6} name="Mail Operations" />
                  <Area type="monotone" dataKey="banking" stackId="1" stroke="#1976D2" fill="#1976D2" fillOpacity={0.6} name="Banking Services" />
                  <Area type="monotone" dataKey="services" stackId="1" stroke="#2E7D32" fill="#2E7D32" fillOpacity={0.6} name="Citizen Services" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </Card>

          {/* Detailed Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card 
              className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleMailOpsClick}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-[#1A1A1A]">Mail Operations</h4>
                <div className="w-10 h-10 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#C21807]" />
                </div>
              </div>
              <p className="text-[32px] font-bold text-[#1A1A1A] mb-2">30,000</p>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                <p className="text-sm text-[#2E7D32]">+25% from Jan</p>
              </div>
              <div className="pt-4 border-t border-[#E0E3E6]">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#5C5F62]">Average</span>
                  <span className="font-medium text-[#1A1A1A]">26,833</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#5C5F62]">Peak Month</span>
                  <span className="font-medium text-[#1A1A1A]">June</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                className="w-full mt-4 text-[#C21807] hover:bg-[#C21807]/10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMailOpsClick();
                }}
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </Card>

            <Card 
              className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleBankingClick}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-[#1A1A1A]">Banking Services</h4>
                <div className="w-10 h-10 rounded-lg bg-[#1976D2]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#1976D2]" />
                </div>
              </div>
              <p className="text-[32px] font-bold text-[#1A1A1A] mb-2">25,500</p>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                <p className="text-sm text-[#2E7D32]">+42% from Jan</p>
              </div>
              <div className="pt-4 border-t border-[#E0E3E6]">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#5C5F62]">Average</span>
                  <span className="font-medium text-[#1A1A1A]">21,583</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#5C5F62]">Peak Month</span>
                  <span className="font-medium text-[#1A1A1A]">June</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                className="w-full mt-4 text-[#1976D2] hover:bg-[#1976D2]/10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleBankingClick();
                }}
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </Card>

            <Card 
              className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
              onClick={handleCitizenServicesClick}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium text-[#1A1A1A]">Citizen Services</h4>
                <div className="w-10 h-10 rounded-lg bg-[#2E7D32]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#2E7D32]" />
                </div>
              </div>
              <p className="text-[32px] font-bold text-[#1A1A1A] mb-2">17,500</p>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-[#2E7D32]" />
                <p className="text-sm text-[#2E7D32]">+46% from Jan</p>
              </div>
              <div className="pt-4 border-t border-[#E0E3E6]">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#5C5F62]">Average</span>
                  <span className="font-medium text-[#1A1A1A]">14,750</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#5C5F62]">Peak Month</span>
                  <span className="font-medium text-[#1A1A1A]">June</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                className="w-full mt-4 text-[#2E7D32] hover:bg-[#2E7D32]/10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCitizenServicesClick();
                }}
              >
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </Button>
            </Card>
          </div>

          {/* Data Sources */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Data Sources</h3>
              <Badge className="bg-[#C21807]/10 text-[#C21807]">
                3 Connected
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Mail Operations DB', 'Banking System', 'Citizen Services'].map((source) => (
                <button
                  key={source}
                  className="px-4 py-2 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg text-sm text-[#1A1A1A] transition-colors flex items-center gap-2"
                  onClick={() => toast.info(`Opening ${source} details...`)}
                >
                  <Database className="w-4 h-4 text-[#C21807]" />
                  {source}
                </button>
              ))}
            </div>
          </Card>
        </>
      ) : (
        <Card className="p-16 bg-white rounded-xl shadow-sm border-none text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
              <BarChart3 className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Start Your Analysis</h3>
            <p className="text-[#5C5F62] mb-6">
              Type a natural language query above to generate insights and visualizations from your data
            </p>
            <div className="space-y-2 text-left">
              <p className="text-sm text-[#5C5F62]">Example queries:</p>
              <ul className="space-y-1 text-sm text-[#1A1A1A]">
                <li>• "Show delivery efficiency trend for 2024"</li>
                <li>• "Compare banking transactions by region"</li>
                <li>• "Analyze complaint resolution rates over time"</li>
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Filter Dialog */}
      <Dialog open={showFilterDialog} onOpenChange={setShowFilterDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Filter Options</DialogTitle>
            <DialogDescription>
              Customize your analytics view
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Departments</Label>
              <div className="space-y-2">
                {[
                  { id: 'mail', label: 'Mail Operations' },
                  { id: 'banking', label: 'Banking Services' },
                  { id: 'services', label: 'Citizen Services' },
                ].map((dept) => (
                  <label key={dept.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedDepartments.includes(dept.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedDepartments([...selectedDepartments, dept.id]);
                        } else {
                          setSelectedDepartments(selectedDepartments.filter(d => d !== dept.id));
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">{dept.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowFilterDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleApplyFilters} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              Apply Filters
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Save Report Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Save Report</DialogTitle>
            <DialogDescription>
              Save this analysis for future reference
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="reportName">Report Name</Label>
              <Input
                id="reportName"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="e.g., Q2 Performance Analysis"
                className="mt-2"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowSaveDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSaveConfirm} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              Save Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Share Report</DialogTitle>
            <DialogDescription>
              Choose how to share this analysis
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {['Email', 'Link', 'Teams', 'Download'].map((method) => (
              <Button
                key={method}
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleShareConfirm(method)}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share via {method}
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={() => setShowShareDialog(false)} className="w-full">
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* Saved Reports Dialog */}
      <Dialog open={showReportsDialog} onOpenChange={setShowReportsDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Saved Reports</DialogTitle>
            <DialogDescription>
              Access your previously saved analytics
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-4">
            {savedReports.map((report) => (
              <div
                key={report.id}
                className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] transition-colors cursor-pointer"
                onClick={() => {
                  toast.success(`Loading report: ${report.name}`);
                  setShowReportsDialog(false);
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-[#1A1A1A]">{report.name}</h4>
                    <p className="text-sm text-[#5C5F62]">{report.type} • {report.date}</p>
                  </div>
                  <Eye className="w-4 h-4 text-[#C21807]" />
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" onClick={() => setShowReportsDialog(false)} className="w-full">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Insight Details Dialog */}
      <Dialog open={showInsightDetails} onOpenChange={setShowInsightDetails}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>AI Insight Details</DialogTitle>
            <DialogDescription>
              Detailed analysis and methodology
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-lg">
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Key Findings</h4>
              <ul className="space-y-2 text-sm text-[#5C5F62]">
                <li>• Mail operations: +25% growth (24K → 30K)</li>
                <li>• Banking services: +42% growth (18K → 25.5K)</li>
                <li>• Citizen services: +46% growth (12K → 17.5K)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Analysis Method</h4>
              <p className="text-sm text-[#5C5F62]">
                Advanced NLP processing with machine learning trend analysis across 3 data sources over 6-month period.
              </p>
            </div>
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-700">High confidence result (96%)</span>
            </div>
          </div>
          <Button onClick={() => setShowInsightDetails(false)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
