// import { PageHeader } from '../../components/ip2/PageHeader';
// import { SearchBar } from '../../components/ip2/SearchBar';
// import { Card } from '../../components/ui/card';
// import { Button } from '../../components/ui/button';
// import { Badge } from '../../components/ui/badge';
// import { Input } from '../../components/ui/input';
// import { Label } from '../../components/ui/label';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '../../components/ui/dialog';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '../../components/ui/select';
// import { 
//   BarChart3, 
//   Download, 
//   Share2, 
//   Save,
//   Filter,
//   RefreshCw,
//   Eye,
//   FileText,
//   Maximize2,
//   Copy,
//   Trash2,
//   Database,
//   Settings,
//   Play,
//   Plus,
//   X,
//   CheckCircle2
// } from 'lucide-react';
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
import analyticsApi, { MetadataExtractRequest, MetadataExtractResponse, NlpToSqlRequest } from '../../api/services/analyticsapi';
import AnalyticsStudio from '../analytics-studio/AnalyticsStudio';

// Database configuration constants
const DATABASE_CONFIGS = {
  firestore: {
    icon: '🔥',
    name: 'Firebase Firestore',
    mandatory: ['project_id', 'table_name'],
    optional: ['host', 'credential', 'credentials_json', 'ssl']
  },
  redis: {
    icon: '🚀',
    name: 'Redis',
    mandatory: ['table_name', 'host', 'port'],
    optional: ['username', 'password', 'ssl']
  },
  memcached: {
    icon: '🧠',
    name: 'Memcached',
    mandatory: ['table_name', 'host', 'port'],
    optional: ['ssl']
  },
  elasticsearch: {
    icon: '🔎',
    name: 'Elasticsearch',
    mandatory: ['table_name', 'host', 'port'],
    optional: ['index', 'username', 'password', 'cloud_id', 'api_key', 'ssl']
  },
  solr: {
    icon: '🔍',
    name: 'Apache Solr',
    mandatory: ['table_name', 'host', 'port', 'collection'],
    optional: ['username', 'password', 'ssl']
  },
  neo4j: {
    icon: '🟢',
    name: 'Neo4j',
    mandatory: ['table_name', 'host', 'port', 'username', 'password'],
    optional: ['db_name', 'ssl']
  },
  influxdb: {
    icon: '📈',
    name: 'InfluxDB',
    mandatory: ['table_name', 'url', 'port', 'organization', 'bucket', 'token'],
    optional: ['ssl']
  },
  postgresql: {
    icon: '🐘',
    name: 'PostgreSQL',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'connection_string']
  },
  mysql: {
    icon: '🐘',
    name: 'MySQL',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'connection_string']
  },
  mariadb: {
    icon: '🐘',
    name: 'MariaDB',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'connection_string']
  },
  sqlserver: {
    icon: '🐘',
    name: 'SQL Server',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'encrypt', 'connection_string']
  },
  sqlite: {
    icon: '📁',
    name: 'SQLite',
    mandatory: ['table_name', 'file_path'],
    optional: ['ssl']
  },
  oracle: {
    icon: '🟠',
    name: 'Oracle DB',
    mandatory: ['table_name', 'host', 'port', 'service_name', 'username', 'password'],
    optional: ['ssl']
  },
  mongodb: {
    icon: '🍃',
    name: 'MongoDB',
    mandatory: ['table_name', 'host', 'port', 'database'],
    optional: ['username', 'password', 'ssl', 'auth_source', 'replica_set', 'connection_string', 'srv']
  },
  cassandra: {
    icon: '🟣',
    name: 'Apache Cassandra',
    mandatory: ['table_name', 'host', 'port', 'keyspace'],
    optional: ['username', 'password', 'ssl', 'datacenter']
  },
  couchdb: {
    icon: '🟤',
    name: 'CouchDB',
    mandatory: ['table_name', 'host', 'port', 'database'],
    optional: ['username', 'password', 'ssl', 'connection_string']
  },
  dynamodb: {
    icon: '☁️',
    name: 'Amazon DynamoDB',
    mandatory: ['table_name', 'region'],
    optional: ['endpoint_url', 'access_key_id', 'secret_access_key', 'ssl']
  },
  arangodb: {
    icon: '🔶',
    name: 'ArangoDB',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'connection_string']
  },
  snowflake: {
    icon: '❄️',
    name: 'Snowflake',
    mandatory: ['table_name', 'account', 'username', 'password'],
    optional: ['warehouse', 'role', 'ssl']
  },
  bigquery: {
    icon: '📊',
    name: 'BigQuery',
    mandatory: ['table_name', 'project_id', 'credentials_json'],
    optional: ['dataset', 'location', 'ssl']
  },
  timescaledb: {
    icon: '⏰',
    name: 'TimescaleDB',
    mandatory: ['table_name', 'host', 'port', 'database', 'username', 'password'],
    optional: ['ssl', 'connection_string']
  }
} as const;

// Local Analytics/ETL types (API removed)
type DatabaseConfig = {
  db_type: 'postgresql' | 'mysql' | 'mariadb' | 'sqlserver' | 'sqlite' | 'oracle' | 'mongodb' | 'cassandra' | 'couchdb' | 'dynamodb' | 'firestore' | 'redis' | 'memcached' | 'elasticsearch' | 'solr' | 'neo4j' | 'influxdb' | 'arangodb' | 'snowflake' | 'bigquery' | 'timescaledb';
  connection: {
    // Common fields
    host?: string;
    port?: number;
    database?: string;
    username?: string;
    password?: string;
    ssl?: 'true' | 'false';
    
    // Connection strings and URLs
    connection_string?: string;
    connection_url?: string;
    uri?: string;
    base_url?: string;
    url?: string;
    
    // SQLite specific
    file_path?: string;
    
    // Oracle specific
    service_name?: string;
    
    // MongoDB/Cassandra specific
    keyspace?: string;
    datacenter?: string;
    auth_source?: string;
    replica_set?: string;
    
    // DynamoDB specific
    region?: string;
    endpoint_url?: string;
    access_key_id?: string;
    secret_access_key?: string;
    
    // Firestore specific
    project_id?: string;
    credential?: string;
    credentials_json?: string;
    
    // Elasticsearch/Solr specific
    index?: string;
    collection?: string;
    cloud_id?: string;
    
    // Neo4j specific
    db_name?: string;
    
    // InfluxDB specific
    organization?: string;
    bucket?: string;
    token?: string;
    org?: string;
    
    // BigQuery specific
    dataset?: string;
    location?: string;
    
    // Snowflake specific
    account?: string;
    warehouse?: string;
    role?: string;
    
    // ArangoDB specific
    core?: string;
    
    // Elasticsearch/API specific
    protocol?: string;
    scheme?: string;
    api_key?: string;
    
    // General optional flags
    encrypt?: boolean | string;
    encrypted?: boolean | string;
    srv?: boolean | string;
  };
  table_name?: string;
  ssl?: 'true' | 'false';
};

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

  return <AnalyticsStudio />;
}
