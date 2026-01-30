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
import { useState } from 'react';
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

type ETLSource = {
  source_type: 'database';
  database_type: 'postgresql' | 'mysql' | 'mariadb' | 'sqlserver' | 'sqlite' | 'oracle' | 'mongodb' | 'cassandra' | 'couchdb' | 'dynamodb' | 'firestore' | 'redis' | 'memcached' | 'elasticsearch' | 'solr' | 'neo4j' | 'influxdb' | 'arangodb' | 'snowflake' | 'bigquery' | 'timescaledb';
  connection: {
    // Core connection fields
    host?: string;
    port: number;
    database?: string;
    username?: string;
    password?: string;
    
    // Optional connection fields for advanced configs
    connection_string?: string;
    connection_url?: string;
    uri?: string;
    base_url?: string;
    url?: string;
    file_path?: string;
    service_name?: string;
    keyspace?: string;
    datacenter?: string;
    auth_source?: string;
    replica_set?: string;
    region?: string;
    endpoint_url?: string;
    access_key_id?: string;
    secret_access_key?: string;
    project_id?: string;
    credential?: string;
    credentials_json?: string;
    index?: string;
    collection?: string;
    cloud_id?: string;
    db_name?: string;
    organization?: string;
    bucket?: string;
    token?: string;
    org?: string;
    dataset?: string;
    location?: string;
    account?: string;
    warehouse?: string;
    role?: string;
    core?: string;
    protocol?: string;
    scheme?: string;
    api_key?: string;
    encrypt?: boolean | string;
    encrypted?: boolean | string;
    srv?: boolean | string;
  };
  table_name: string;
  ssl: 'true' | 'false';
};

// ETL response uses metadata extract response structure
type ETLRunResponse = MetadataExtractResponse;

/**
 * Parse ETL error message and return user-friendly message
 */
function parseETLError(error: unknown): string {
  let errorMessage = 'Unknown error occurred';
  
  if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  }
  
  // Try to parse JSON error response
  try {
    // Check if error message is a JSON string
    const jsonMatch = errorMessage.match(/\{.*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Extract detail field (common in FastAPI/backend errors)
      if (parsed.detail) {
        errorMessage = parsed.detail;
      } else if (parsed.message) {
        errorMessage = parsed.message;
      } else if (parsed.error) {
        errorMessage = parsed.error;
      }
    }
  } catch {
    // If JSON parsing fails, use the original message
  }
  
  // Map common error patterns to user-friendly messages
  const errorMappings: Array<{ pattern: RegExp; message: string }> = [
    {
      pattern: /Invalid host.*Host not in allowed connection types/i,
      message: 'Invalid host address. Please enter a valid hostname or IP address (e.g., localhost, 192.168.1.1, or example.com).',
    },
    {
      pattern: /connection.*refused/i,
      message: 'Connection refused. Please check if the database server is running and the host/port are correct.',
    },
    {
      pattern: /authentication.*failed|invalid.*password|password.*incorrect/i,
      message: 'Authentication failed. Please verify your username and password are correct.',
    },
    {
      pattern: /database.*does not exist|cannot connect to database/i,
      message: 'Database not found. Please verify the database name is correct.',
    },
    {
      pattern: /table.*does not exist|relation.*does not exist/i,
      message: 'Table not found. Please verify the table name exists in the database.',
    },
    {
      pattern: /timeout|timed out/i,
      message: 'Connection timeout. Please check your network connection and try again.',
    },
    {
      pattern: /network.*error|failed to fetch/i,
      message: 'Network error. Please check your internet connection and try again.',
    },
    {
      pattern: /SSL.*required|SSL connection/i,
      message: 'SSL connection required. Please enable SSL in the connection settings.',
    },
    {
      pattern: /port.*invalid|invalid.*port/i,
      message: 'Invalid port number. Please enter a valid port number (e.g., 5432 for PostgreSQL, 3306 for MySQL).',
    },
  ];
  
  // Check if error matches any known pattern
  for (const mapping of errorMappings) {
    if (mapping.pattern.test(errorMessage)) {
      return mapping.message;
    }
  }
  
  // Return the parsed error message (or original if parsing failed)
  return errorMessage;
}

export function Analytics() {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [recentQueries, setRecentQueries] = useState<Array<{ id: number; query: string; time: string; results: number }>>([]);
  const [chartType, setChartType] = useState<'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'histogram' | 'table'>('line');
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showReportsDialog, setShowReportsDialog] = useState(false);
  const isRefreshing = false;
  const [reportName, setReportName] = useState('');
  const [dateRange, setDateRange] = useState('6months');
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [showInsightDetails, setShowInsightDetails] = useState(false);
  const [showDbConfigDialog, setShowDbConfigDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<AnalyticsQueryResponse | null>(null);
  const [tableMetadata, setTableMetadata] = useState<ExtractMetadataResponse | null>(null);
  const [chartConfig, setChartConfig] = useState<{
    data: Array<Record<string, unknown>>;
    xKey: string;
    yKey: string;
  } | null>(null);
  
  // Store ETL credentials and metadata for use in queries
  const [etlCredentials, setEtlCredentials] = useState<{
    db_type: string;
    host: string;
    port: number;
    database_name: string;
    username: string;
    password: string;
    table_name: string;
    ssl: 'true' | 'false';
    // Optional fields
    connection_string?: string;
    encrypt?: boolean | string;
    encrypted?: boolean | string;
    auth_source?: string;
    replica_set?: string;
    region?: string;
    access_key_id?: string;
    secret_access_key?: string;
    endpoint_url?: string;
    uri?: string;
    index?: string;
    project_id?: string;
    dataset?: string;
    location?: string;
    org?: string;
    bucket?: string;
    token?: string;
    keyspace?: string;
    datacenter?: string;
    account?: string;
    warehouse?: string;
    role?: string;
    schema?: string;
    credentials_json?: string;
    core?: string;
    collection?: string;
    base_url?: string;
    protocol?: string;
    cloud_id?: string;
    api_key?: string;
    scheme?: string;
    connection_url?: string;
    srv?: boolean | string;
  } | null>(null);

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
  const [etlSources, setEtlSources] = useState<ETLSource[]>([]);
  
  // Database configuration state
  const [dbConfig, setDbConfig] = useState<DatabaseConfig>({
    db_type: 'postgresql',
    connection: {
      host: '',
      port: 5432,
      database: '',
      username: '',
      password: '',
      ssl: 'false',
    },
    table_name: '',
    ssl: 'false',
  });

  // Get database type configuration
  const getDatabaseTypeConfig = (dbType: string) => {
    return DATABASE_CONFIGS[dbType as keyof typeof DATABASE_CONFIGS] || DATABASE_CONFIGS.postgresql;
  };

  // Validate mandatory fields for current database type
  const validateMandatoryFields = () => {
    const config = getDatabaseTypeConfig(dbConfig.db_type);
    const missing = config.mandatory.filter(field => {
      const value = field === 'table_name'
        ? dbConfig.table_name
        : (dbConfig.connection as Record<string, unknown>)[field];
      return !value || (typeof value === 'string' && value.trim() === '');
    });
    return missing;
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    // Use ETL credentials if available, otherwise fall back to DB config
    const credentials = etlCredentials || {
      db_type: dbConfig.db_type,
      host: dbConfig.connection.host,
      port: dbConfig.connection.port,
      database_name: dbConfig.connection.database,
      username: dbConfig.connection.username,
      password: dbConfig.connection.password,
      table_name: dbConfig.table_name,
      ssl: dbConfig.ssl,
    };

    if (
      !credentials.host ||
      !credentials.database_name ||
      !credentials.username ||
      !credentials.password ||
      !credentials.table_name
    ) {
      toast.error('Please run ETL first to extract metadata, or complete the database configuration.');
      return;
    }

    if (!tableMetadata || !tableMetadata.metadata_table_name) {
      toast.error('Please run ETL first to extract metadata before asking questions.');
      return;
    }

    setIsLoading(true);
    try {
      const payload: NlpToSqlRequest = {
        // Core fields
        db_type: credentials.db_type,
        table_name: credentials.table_name || '',
        metadata_table_name: tableMetadata.metadata_table_name,
        question: searchQuery,
        // Connection fields
        host: credentials.host || '',
        port: credentials.port || 5432,
        database_name: credentials.database_name || '',
        username: credentials.username || '',
        password: credentials.password || '',
        ssl: credentials.ssl === 'true',
        // Optional fields from ETL credentials if available
        ...Object.entries(etlCredentials || {}).reduce((acc, [key, value]) => {
          if (value !== undefined && value !== null && !['db_type', 'host', 'port', 'database_name', 'username', 'password', 'table_name', 'ssl'].includes(key)) {
            acc[key] = value;
          }
          return acc;
        }, {} as Record<string, any>),
      };

      const response = await analyticsApi.nlpToSqlQuery(payload);

      // Helper function to parse results from answer string
      const parseResultsFromAnswer = (answer: string): any[] => {
        if (!answer) return [];
        
        try {
          // Optimized regex pattern for better performance
          const resultsPattern = /\{([^}]+)\}/g;
          const results: any[] = [];
          let match;
          
          while ((match = resultsPattern.exec(answer)) !== null) {
            const dictStr = `{${match[1]}}`;
            try {
              // Replace single quotes with double quotes for JSON parsing
              const jsonStr = dictStr
                .replace(/'/g, '"')
                .replace(/Decimal\(['"]?([^'")]+)['"]?\)/g, '$1'); // Convert Decimal('5.19') to 5.19
              
              const parsed = JSON.parse(jsonStr);
              results.push(parsed);
            } catch (e) {
              // If JSON parsing fails, try manual parsing
              const obj: Record<string, any> = {};
              const pairs = match[1].split(',').map(s => s.trim());
              
              for (const pair of pairs) {
                const colonIndex = pair.indexOf(':');
                if (colonIndex > 0) {
                  let key = pair.substring(0, colonIndex).trim().replace(/['"]/g, '');
                  let value = pair.substring(colonIndex + 1).trim();
                  
                  // Remove quotes from key
                  key = key.replace(/^['"]|['"]$/g, '');
                  
                  // Parse value
                  if (value.startsWith("'") && value.endsWith("'")) {
                    obj[key] = value.slice(1, -1);
                  } else if (value.startsWith('"') && value.endsWith('"')) {
                    obj[key] = value.slice(1, -1);
                  } else if (value.includes('Decimal(')) {
                    const decimalMatch = value.match(/Decimal\(['"]?([^'")]+)['"]?\)/);
                    if (decimalMatch) {
                      obj[key] = parseFloat(decimalMatch[1]);
                    } else {
                      obj[key] = parseFloat(value) || value;
                    }
                  } else {
                    const numValue = parseFloat(value);
                    obj[key] = isNaN(numValue) ? value : numValue;
                  }
                }
              }
              
              if (Object.keys(obj).length > 0) {
                results.push(obj);
              }
            }
          }
          
          return results;
        } catch (error) {
          return [];
        }
      };

      // Extract results from response.results or parse from answer string
      const extractedResults = response.results && response.results.length > 0 
        ? response.results 
        : parseResultsFromAnswer(response.answer || '');

      // Map response to AnalyticsQueryResponse format
      // API returns 'query' for SQL, but we also support legacy 'sql_query'
      const mappedResponse: AnalyticsQueryResponse = {
        question: searchQuery,
        answer: response.answer || response.message || 'No answer generated',
        sql: response.query || response.sql_query || '',
        database: credentials.database_name,
        table: credentials.table_name,
        chart_data: extractedResults,
      };

      setApiResponse(mappedResponse);
      setShowResults(true);

      // Update chart config if we have results
      if (extractedResults && extractedResults.length > 0) {
        // Helper function to convert Decimal objects to numbers
        const convertDecimalToNumber = (value: any): number | any => {
          if (value === null || value === undefined) return value;
          
          // If it's already a number, return as-is
          if (typeof value === 'number') return value;
          
          // Handle string values (including Decimal string representations)
          if (typeof value === 'string') {
            // Check if it looks like a Decimal string representation: Decimal('0.0518...')
            if (value.includes('Decimal(')) {
              const match = value.match(/Decimal\(['"]?([^'")]+)['"]?\)/);
              if (match && match[1]) {
                const numValue = parseFloat(match[1]);
                return isNaN(numValue) ? value : numValue;
              }
            }
            // Try parsing as regular number
            const numValue = parseFloat(value);
            return isNaN(numValue) ? value : numValue;
          }
          
          // Handle object values (Decimal objects from Python)
          if (typeof value === 'object') {
            const strValue = String(value);
            // Check if it looks like a Decimal string representation
            if (strValue.includes('Decimal(')) {
              const match = strValue.match(/Decimal\(['"]?([^'")]+)['"]?\)/);
              if (match && match[1]) {
                const numValue = parseFloat(match[1]);
                return isNaN(numValue) ? value : numValue;
              }
            }
            // Try to extract numeric value from object
            if ('valueOf' in value) {
              try {
                const numValue = parseFloat(String(value.valueOf()));
                if (!isNaN(numValue)) return numValue;
              } catch (error) {
                // Silently handle conversion error
              }
            }
          }
          
          return value;
        };

        // Process results: convert Decimal values to numbers
        const processedResults = extractedResults.map((result: any) => {
          const processed: Record<string, unknown> = {};
          for (const [key, value] of Object.entries(result)) {
            processed[key] = convertDecimalToNumber(value);
          }
          return processed;
        });

        // If backend provided an output_type and axis hints, prefer those for chart selection
        if (response.output_type) {
          const mapOutputToChart = (ot?: string) => {
            if (!ot) return 'table';
            if (ot.includes('line')) return 'line';
            if (ot.includes('bar')) return 'bar';
            if (ot.includes('area')) return 'area';
            if (ot.includes('pie')) return 'pie';
            if (ot.includes('scatter')) return 'scatter';
            if (ot.includes('hist')) return 'histogram';
            if (ot.includes('table')) return 'table';
            return 'table';
          };

          const suggestedChart = mapOutputToChart(response.output_type);
          setChartType(suggestedChart as any);

          // If API provided axis hints, use them
          if (response.x_axis || response.y_axis) {
            setChartConfig({
              data: processedResults,
              xKey: String(response.x_axis || Object.keys(processedResults[0] || {})[0] || ''),
              yKey: String(response.y_axis || Object.keys(processedResults[0] || {})[1] || Object.keys(processedResults[0] || {})[0] || ''),
            });
          }
        }

        if (!response.output_type) {
          const firstResult = processedResults[0];
          const keys = Object.keys(firstResult);
          
          if (keys.length >= 2) {
          // For single-row results, create a chartable format
          if (processedResults.length === 1) {
            // Find numeric keys (excluding the category/identifier key)
            const numericKeys = keys.filter(key => {
              const value = firstResult[key];
              return typeof value === 'number';
            });
            
            // Find category/identifier keys (usually strings or the first key)
            const categoryKeys = keys.filter(key => {
              const value = firstResult[key];
              return typeof value === 'string' && typeof firstResult[key] !== 'number';
            });

            if (numericKeys.length > 0) {
              // Always create a chart if we have numeric keys
              if (numericKeys.length > 1) {
                // Multiple numeric keys - create a multi-metric chart
                const chartData = numericKeys.map(key => ({
                  name: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                  value: firstResult[key] as number,
                  category: categoryKeys[0] ? String(firstResult[categoryKeys[0]]) : 'Metric',
                }));
                
                setChartConfig({
                  data: chartData,
                  xKey: 'name',
                  yKey: 'value',
                });
              } else {
                // Single numeric value - create a simple bar chart
                const categoryName = categoryKeys[0] 
                  ? String(firstResult[categoryKeys[0]]) 
                  : keys[0].replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                
                setChartConfig({
                  data: [{
                    name: categoryName,
                    value: firstResult[numericKeys[0]] as number,
                  }],
                  xKey: 'name',
                  yKey: 'value',
                });
              }
            } else {
              // No numeric keys - try to use first two keys as fallback
              setChartConfig({
                data: processedResults,
                xKey: keys[0],
                yKey: keys[1],
              });
            }
          } else {
            // Multiple rows - intelligently select keys for charting
            // Find the best category key (usually string) for X-axis
            const categoryKey = keys.find(key => {
              const value = firstResult[key];
              return typeof value === 'string' && typeof firstResult[key] !== 'number';
            }) || keys[0]; // Fallback to first key if no string found
            
            // Find numeric keys for Y-axis (prefer percentage, then count, then first numeric)
            // Values should already be converted to numbers by convertDecimalToNumber
            const numericKeys = keys.filter(key => {
              const value = firstResult[key];
              return typeof value === 'number' && !isNaN(value);
            });
            
            // Prefer percentage, then transaction_count, then first numeric key
            const yKey = numericKeys.find(key => 
              key.toLowerCase().includes('percentage') || 
              key.toLowerCase().includes('percent') ||
              key.toLowerCase().includes('rate')
            ) || numericKeys.find(key => 
              key.toLowerCase().includes('count') || 
              key.toLowerCase().includes('total')
            ) || numericKeys[0] || keys[1]; // Fallback to second key if no numeric found
            
            setChartConfig({
              data: processedResults,
              xKey: categoryKey,
              yKey: yKey,
            });
          }
          } else {
            // Even with single key, try to create a simple chart
            if (keys.length === 1) {
              setChartConfig({
                data: processedResults,
                xKey: keys[0],
                yKey: keys[0],
              });
            } else {
              // No keys - set chartConfig to null
              setChartConfig(null);
            }
          }
        }
      } else {
        // No results - clear chartConfig
        setChartConfig(null);
      }

      // Add to recent queries
      const newQuery = {
        id: Date.now(),
        query: searchQuery,
        time: new Date().toLocaleTimeString(),
        results: extractedResults?.length || 0,
      };
      setRecentQueries([newQuery, ...recentQueries.filter(q => q.query !== searchQuery)].slice(0, 10));

      toast.success('Query processed successfully!');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      // Error logged via toast notification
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



  // ETL handlers
  const handleAddDatabaseSource = () => {
    const newSource: ETLSource = {
      source_type: 'database',
      database_type: dbConfig.db_type as ETLSource['database_type'],
      connection: {
        host: dbConfig.connection.host || '',
        port: dbConfig.connection.port || 5432,
        database: dbConfig.connection.database || '',
        username: dbConfig.connection.username || '',
        password: dbConfig.connection.password || '',
      },
      table_name: '',
      ssl: (dbConfig.ssl || dbConfig.connection.ssl || 'false') as 'true' | 'false',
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

    const source = etlSources[0];

    // Validate source fields
    if (
      !source.connection.host ||
      !source.connection.database ||
      !source.connection.username ||
      !source.connection.password ||
      !source.table_name
    ) {
      toast.error('Please fill host, database, username, password and table name for the first data source.');
      return;
    }

    // Build comprehensive payload with all connection fields
    const payload: MetadataExtractRequest = {
      db_type: source.database_type,
      table_name: source.table_name,
      // Core connection fields
      host: source.connection.host,
      port: source.connection.port || 5432,
      database_name: source.connection.database,
      username: source.connection.username,
      password: source.connection.password,
      // Optional connection fields
      ...Object.entries(source.connection).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null && !['host', 'port', 'database', 'username', 'password'].includes(key)) {
          acc[key] = value;
        }
        return acc;
      }, {} as Record<string, any>),
      ssl: source.ssl === 'true',
    };

    setIsETLRunning(true);
    try {
      const response = await analyticsApi.extractMetadata(payload);
      setEtlResponse(response);
      
      // Store metadata and credentials for use in queries
      setTableMetadata({
        metadata_table_name: response.metadata_table_name,
        status: response.status,
        created_at: response.created_at || undefined,
        db_type: response.db_type || source.database_type,
        metadata: response.metadata || [],
      });
      
      setEtlCredentials({
        db_type: source.database_type,
        host: source.connection.host,
        port: source.connection.port,
        database_name: source.connection.database,
        username: source.connection.username,
        password: source.connection.password,
        table_name: source.table_name,
        ssl: source.ssl,
      });
      
      toast.success(response.status === 'success' ? 'Metadata extracted successfully! You can now ask questions.' : 'ETL process completed.');
      setShowETLDialog(false);
    } catch (error: unknown) {
      // Parse error and show user-friendly message
      const userFriendlyMessage = parseETLError(error);
      toast.error('Failed to run ETL', {
        description: userFriendlyMessage,
        duration: 6000,
      });
    } finally {
      setIsETLRunning(false);
    }
  };

  return <AnalyticsStudio />;
}
