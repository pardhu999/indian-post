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
  Filter,
  RefreshCw,
  Eye,
  Sparkles,
  FileText,
  PieChart,
  LineChart as LineChartIcon,
  BarChart as BarChartIcon,
  Maximize2,
  Copy,
  Trash2,
  Database,
  Settings,
  Play,
  Plus,
  X,
  CheckCircle2
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useState } from 'react';
import { toast } from 'sonner';
import { 
  analyticsApi, 
  type AnalyticsQueryResponse, 
  type DatabaseConfig,
  type ETLRunPayload,
  type ETLRunResponse,
  type ETLSource,
  type DatabaseSource,
  type FileSource,
  type ApiSource
} from '../../api/services/analyticsapi';

export function Analytics() {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [recentQueries, setRecentQueries] = useState<Array<{ id: number; query: string; time: string; results: number }>>([]);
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
  const [showDbConfigDialog, setShowDbConfigDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<AnalyticsQueryResponse | null>(null);
  const [chartConfig, setChartConfig] = useState<{
    data: Array<Record<string, unknown>>;
    xKey: string;
    yKey: string;
  } | null>(null);

  const tryParseChartData = (answer?: string, chartDataFromApi?: Array<Record<string, unknown>>) => {
    // Prefer explicit structured data if backend sends it
    if (chartDataFromApi && Array.isArray(chartDataFromApi) && chartDataFromApi.length > 0) {
      const sample = chartDataFromApi[0];
      const keys = Object.keys(sample);
      if (keys.length >= 2) {
        const xKey = keys[0];
        const yKey = keys[1];
        return { data: chartDataFromApi, xKey, yKey };
      }
    }

    if (!answer) return null;

    // Heuristic: backend sometimes returns array-like strings with single quotes
    let parsed: unknown;
    const trimmed = answer.trim();

    try {
      parsed = JSON.parse(trimmed);
    } catch {
      // Try to normalize single quotes to double quotes for JSON parsing
      try {
        const normalized = trimmed
          // replace single quotes around keys and string values with double quotes
          .replace(/'/g, '"');
        parsed = JSON.parse(normalized);
      } catch {
        return null;
      }
    }

    if (!Array.isArray(parsed) || parsed.length === 0 || typeof parsed[0] !== 'object') {
      return null;
    }

    const sample = parsed[0] as Record<string, unknown>;
    const keys = Object.keys(sample);
    if (keys.length < 2) return null;

    const xKey = keys[0];
    const yKey = keys.find((k) => typeof sample[k] === 'number') || keys[1];

    return {
      data: parsed as Array<Record<string, unknown>>,
      xKey,
      yKey,
    };
  };

  const renderChart = () => {
    if (!chartConfig || chartConfig.data.length === 0) {
      // Fallback empty chart to satisfy type expectations of ResponsiveContainer
      return (
        <LineChart data={[]}>
          <XAxis />
          <YAxis />
        </LineChart>
      );
    }

    if (chartType === 'line') {
      return (
        <LineChart data={chartConfig.data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={chartConfig.xKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey={chartConfig.yKey}
            stroke="#C21807"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      );
    }

    if (chartType === 'bar') {
      return (
        <BarChart data={chartConfig.data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={chartConfig.xKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={chartConfig.yKey} fill="#C21807" radius={[6, 6, 0, 0]} />
        </BarChart>
      );
    }

    // area
    return (
      <AreaChart data={chartConfig.data}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#C21807" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#C21807" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={chartConfig.xKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area
          type="monotone"
          dataKey={chartConfig.yKey}
          stroke="#C21807"
          fill="url(#colorValue)"
        />
      </AreaChart>
    );
  };
  
  // ETL state
  const [showETLDialog, setShowETLDialog] = useState(false);
  const [isETLRunning, setIsETLRunning] = useState(false);
  const [etlResponse, setEtlResponse] = useState<ETLRunResponse | null>(null);
  const [etlSources, setEtlSources] = useState<ETLSource[]>([]);
  const [etlTarget, setEtlTarget] = useState({
    target_type: 'database' as const,
    database_type: 'postgresql',
    connection: {
      host: '127.0.0.1',
      port: 5432,
      database: 'ETL_db',
      username: 'postgres',
      password: 'Nags10@',
    },
  });
  
  // Database configuration state
  const [dbConfig, setDbConfig] = useState<DatabaseConfig>({
    db_type: 'postgresql',
    connection: {
      host: '127.0.0.1',
      port: 5432,
      database: 'ETL_db',
      username: 'postgres',
      password: 'Nags10@',
    },
    table_name: 'etl_analytics_data',
  });

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    setIsLoading(true);
    const loadingToast = toast.loading('Analyzing query with AI...');
    
    try {
      const response = await analyticsApi.query({
        question: searchQuery,
        database_config: dbConfig,
      });

      setApiResponse(response);
      setChartConfig(tryParseChartData(response.answer, response.chart_data));
      setShowResults(true);
      toast.success('Analysis complete!', { id: loadingToast });
      
      // Add to recent queries
      const newQuery = {
        id: Date.now(),
        query: searchQuery,
        time: 'Just now',
        results: 1,
      };
      setRecentQueries([newQuery, ...recentQueries.slice(0, 4)]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze query';
      toast.error(errorMessage, { id: loadingToast });
      setShowResults(false);
      setApiResponse(null);
      setChartConfig(null);
    } finally {
      setIsLoading(false);
    }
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

  const handleRefresh = async () => {
    if (!query.trim() || !apiResponse) {
      toast.error('No query to refresh');
      return;
    }

    setIsRefreshing(true);
    const loadingToast = toast.loading('Refreshing data...');
    
    try {
      const response = await analyticsApi.query({
        question: query,
        database_config: dbConfig,
      });

      setApiResponse(response);
      setChartConfig(tryParseChartData(response.answer, response.chart_data));
      toast.success('Data refreshed successfully!', { id: loadingToast });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to refresh data';
      toast.error(errorMessage, { id: loadingToast });
    } finally {
      setIsRefreshing(false);
    }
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
    if (!apiResponse) {
      toast.error('No data to copy');
      return;
    }
    
    const dataToCopy = JSON.stringify({
      question: apiResponse.question,
      answer: apiResponse.answer,
      sql: apiResponse.sql,
      database: apiResponse.database,
      table: apiResponse.table,
    }, null, 2);
    
    const textArea = document.createElement('textarea');
    textArea.value = dataToCopy;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('Data copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy data');
    }
    document.body.removeChild(textArea);
  };

  const handleCopySQL = () => {
    if (!apiResponse?.sql) {
      toast.error('No SQL query to copy');
      return;
    }
    
    const textArea = document.createElement('textarea');
    textArea.value = apiResponse.sql;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success('SQL query copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy SQL');
    }
    document.body.removeChild(textArea);
  };

  const handleViewInsightDetails = () => {
    setShowInsightDetails(true);
  };

  const handleCopyInsight = () => {
    if (!apiResponse?.answer) {
      toast.error('No insight to copy');
      return;
    }
    
    const insight = apiResponse.answer;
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

  // ETL handlers
  const handleAddDatabaseSource = () => {
    const newSource: DatabaseSource = {
      source_type: 'database',
      database_type: 'postgresql',
      connection: {
        host: '127.0.0.1',
        port: 5432,
        database: '',
        username: '',
        password: '',
      },
      table_name: '',
    };
    setEtlSources([...etlSources, newSource]);
  };

  const handleAddFileSource = () => {
    const newSource: FileSource = {
      source_type: 'file',
      file_type: 'xlsx',
      file_path: '',
    };
    setEtlSources([...etlSources, newSource]);
  };

  const handleAddApiSource = () => {
    const newSource: ApiSource = {
      source_type: 'api',
      api_type: 'rest',
      url: '',
      method: 'GET',
      auth_token: '',
    };
    setEtlSources([...etlSources, newSource]);
  };

  const handleRemoveSource = (index: number) => {
    setEtlSources(etlSources.filter((_, i) => i !== index));
  };

  const handleUpdateSource = (index: number, source: ETLSource) => {
    const updated = [...etlSources];
    updated[index] = source;
    setEtlSources(updated);
  };

  const handleRunETL = async () => {
    if (etlSources.length === 0) {
      toast.error('Please add at least one data source');
      return;
    }

    setIsETLRunning(true);
    const loadingToast = toast.loading('Running ETL process...');

    try {
      const payload: ETLRunPayload = {
        read_from: etlSources,
        store_into: etlTarget,
      };

      const response = await analyticsApi.runETL(payload);
      setEtlResponse(response);
      toast.success(response.message || 'ETL completed successfully!', { id: loadingToast });
      setShowETLDialog(false);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to run ETL';
      toast.error(errorMessage, { id: loadingToast });
    } finally {
      setIsETLRunning(false);
    }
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
              onClick={() => setShowETLDialog(true)}
              variant="outline"
              className="gap-2"
            >
              <Play className="w-4 h-4" />
              Run ETL
            </Button>
            <Button 
              onClick={() => setShowDbConfigDialog(true)}
              variant="outline"
              className="gap-2"
            >
              <Settings className="w-4 h-4" />
              DB Config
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
              disabled={isLoading}
            >
              Clear
            </Button>
          )}
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-[#5C5F62]">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Processing...</span>
            </div>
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
                  {apiResponse?.answer || 'No answer available'}
                </p>
                <div className="flex items-center gap-4 text-sm text-white/80 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span>{apiResponse?.database || 'N/A'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span>Table: {apiResponse?.table || 'N/A'}</span>
                  </div>
                  {apiResponse?.sql && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20 h-8"
                      onClick={handleCopySQL}
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      Copy SQL
                    </Button>
                  )}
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
                <BarChartIcon className="w-4 h-4 mr-1" />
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

          {/* SQL Query Display */}
          {apiResponse?.sql && (
            <Card className="p-6 bg-white rounded-xl shadow-sm border-none mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-medium text-[#1A1A1A]">Generated SQL Query</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={handleCopySQL}
                >
                  <Copy className="w-4 h-4" />
                  Copy SQL
                </Button>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                <code className="text-sm text-[#1A1A1A] whitespace-pre-wrap break-all">
                  {apiResponse.sql}
                </code>
              </div>
            </Card>
          )}

          {/* Visualization */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[20px] font-medium text-[#1A1A1A]">Query Result</h3>
                <p className="text-sm text-[#5C5F62] mt-1">{apiResponse?.question || 'No query'}</p>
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
            
            {chartConfig && chartConfig.data.length > 0 ? (
              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  {renderChart()}
                </ResponsiveContainer>
              </div>
            ) : apiResponse?.answer ? (
              <div className="p-8 text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="text-4xl font-bold text-[#C21807] mb-4 break-words">
                    {apiResponse.answer}
                  </div>
                  <p className="text-[#5C5F62] mt-4">
                    This result could not be converted into a chart. For charts, try a query that returns
                    multiple rows or a list of values.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-[#5C5F62]">
                No data available to visualize
              </div>
            )}
          </Card>

          {/* Data Sources */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Database Information</h3>
              <Badge className="bg-[#C21807]/10 text-[#C21807]">
                Connected
              </Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                <Database className="w-4 h-4 text-[#C21807]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">Database</p>
                  <p className="text-xs text-[#5C5F62]">{apiResponse?.database || dbConfig.connection.database}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                <Database className="w-4 h-4 text-[#C21807]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">Table</p>
                  <p className="text-xs text-[#5C5F62]">{apiResponse?.table || dbConfig.table_name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                <Database className="w-4 h-4 text-[#C21807]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">Connection</p>
                  <p className="text-xs text-[#5C5F62]">{dbConfig.connection.host}:{dbConfig.connection.port}</p>
                </div>
              </div>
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
            {recentQueries.length > 0 ? (
              recentQueries.map((query) => (
                <div
                  key={query.id}
                  className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] transition-colors cursor-pointer"
                  onClick={() => {
                    setQuery(query.query);
                    handleSearch(query.query);
                    setShowReportsDialog(false);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-[#1A1A1A]">{query.query}</h4>
                      <p className="text-sm text-[#5C5F62]">Query • {query.time}</p>
                    </div>
                    <Eye className="w-4 h-4 text-[#C21807]" />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-[#5C5F62] py-8">No saved reports yet</p>
            )}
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
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Generated SQL Query</h4>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <code className="text-sm text-[#1A1A1A] whitespace-pre-wrap break-all">
                  {apiResponse?.sql || 'No SQL query available'}
                </code>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Database Information</h4>
              <p className="text-sm text-[#5C5F62]">
                Database: {apiResponse?.database || 'N/A'}<br />
                Table: {apiResponse?.table || 'N/A'}
              </p>
            </div>
          </div>
          <Button onClick={() => setShowInsightDetails(false)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
          </Dialog>

      {/* ETL Run Dialog */}
      <Dialog open={showETLDialog} onOpenChange={setShowETLDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Run ETL Process</DialogTitle>
            <DialogDescription>
              Configure data sources and target for ETL process
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Data Sources */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label className="text-base font-semibold">Data Sources (Read From)</Label>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddDatabaseSource}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Database
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddFileSource}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    File
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAddApiSource}
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    API
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                {etlSources.map((source, index) => (
                  <Card key={index} className="p-4 border-2">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className="bg-[#C21807]">
                        {source.source_type === 'database' ? 'Database' : 
                         source.source_type === 'file' ? 'File' : 'API'}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveSource(index)}
                        className="text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    {source.source_type === 'database' && (
                      <div className="space-y-3">
                        <div>
                          <Label>Database Type</Label>
                          <Select
                            value={source.database_type}
                            onValueChange={(value) => handleUpdateSource(index, { ...source, database_type: value })}
                          >
                            <SelectTrigger className="mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="postgresql">PostgreSQL</SelectItem>
                              <SelectItem value="mysql">MySQL</SelectItem>
                              <SelectItem value="mongodb">MongoDB</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Host</Label>
                            <Input
                              value={source.connection.host}
                              onChange={(e) => handleUpdateSource(index, {
                                ...source,
                                connection: { ...source.connection, host: e.target.value }
                              })}
                              className="mt-2"
                            />
                          </div>
                          <div>
                            <Label>Port</Label>
                            <Input
                              type="number"
                              value={source.connection.port}
                              onChange={(e) => handleUpdateSource(index, {
                                ...source,
                                connection: { ...source.connection, port: parseInt(e.target.value) || 5432 }
                              })}
                              className="mt-2"
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Database</Label>
                          <Input
                            value={source.connection.database}
                            onChange={(e) => handleUpdateSource(index, {
                              ...source,
                              connection: { ...source.connection, database: e.target.value }
                            })}
                            className="mt-2"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Username</Label>
                            <Input
                              value={source.connection.username}
                              onChange={(e) => handleUpdateSource(index, {
                                ...source,
                                connection: { ...source.connection, username: e.target.value }
                              })}
                              className="mt-2"
                            />
                          </div>
                          <div>
                            <Label>Password</Label>
                            <Input
                              type="password"
                              value={source.connection.password}
                              onChange={(e) => handleUpdateSource(index, {
                                ...source,
                                connection: { ...source.connection, password: e.target.value }
                              })}
                              className="mt-2"
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Table Name</Label>
                          <Input
                            value={source.table_name}
                            onChange={(e) => handleUpdateSource(index, { ...source, table_name: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                      </div>
                    )}

                    {source.source_type === 'file' && (
                      <div className="space-y-3">
                        <div>
                          <Label>File Type</Label>
                          <Select
                            value={source.file_type}
                            onValueChange={(value) => handleUpdateSource(index, { ...source, file_type: value })}
                          >
                            <SelectTrigger className="mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                              <SelectItem value="csv">CSV</SelectItem>
                              <SelectItem value="json">JSON</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>File Path</Label>
                          <Input
                            value={source.file_path}
                            onChange={(e) => handleUpdateSource(index, { ...source, file_path: e.target.value })}
                            placeholder="C:/path/to/file.xlsx"
                            className="mt-2"
                          />
                        </div>
                      </div>
                    )}

                    {source.source_type === 'api' && (
                      <div className="space-y-3">
                        <div>
                          <Label>API Type</Label>
                          <Input
                            value={source.api_type}
                            onChange={(e) => handleUpdateSource(index, { ...source, api_type: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label>URL</Label>
                          <Input
                            value={source.url}
                            onChange={(e) => handleUpdateSource(index, { ...source, url: e.target.value })}
                            className="mt-2"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Method</Label>
                            <Select
                              value={source.method}
                              onValueChange={(value) => handleUpdateSource(index, { ...source, method: value })}
                            >
                              <SelectTrigger className="mt-2">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="GET">GET</SelectItem>
                                <SelectItem value="POST">POST</SelectItem>
                                <SelectItem value="PUT">PUT</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Auth Token</Label>
                            <Input
                              type="password"
                              value={source.auth_token}
                              onChange={(e) => handleUpdateSource(index, { ...source, auth_token: e.target.value })}
                              className="mt-2"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
                {etlSources.length === 0 && (
                  <p className="text-center text-[#5C5F62] py-8">No data sources added. Click buttons above to add sources.</p>
                )}
              </div>
            </div>

            {/* Target Configuration */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Target (Store Into)</Label>
              <Card className="p-4 border-2">
                <div className="space-y-3">
                  <div>
                    <Label>Database Type</Label>
                    <Select
                      value={etlTarget.database_type}
                      onValueChange={(value) => setEtlTarget({ ...etlTarget, database_type: value })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="postgresql">PostgreSQL</SelectItem>
                        <SelectItem value="mysql">MySQL</SelectItem>
                        <SelectItem value="mongodb">MongoDB</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Host</Label>
                      <Input
                        value={etlTarget.connection.host}
                        onChange={(e) => setEtlTarget({
                          ...etlTarget,
                          connection: { ...etlTarget.connection, host: e.target.value }
                        })}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Port</Label>
                      <Input
                        type="number"
                        value={etlTarget.connection.port}
                        onChange={(e) => setEtlTarget({
                          ...etlTarget,
                          connection: { ...etlTarget.connection, port: parseInt(e.target.value) || 5432 }
                        })}
                        className="mt-2"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Database</Label>
                    <Input
                      value={etlTarget.connection.database}
                      onChange={(e) => setEtlTarget({
                        ...etlTarget,
                        connection: { ...etlTarget.connection, database: e.target.value }
                      })}
                      className="mt-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Username</Label>
                      <Input
                        value={etlTarget.connection.username}
                        onChange={(e) => setEtlTarget({
                          ...etlTarget,
                          connection: { ...etlTarget.connection, username: e.target.value }
                        })}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Password</Label>
                      <Input
                        type="password"
                        value={etlTarget.connection.password}
                        onChange={(e) => setEtlTarget({
                          ...etlTarget,
                          connection: { ...etlTarget.connection, password: e.target.value }
                        })}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowETLDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleRunETL}
              disabled={isETLRunning || etlSources.length === 0}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              {isETLRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Run ETL
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ETL Results Dialog */}
      {etlResponse && (
        <Dialog open={!!etlResponse} onOpenChange={() => setEtlResponse(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>ETL Process Results</DialogTitle>
              <DialogDescription>
                {etlResponse.message}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-700">Status: {etlResponse.target.status}</span>
                </div>
                <p className="text-sm text-green-600">Target: {etlResponse.target.database} / {etlResponse.target.table}</p>
              </div>

              <div>
                <h4 className="font-semibold text-[#1A1A1A] mb-3">Statistics</h4>
                <div className="grid grid-cols-2 gap-3">
                  <Card className="p-3">
                    <p className="text-xs text-[#5C5F62]">Rows Extracted</p>
                    <p className="text-lg font-bold text-[#1A1A1A]">{etlResponse.stats.rows_extracted}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-[#5C5F62]">Rows Loaded</p>
                    <p className="text-lg font-bold text-[#2E7D32]">{etlResponse.stats.rows_loaded}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-[#5C5F62]">Rows Removed</p>
                    <p className="text-lg font-bold text-[#C21807]">{etlResponse.stats.rows_removed}</p>
                  </Card>
                  <Card className="p-3">
                    <p className="text-xs text-[#5C5F62]">Duplicates Removed</p>
                    <p className="text-lg font-bold text-[#1A1A1A]">{etlResponse.stats.duplicates_removed}</p>
                  </Card>
                  <Card className="p-3 col-span-2">
                    <p className="text-xs text-[#5C5F62]">Rows with Nulls Removed</p>
                    <p className="text-lg font-bold text-[#1A1A1A]">{etlResponse.stats.rows_with_nulls_removed}</p>
                  </Card>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-[#1A1A1A] mb-3">Conversion Details</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-[#F5F7FA] rounded">
                    <span className="text-sm text-[#5C5F62]">Date Fields Normalized</span>
                    <Badge>{etlResponse.conversion.date_fields_normalized.length} fields</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-[#F5F7FA] rounded">
                    <span className="text-sm text-[#5C5F62]">Numeric Fields Converted</span>
                    <Badge variant={etlResponse.conversion.numeric_fields_converted ? "default" : "outline"}>
                      {etlResponse.conversion.numeric_fields_converted ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-[#F5F7FA] rounded">
                    <span className="text-sm text-[#5C5F62]">Text Standardized</span>
                    <Badge variant={etlResponse.conversion.text_standardized ? "default" : "outline"}>
                      {etlResponse.conversion.text_standardized ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-[#F5F7FA] rounded">
                    <span className="text-sm text-[#5C5F62]">Conversion Failures</span>
                    <Badge variant={etlResponse.conversion.conversion_failures === 0 ? "default" : "destructive"}>
                      {etlResponse.conversion.conversion_failures}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            <Button onClick={() => setEtlResponse(null)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
              Close
            </Button>
          </DialogContent>
        </Dialog>
      )}

      {/* Database Configuration Dialog */}
      <Dialog open={showDbConfigDialog} onOpenChange={setShowDbConfigDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Database Configuration</DialogTitle>
            <DialogDescription>
              Configure database connection settings for analytics queries
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="dbType">Database Type</Label>
              <Select 
                value={dbConfig.db_type} 
                onValueChange={(value) => setDbConfig({ ...dbConfig, db_type: value })}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="postgresql">PostgreSQL</SelectItem>
                  <SelectItem value="mysql">MySQL</SelectItem>
                  <SelectItem value="mongodb">MongoDB</SelectItem>
                  <SelectItem value="oracle">Oracle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="host">Host</Label>
              <Input
                id="host"
                value={dbConfig.connection.host}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  connection: { ...dbConfig.connection, host: e.target.value }
                })}
                placeholder="127.0.0.1"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="port">Port</Label>
              <Input
                id="port"
                type="number"
                value={dbConfig.connection.port}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  connection: { ...dbConfig.connection, port: parseInt(e.target.value) || 5432 }
                })}
                placeholder="5432"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="database">Database Name</Label>
              <Input
                id="database"
                value={dbConfig.connection.database}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  connection: { ...dbConfig.connection, database: e.target.value }
                })}
                placeholder="ETL_db"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={dbConfig.connection.username}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  connection: { ...dbConfig.connection, username: e.target.value }
                })}
                placeholder="postgres"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={dbConfig.connection.password}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  connection: { ...dbConfig.connection, password: e.target.value }
                })}
                placeholder="Enter password"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="tableName">Table Name</Label>
              <Input
                id="tableName"
                value={dbConfig.table_name}
                onChange={(e) => setDbConfig({
                  ...dbConfig,
                  table_name: e.target.value
                })}
                placeholder="etl_analytics_data"
                className="mt-2"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowDbConfigDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast.success('Database configuration saved!');
                setShowDbConfigDialog(false);
              }} 
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Save Configuration
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
