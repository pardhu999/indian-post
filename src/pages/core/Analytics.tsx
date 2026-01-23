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
  FileText,
  Maximize2,
  Copy,
  Trash2,
  Database,
  Play,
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
  PieChart as RePieChart,
  Pie,
  Cell,
  ScatterChart as ReScatterChart,
  Scatter,
} from 'recharts';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import analyticsApi, { DatabasesResponse } from '../../api/services/analyticsapi';

type ColumnMetadata = {
  name: string;
  data_type: string;
  nullable: boolean;
};

type ExtractMetadataResponse = {
  metadata_table_name: string;
  status: string;
  created_at?: string;
  db_type?: string;
  metadata?: ColumnMetadata[];
};

type AnalyticsQueryResponse = {
  question: string;
  answer: string;
  sql: string;
  database: string;
  table: string;
  chart_data?: Array<Record<string, unknown>>;
};

// ETL response uses metadata extract response structure
type ETLRunResponse = ExtractMetadataResponse;

export function Analytics() {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [recentQueries, setRecentQueries] = useState<Array<{ id: number; query: string; time: string; results: number }>>([]);
  const [chartType] = useState<'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'histogram' | 'table'>('line');
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showReportsDialog, setShowReportsDialog] = useState(false);
  const isRefreshing = false;
  const [reportName, setReportName] = useState('');
  const [dateRange, setDateRange] = useState('6months');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [showInsightDetails, setShowInsightDetails] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<AnalyticsQueryResponse | null>(null);
  const [tableMetadata, setTableMetadata] = useState<ExtractMetadataResponse | null>(null);
  const [chartConfig, setChartConfig] = useState<{
    data: Array<Record<string, unknown>>;
    xKey: string;
    yKey: string;
  } | null>(null);
  
  // State for new API structure
  const [databases, setDatabases] = useState<DatabasesResponse | null>(null);
  const [selectedDbId, setSelectedDbId] = useState<string>('');
  const [availableTables, setAvailableTables] = useState<string[]>([]);
  const [selectedTableNames, setSelectedTableNames] = useState<string[]>([]);
  const [metadataTableName, setMetadataTableName] = useState<string>('');
  
  // Load databases on component mount
  useEffect(() => {
    const loadDatabases = async () => {
      try {
        const dbResponse = await analyticsApi.getDatabases();
        setDatabases(dbResponse);
        if (dbResponse.databases.length > 0) {
          setSelectedDbId(dbResponse.databases[0].dbId);
        }
      } catch (error) {
        console.error('Failed to load databases:', error);
      }
    };
    loadDatabases();
  }, []);
  
  // Load tables when database changes
  useEffect(() => {
    const loadTables = async () => {
      if (!selectedDbId) return;
      try {
        const tablesResponse = await analyticsApi.getTables(selectedDbId);
        setAvailableTables(tablesResponse.tables);
      } catch (error) {
        console.error('Failed to load tables:', error);
      }
    };
    if (selectedDbId) {
      loadTables();
    }
  }, [selectedDbId]);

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

    // Extended chart renderers for pie, scatter, histogram, table
    const renderExtendedChart = () => {
      if (!chartConfig || chartConfig.data.length === 0) return null;

      if (chartType === 'pie') {
        // Expect data format: [{ name: 'Category', value: 123 }, ...]
        const COLORS = ['#C21807', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6'];
        return (
          <RePieChart>
            <Pie data={chartConfig.data} dataKey={chartConfig.yKey} nameKey={chartConfig.xKey} outerRadius={120} fill="#C21807">
              {chartConfig.data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </RePieChart>
        );
      }

      if (chartType === 'scatter') {
        return (
          <ReScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={chartConfig.xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Scatter data={chartConfig.data} fill="#C21807" />
          </ReScatterChart>
        );
      }

      if (chartType === 'histogram') {
        // Render histogram as a bar chart (expect binned data)
        return (
          <BarChart data={chartConfig.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={chartConfig.xKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={chartConfig.yKey} fill="#C21807" />
          </BarChart>
        );
      }

      if (chartType === 'table') {
        return (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#F5F7FA]">
                  {Object.keys(chartConfig.data[0] || {}).map((k) => (
                    <th key={k} className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chartConfig.data.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F5F7FA]">
                    {Object.keys(row).map((k) => (
                      <td key={k} className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">{String(row[k])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      return null;
    };
  
  // ETL state
  const [showETLDialog, setShowETLDialog] = useState(false);
  const [isETLRunning, setIsETLRunning] = useState(false);
  const [etlResponse, setEtlResponse] = useState<ETLRunResponse | null>(null);
  


  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    if (!selectedDbId || selectedTableNames.length === 0 || !metadataTableName) {
      toast.error('Please run ETL first to extract metadata before asking questions.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await analyticsApi.nlpToSqlQuery(
        selectedDbId,
        selectedTableNames,
        metadataTableName,
        searchQuery
      );

      // Map response to AnalyticsQueryResponse format
      const mappedResponse: AnalyticsQueryResponse = {
        question: searchQuery,
        answer: response.answer || 'No answer generated',
        sql: response.sql || '',
        database: selectedDbId,
        table: selectedTableNames.join(', '),
        chart_data: response.results || [],
      };

      setApiResponse(mappedResponse);
      setShowResults(true);

      // Update chart config if we have results
      if (response.results && response.results.length > 0) {
        const processedResults = response.results;
        const firstResult = processedResults[0];
        const keys = Object.keys(firstResult);
        
        if (keys.length >= 2) {
          setChartConfig({
            data: processedResults,
            xKey: keys[0],
            yKey: keys[1],
          });
        } else if (keys.length === 1) {
          setChartConfig({
            data: processedResults,
            xKey: keys[0],
            yKey: keys[0],
          });
        }
      } else {
        setChartConfig(null);
      }

      // Add to recent queries
      const newQuery = {
        id: Date.now(),
        query: searchQuery,
        time: new Date().toLocaleTimeString(),
        results: response.results?.length || 0,
      };
      setRecentQueries([newQuery, ...recentQueries.filter(q => q.query !== searchQuery)].slice(0, 10));

      toast.success('Query processed successfully!');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      toast.error(`Failed to process query: ${errorMessage}`);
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

    toast.error('Analytics refresh is disabled because the backend Analytics API has been removed.');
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

  // Utility function for clipboard operations
  const copyToClipboard = (text: string, successMessage: string) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success(successMessage);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
    document.body.removeChild(textArea);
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
    
    copyToClipboard(dataToCopy, 'Data copied to clipboard!');
  };

  const handleViewReports = () => {
    setShowReportsDialog(true);
  };

  const handleDeleteQuery = (id: number) => {
    setRecentQueries(recentQueries.filter(q => q.id !== id));
    toast.success('Query removed from history');
  };

  const handleRunETL = async () => {
    if (!selectedDbId || selectedTableNames.length === 0) {
      toast.error('Please select a database and at least one table');
      return;
    }

    setIsETLRunning(true);
    try {
      const response = await analyticsApi.extractMetadata(selectedDbId, selectedTableNames);
      
      setEtlResponse({
        metadata_table_name: response.metadata_table_name,
        status: response.status,
        created_at: response.created_at,
        db_type: response.db_type,
        metadata: response.tables.flatMap(table => 
          table.columns.map(col => ({
            name: col.name,
            data_type: col.data_type,
            nullable: col.nullable
          }))
        )
      });
      
      // Store metadata for use in queries
      setTableMetadata({
        metadata_table_name: response.metadata_table_name,
        status: response.status,
        created_at: response.created_at,
        db_type: response.db_type,
        metadata: response.tables.flatMap(table => 
          table.columns.map(col => ({
            name: col.name,
            data_type: col.data_type,
            nullable: col.nullable
          }))
        )
      });
      
      setMetadataTableName(response.metadata_table_name);
      
      toast.success(`ETL completed successfully! Metadata extracted for ${selectedTableNames.length} table(s). You can now ask questions.`);
      setShowETLDialog(false);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to run ETL process';
      toast.error(errorMessage);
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
                  {['pie','scatter','histogram','table'].includes(chartType) ? (renderExtendedChart() || <div />) : renderChart()}
                </ResponsiveContainer>
              </div>
            ) : apiResponse?.chart_data && apiResponse.chart_data.length > 0 ? (
              <div className="p-8 text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="text-lg font-semibold text-[#1A1A1A] mb-4 break-words">
                    {apiResponse.answer || 'Query Result'}
                  </div>
                  <div className="mt-4 p-4 bg-[#F5F7FA] rounded-lg text-left">
                    <pre className="text-sm text-[#5C5F62] whitespace-pre-wrap break-all">
                      {JSON.stringify(apiResponse.chart_data, null, 2)}
                    </pre>
                  </div>
                  <p className="text-[#5C5F62] mt-4 text-sm">
                    This result could not be converted into a chart. For charts, try a query that returns
                    multiple rows or a list of values.
                  </p>
                </div>
              </div>
            ) : apiResponse?.answer ? (
              <div className="p-8 text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="text-lg font-semibold text-[#1A1A1A] mb-4 break-words">
                    {apiResponse.answer}
                  </div>
                  <p className="text-[#5C5F62] mt-4 text-sm">
                    No chart data available for visualization.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-[#5C5F62]">
                No data available to visualize
              </div>
            )}
          </Card>

          {/* Database Information & Metadata */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Database Information</h3>
              <Badge className="bg-[#C21807]/10 text-[#C21807]">
                {tableMetadata?.status || 'Connected'}
              </Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                <Database className="w-4 h-4 text-[#C21807]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">Database</p>
                  <p className="text-xs text-[#5C5F62]">{apiResponse?.database || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                <Database className="w-4 h-4 text-[#C21807]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1A1A1A]">Table</p>
                  <p className="text-xs text-[#5C5F62]">{apiResponse?.table || 'N/A'}</p>
                </div>
              </div>
              {tableMetadata?.metadata_table_name && (
                <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                  <Database className="w-4 h-4 text-[#C21807]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1A1A1A]">Metadata Table</p>
                    <p className="text-xs text-[#5C5F62]">{tableMetadata.metadata_table_name}</p>
                  </div>
                </div>
              )}
              {tableMetadata?.created_at && (
                <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                  <Database className="w-4 h-4 text-[#C21807]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1A1A1A]">Metadata Created</p>
                    <p className="text-xs text-[#5C5F62]">{tableMetadata.created_at}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Table Schema / Column Metadata */}
            {tableMetadata?.metadata && tableMetadata.metadata.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-medium text-[#1A1A1A] mb-4">Table Schema</h4>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#F5F7FA]">
                        <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Column Name</th>
                        <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Data Type</th>
                        <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Nullable</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableMetadata.metadata.map((column, index) => (
                        <tr key={index} className="hover:bg-[#F5F7FA]">
                          <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">{column.name}</td>
                          <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">
                            <Badge variant="outline">{column.data_type}</Badge>
                          </td>
                          <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">
                            <Badge variant={column.nullable ? "outline" : "default"}>
                              {column.nullable ? 'Yes' : 'No'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Card>
        </>
      ) : (
        <>
          <Card className="p-16 bg-white rounded-xl shadow-sm border-none text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Start Your Analysis</h3>
              <p className="text-[#5C5F62] mb-6">
                {tableMetadata ? 'Connected to database. Ready to answer questions!' : 'Run ETL first to extract metadata, then start asking questions.'}
              </p>
              <div className="space-y-2 text-left mb-6">
                <div className="p-3 bg-[#F5F7FA] rounded-lg text-sm text-[#5C5F62]">
                  "Show me delivery trends for the last 6 months"
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg text-sm text-[#5C5F62]">
                  "Compare regional performance by revenue"
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg text-sm text-[#5C5F62]">
                  "What are the top 10 postal codes by volume?"
                </div>
              </div>
              {tableMetadata?.metadata && tableMetadata.metadata.length > 0 && (
                <div className="mt-4 p-4 bg-[#F5F7FA] rounded-lg text-left">
                  <p className="text-sm font-medium text-[#1A1A1A] mb-2">Available Columns ({tableMetadata.metadata.length}):</p>
                  <div className="flex flex-wrap gap-2">
                    {tableMetadata.metadata.slice(0, 10).map((col, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {col.name}
                      </Badge>
                    ))}
                    {tableMetadata.metadata.length > 10 && (
                      <Badge variant="outline" className="text-xs">
                        +{tableMetadata.metadata.length - 10} more
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Metadata Table - Full Schema Display after ETL */}
          {tableMetadata?.metadata && tableMetadata.metadata.length > 0 && (
            <Card className="p-6 bg-white rounded-xl shadow-sm border-none mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-medium text-[#1A1A1A]">Database Schema</h3>
                <Badge className="bg-[#10B981]/10 text-[#10B981]">
                  {tableMetadata.metadata.length} columns
                </Badge>
              </div>
              
              <div className="mb-4 p-4 bg-[#F5F7FA] rounded-lg">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {tableMetadata.metadata_table_name && (
                    <div>
                      <p className="font-medium text-[#1A1A1A]">Metadata Table</p>
                      <p className="text-[#5C5F62]">{tableMetadata.metadata_table_name}</p>
                    </div>
                  )}
                  {tableMetadata.status && (
                    <div>
                      <p className="font-medium text-[#1A1A1A]">Status</p>
                      <p className="text-[#10B981]">{tableMetadata.status}</p>
                    </div>
                  )}
                  {tableMetadata.created_at && (
                    <div>
                      <p className="font-medium text-[#1A1A1A]">Created At</p>
                      <p className="text-[#5C5F62]">{tableMetadata.created_at}</p>
                    </div>
                  )}
                  {tableMetadata.db_type && (
                    <div>
                      <p className="font-medium text-[#1A1A1A]">Database Type</p>
                      <p className="text-[#5C5F62]">{tableMetadata.db_type}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-[#F5F7FA]">
                      <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Column Name</th>
                      <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Data Type</th>
                      <th className="text-left p-3 text-sm font-medium text-[#1A1A1A] border border-[#E0E3E6]">Nullable</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableMetadata.metadata.map((column, index) => (
                      <tr key={index} className="hover:bg-[#F5F7FA]">
                        <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">{column.name}</td>
                        <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">
                          <Badge variant="outline">{column.data_type}</Badge>
                        </td>
                        <td className="p-3 text-sm text-[#5C5F62] border border-[#E0E3E6]">
                          <Badge variant={column.nullable ? "outline" : "default"}>
                            {column.nullable ? 'Yes' : 'No'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </>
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
            {tableMetadata?.metadata && tableMetadata.metadata.length > 0 && (
              <div>
                <Label className="mb-2 block">Filter by Column</Label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {tableMetadata.metadata
                    .filter(col => col.data_type === 'TEXT' || col.data_type === 'INTEGER')
                    .map((column, index) => (
                      <label key={index} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedDepartments.includes(column.name)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedDepartments([...selectedDepartments, column.name]);
                            } else {
                              setSelectedDepartments(selectedDepartments.filter(d => d !== column.name));
                            }
                          }}
                          className="rounded"
                        />
                        <span className="text-sm">{column.name}</span>
                        <Badge variant="outline" className="text-xs">{column.data_type}</Badge>
                      </label>
                    ))}
                </div>
              </div>
            )}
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
              Detailed insight generated from your analytics query
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Full AI answer */}
            <div className="p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-lg">
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Insight</h4>
              <p className="text-sm text-[#5C5F62] whitespace-pre-wrap">
                {apiResponse?.answer || 'No insight available for this query.'}
              </p>
            </div>

            {/* Generated SQL */}
            <div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Generated SQL Query</h4>
              <div className="p-3 bg-[#F5F7FA] rounded-lg">
                <code className="text-sm text-[#1A1A1A] whitespace-pre-wrap break-all">
                  {apiResponse?.sql || 'No SQL query available'}
                </code>
              </div>
            </div>

            {/* Database metadata */}
            <div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Database Information</h4>
              <div className="space-y-2 text-sm text-[#5C5F62]">
                <p>
                  Database: {apiResponse?.database || 'N/A'}
                </p>
                <p>
                  Table: {apiResponse?.table || 'N/A'}
                </p>
                {tableMetadata?.metadata_table_name && (
                  <p>
                    Metadata Table: {tableMetadata.metadata_table_name}
                  </p>
                )}
                {tableMetadata?.status && (
                  <p>
                    Status: <Badge variant="outline">{tableMetadata.status}</Badge>
                  </p>
                )}
              </div>
            </div>
            
            {/* Column Metadata in Details */}
            {tableMetadata?.metadata && tableMetadata.metadata.length > 0 && (
              <div>
                <h4 className="font-semibold text-[#1A1A1A] mb-2">Table Columns</h4>
                <div className="max-h-48 overflow-y-auto">
                  <div className="space-y-1">
                    {tableMetadata.metadata.map((column, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-[#F5F7FA] rounded">
                        <span className="text-sm text-[#1A1A1A]">{column.name}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{column.data_type}</Badge>
                          <Badge variant={column.nullable ? "outline" : "default"} className="text-xs">
                            {column.nullable ? 'Nullable' : 'Required'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Button onClick={() => setShowInsightDetails(false)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* ETL Run Dialog */}
      <Dialog open={showETLDialog} onOpenChange={setShowETLDialog}>
        <DialogContent className="max-w-2xl h-[90vh] flex flex-col">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle>Run ETL Process</DialogTitle>
            <DialogDescription>
              Configure data sources and target for ETL process
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 space-y-6 py-4 overflow-y-auto">
            {/* Database Selection */}
            <div>
              <Label className="text-base font-semibold mb-4 block">Select Database</Label>
              <Select value={selectedDbId} onValueChange={setSelectedDbId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a database" />
                </SelectTrigger>
                <SelectContent>
                  {databases?.databases.map((db) => (
                    <SelectItem key={db.dbId} value={db.dbId}>
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{db.displayName}</div>
                          <div className="text-xs text-gray-500">{db.dbType} • {db.status}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Table Selection */}
            {selectedDbId && availableTables.length > 0 && (
              <div>
                <Label className="text-base font-semibold mb-4 block">Select Tables</Label>
                <div className="space-y-2 max-h-48 overflow-y-auto border rounded-lg p-3">
                  {availableTables.map((table) => (
                    <label key={table} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTableNames.includes(table)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTableNames([...selectedTableNames, table]);
                          } else {
                            setSelectedTableNames(selectedTableNames.filter(t => t !== table));
                          }
                        }}
                        className="w-4 h-4 text-[#C21807] border-gray-300 rounded focus:ring-[#C21807]"
                      />
                      <FileText className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium">{table}</span>
                    </label>
                  ))}
                </div>
                {selectedTableNames.length > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    {selectedTableNames.length} table(s) selected
                  </p>
                )}
              </div>
            )}

            {/* Selected Configuration Display */}
            {selectedDbId && selectedTableNames.length > 0 && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Selected Configuration</h4>
                <div className="space-y-1 text-sm text-blue-800">
                  <p><strong>Database:</strong> {databases?.databases.find(db => db.dbId === selectedDbId)?.displayName}</p>
                  <p><strong>Type:</strong> {databases?.databases.find(db => db.dbId === selectedDbId)?.dbType}</p>
                  <p><strong>Tables:</strong> {selectedTableNames.join(', ')}</p>
                  <p><strong>Host:</strong> {databases?.databases.find(db => db.dbId === selectedDbId)?.status}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t bg-white">
            <Button variant="outline" onClick={() => setShowETLDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleRunETL}
              disabled={isETLRunning || !selectedDbId || selectedTableNames.length === 0}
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
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>ETL Metadata Extraction Result</DialogTitle>
              <DialogDescription>
                {etlResponse.status === 'success'
                  ? 'Metadata extracted successfully from the selected table.'
                  : etlResponse.status || 'Metadata extraction completed.'}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              {etlResponse.metadata_table_name && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-700">
                      Metadata Table: {etlResponse.metadata_table_name}
                    </span>
                  </div>
                  {etlResponse.created_at && (
                    <p className="text-xs text-green-700">
                      Created at: {etlResponse.created_at}
                    </p>
                  )}
                </div>
              )}

              {etlResponse.metadata && etlResponse.metadata.length > 0 && (
                <div>
                  <h4 className="font-semibold text-[#1A1A1A] mb-2">Columns</h4>
                  <div className="max-h-72 overflow-y-auto border rounded-lg">
                    <div className="grid grid-cols-3 px-4 py-2 text-xs font-semibold text-[#5C5F62] bg-[#F5F7FA]">
                      <span>Name</span>
                      <span>Data Type</span>
                      <span>Nullable</span>
                    </div>
                    <div className="divide-y">
                      {etlResponse.metadata.map((column, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-3 px-4 py-2 text-sm items-center"
                        >
                          <span className="text-[#1A1A1A]">{column.name}</span>
                          <span className="text-xs">
                            <Badge variant="outline">{column.data_type}</Badge>
                          </span>
                          <span className="text-xs">
                            <Badge variant={column.nullable ? 'outline' : 'default'}>
                              {column.nullable ? 'Nullable' : 'Required'}
                            </Badge>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Button
              onClick={() => setEtlResponse(null)}
              className="w-full bg-[#C21807] hover:bg-[#A11505]"
            >
              Close
            </Button>
          </DialogContent>
        </Dialog>
      )}


    </div>
  );
}
