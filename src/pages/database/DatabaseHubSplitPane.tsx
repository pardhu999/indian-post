import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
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
  TabsList,
  TabsTrigger,
  TabsContent,
} from '../../components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  Database,
  Server,
  Cloud,
  CheckCircle2,
  XCircle,
  Loader2,
  Plus,
  RefreshCw,
  Activity,
  Clock,
  Trash2,
  Eye,
  Link2,
  TableIcon,
  Search,
  ChevronRight,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  Binary,
  AlignLeft,
  Download,
  ChevronLeft,
  Play,
  TrendingUp,
  X,
  Wifi,
  HardDrive,
  Layers,
  FileJson,
  GitBranch,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Progress } from '../../components/ui/progress';
import { Switch } from '../../components/ui/switch';
import { ScrollArea } from '../../components/ui/scroll-area';
import { TreeView } from '../../components/ip2/TreeView';
import { generateDatabaseHierarchy, HierarchyNode } from '../../utils/databaseHierarchy';
import { Textarea } from '../../components/ui/textarea';
import {
  connectionsService,
  DatabaseConnection as ApiConnection,
  DatabaseObjectsResponse,
  TableDetailsResponse,
  CreateConnectionRequest,
} from '../../api/services/database/connections.service';

// Database definitions - Complete catalog of 20+ databases
const databases = [
  // RELATIONAL DATABASES
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    description: 'Advanced open-source relational database',
    icon: Database,
    category: 'Relational',
    defaultPort: '5432',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    description: 'Popular open-source relational database',
    icon: Database,
    category: 'Relational',
    defaultPort: '3306',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'mariadb',
    name: 'MariaDB',
    description: 'MySQL-compatible relational database',
    icon: Database,
    category: 'Relational',
    defaultPort: '3306',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'oracle',
    name: 'Oracle Database',
    description: 'Enterprise relational database',
    icon: Database,
    category: 'Relational',
    defaultPort: '1521',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    description: 'Microsoft relational database',
    icon: Database,
    category: 'Relational',
    defaultPort: '1433',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    description: 'Lightweight file-based database',
    icon: HardDrive,
    category: 'Relational',
    defaultPort: '0',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: false,
  },

  // NOSQL DATABASES
  {
    id: 'mongodb',
    name: 'MongoDB',
    description: 'Document-oriented NoSQL database',
    icon: FileJson,
    category: 'NoSQL',
    defaultPort: '27017',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'cassandra',
    name: 'Apache Cassandra',
    description: 'Wide-column NoSQL database',
    icon: Layers,
    category: 'NoSQL',
    defaultPort: '9042',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'couchdb',
    name: 'CouchDB',
    description: 'Document-oriented NoSQL database',
    icon: FileJson,
    category: 'NoSQL',
    defaultPort: '5984',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'dynamodb',
    name: 'DynamoDB',
    description: 'AWS managed NoSQL database',
    icon: Cloud,
    category: 'NoSQL',
    defaultPort: '8000',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'firebase',
    name: 'Firebase Firestore',
    description: 'Google cloud NoSQL database',
    icon: Cloud,
    category: 'NoSQL',
    defaultPort: '443',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'arangodb',
    name: 'ArangoDB',
    description: 'Multi-model NoSQL database',
    icon: FileJson,
    category: 'NoSQL',
    defaultPort: '8529',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },

  // CACHE / IN-MEMORY
  {
    id: 'redis',
    name: 'Redis',
    description: 'In-memory data structure store',
    icon: Activity,
    category: 'Cache',
    defaultPort: '6379',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'memcached',
    name: 'Memcached',
    description: 'Distributed memory caching system',
    icon: Activity,
    category: 'Cache',
    defaultPort: '11211',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: false,
  },

  // SEARCH ENGINES
  {
    id: 'elasticsearch',
    name: 'Elasticsearch',
    description: 'Distributed search and analytics engine',
    icon: Search,
    category: 'Search',
    defaultPort: '9200',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'solr',
    name: 'Apache Solr',
    description: 'Enterprise search platform',
    icon: Search,
    category: 'Search',
    defaultPort: '8983',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: true,
  },

  // GRAPH DATABASES
  {
    id: 'neo4j',
    name: 'Neo4j',
    description: 'Native graph database',
    icon: GitBranch,
    category: 'Graph',
    defaultPort: '7687',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },

  // TIME-SERIES DATABASES
  {
    id: 'influxdb',
    name: 'InfluxDB',
    description: 'Time-series database',
    icon: TrendingUp,
    category: 'Time-Series',
    defaultPort: '8086',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'timescaledb',
    name: 'TimescaleDB',
    description: 'PostgreSQL-based time-series database',
    icon: Clock,
    category: 'Time-Series',
    defaultPort: '5432',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },

  // CLOUD DATA WAREHOUSES
  {
    id: 'snowflake',
    name: 'Snowflake',
    description: 'Cloud data warehouse',
    icon: Cloud,
    category: 'Warehouse',
    defaultPort: '443',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'bigquery',
    name: 'Google BigQuery',
    description: 'Serverless data warehouse',
    icon: Cloud,
    category: 'Warehouse',
    defaultPort: '443',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'redshift',
    name: 'Amazon Redshift',
    description: 'AWS cloud data warehouse',
    icon: Cloud,
    category: 'Warehouse',
    defaultPort: '5439',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
];

interface Connection {
  id: string;
  dbType: string;
  dbTypeId: string;
  dbName: string;
  host: string;
  port: string;
  username: string;
  connectionString: string;
  status: 'connected' | 'disconnected';
  lastSync: string;
  health: number;
}

interface TestResult {
  success: boolean;
  message: string;
  responseTime?: number;
  serverVersion?: string;
  errors?: string[];
}

interface DatabaseHubProps {
  onNavigate?: (page: string, params?: any) => void;
}

export function DatabaseHubSplitPane({ onNavigate }: DatabaseHubProps = {}) {
  const [selectedDatabase, setSelectedDatabase] = useState<typeof databases[0] | null>(null);
  const [showConnectDialog, setShowConnectDialog] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [testProgress, setTestProgress] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Split pane state
  const [showHierarchy, setShowHierarchy] = useState(false);
  const [currentConnection, setCurrentConnection] = useState<Connection | null>(null);
  const [hierarchyData, setHierarchyData] = useState<HierarchyNode | null>(null);
  const [selectedTableName, setSelectedTableName] = useState<string | null>(null);
  const [selectedTableType, setSelectedTableType] = useState<string | null>(null);
  const [isLoadingHierarchy, setIsLoadingHierarchy] = useState(false);
  const [isLoadingTableData, setIsLoadingTableData] = useState(false);
  
  // Table viewer state
  const [activeTab, setActiveTab] = useState('data');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [customQuery, setCustomQuery] = useState('');
  const [isExecutingQuery, setIsExecutingQuery] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [tableData, setTableData] = useState<any[]>([]);
  const [tableColumns, setTableColumns] = useState<any[]>([]);
  const [tableMetadata, setTableMetadata] = useState<any>(null);

  const [connectionForm, setConnectionForm] = useState({
    host: '',
    port: '',
    database: '',
    username: '',
    password: '',
    useSSL: false,
    credentialsJson: '',
    projectId: '',
  });

  const [activeConnections, setActiveConnections] = useState<Connection[]>([]);

  const isSQLite = selectedDatabase?.id === 'sqlite';
  const isOracle = selectedDatabase?.id === 'oracle';
  const isDynamoDB = selectedDatabase?.id === 'dynamodb';
  const isCassandra = selectedDatabase?.id === 'cassandra';
  const isRedis = selectedDatabase?.id === 'redis';
  const isBigQuery = selectedDatabase?.id === 'bigquery';
  const isFirestore = selectedDatabase?.id === 'firebase';
  const isInflux = selectedDatabase?.id === 'influxdb';
  const isNeo4j = selectedDatabase?.id === 'neo4j';

  // Load existing connections from backend on mount
  useEffect(() => {
    const loadConnections = async () => {
      try {
        const apiConnections = await connectionsService.getAll();

        const mapped: Connection[] = apiConnections.map((conn: ApiConnection) => {
          const dbDef = databases.find(d => d.id === conn.db_type);
          return {
            id: conn.id,
            dbType: dbDef?.name || conn.db_type,
            dbTypeId: conn.db_type,
            dbName: conn.database || conn.name,
            host: conn.host || 'N/A',
            port: dbDef?.defaultPort || '0',
            username: '',
            connectionString: '',
            status: conn.status === 'active' ? 'connected' : 'disconnected',
            lastSync: 'Just now',
            health: 100,
          };
        });

        setActiveConnections(mapped);
      } catch (error) {
        console.error('Failed to load database connections', error);
        toast.error('Failed to load database connections');
      }
    };

    loadConnections();
  }, []);

  // Form validation
  const validateForm = (): boolean => {
    if (!selectedDatabase) return false;

    if (isBigQuery || isFirestore) {
      if (!connectionForm.credentialsJson) return false;
      if (!connectionForm.projectId) return false;
      return true;
    }

    if (isDynamoDB) {
      if (!connectionForm.host) return false; // region
      if (!connectionForm.username) return false; // access key id
      if (!connectionForm.password) return false; // secret access key
      return true;
    }

    if (!isSQLite && !isDynamoDB && !isBigQuery && !isFirestore && !isInflux && !connectionForm.host) return false;
    if (!isSQLite && !isDynamoDB && !isBigQuery && !isFirestore && !isInflux && !connectionForm.port) return false;
    if (selectedDatabase.requiresDatabase && !isNeo4j && !isBigQuery && !isFirestore && !isInflux && !connectionForm.database) return false;
    if (isCassandra && !connectionForm.database) return false;
    if (isRedis && !connectionForm.database) return false; // Redis DB
    if (!isSQLite && !isDynamoDB && !isRedis && !isBigQuery && !isFirestore && !isInflux && selectedDatabase.requiresAuth && !connectionForm.username) {
      return false;
    }
    return true;
  };

  // Test connection
  const handleTestConnection = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsTesting(true);
    setTestResult(null);
    setTestProgress(0);
    const toastId = toast.loading('Testing connection...');

    try {
      // Simulate multi-step validation
      const steps = [
        { message: 'Resolving host...', duration: 500 },
        { message: 'Establishing TCP connection...', duration: 800 },
        { message: 'Authenticating...', duration: 600 },
        { message: 'Verifying database...', duration: 400 },
      ];

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, steps[i].duration));
        setTestProgress(((i + 1) / steps.length) * 100);
      }

      // Simulate success (90% success rate)
      const success = Math.random() > 0.1;

      if (success) {
        const result: TestResult = {
          success: true,
          message: 'Connection successful!',
          responseTime: Math.floor(Math.random() * 50) + 20,
          serverVersion: selectedDatabase?.id === 'postgresql' ? '15.4' : '8.0.35',
        };
        setTestResult(result);
        toast.success('Connection test passed!', {
          description: `Response time: ${result.responseTime}ms`,
          id: toastId,
        });
      } else {
        const result: TestResult = {
          success: false,
          message: 'Connection failed',
          errors: ['Host unreachable', 'Check firewall settings'],
        };
        setTestResult(result);
        toast.error('Connection test failed', { id: toastId });
      }
    } catch (error) {
      toast.error('Connection test failed', { id: toastId });
    } finally {
      setIsTesting(false);
      setTestProgress(0);
    }
  };

  // Connect database via backend
  const handleConnect = async () => {
    if (!validateForm()) {
      toast.error('Please fix the form errors before connecting');
      return;
    }

    if (!selectedDatabase) {
      toast.error('Please select a database type');
      return;
    }

    setIsConnecting(true);
    const toastId = toast.loading('Establishing connection...');

    try {
      const isSQLiteDb = selectedDatabase.id === 'sqlite';

      let connectionPayload: CreateConnectionRequest['connection'];

      if (isSQLiteDb) {
        connectionPayload = {
          file_path: connectionForm.database,
          ssl: connectionForm.useSSL,
        };
      } else if (selectedDatabase.id === 'dynamodb') {
        // DynamoDB uses region and AWS credentials
        connectionPayload = {
          region: connectionForm.host,
          access_key: connectionForm.username,
          secret_key: connectionForm.password,
          ssl: connectionForm.useSSL,
        };
      } else if (selectedDatabase.id === 'cassandra') {
        // For Cassandra, treat keyspace (stored in database field) as database for backend
        connectionPayload = {
          host: connectionForm.host,
          port: parseInt(connectionForm.port || selectedDatabase.defaultPort || '0', 10),
          database: connectionForm.database,
          username: connectionForm.username,
          password: connectionForm.password,
          ssl: connectionForm.useSSL,
        };
      } else if (selectedDatabase.id === 'oracle') {
        // For Oracle, send service_name instead of database
        connectionPayload = {
          host: connectionForm.host,
          port: parseInt(connectionForm.port || selectedDatabase.defaultPort || '0', 10),
          service_name: connectionForm.database,
          username: connectionForm.username,
          password: connectionForm.password,
          ssl: connectionForm.useSSL,
        };
      } else if (selectedDatabase.id === 'bigquery' || selectedDatabase.id === 'firebase') {
        // BigQuery and Firestore use credentials JSON and project ID
        connectionPayload = {
          credentials_json: connectionForm.credentialsJson,
          project_id: connectionForm.projectId,
          ssl: connectionForm.useSSL,
        };
      } else if (selectedDatabase.id === 'influxdb') {
        // InfluxDB uses URL, Org, and Token
        connectionPayload = {
          host: connectionForm.host,
          port: parseInt(connectionForm.port || selectedDatabase.defaultPort || '0', 10),
          org: connectionForm.database,
          token: connectionForm.username,
          ssl: connectionForm.useSSL,
        };
      } else {
        connectionPayload = {
          host: connectionForm.host,
          port: parseInt(connectionForm.port || selectedDatabase.defaultPort || '0', 10),
          database: connectionForm.database,
          username: connectionForm.username,
          password: connectionForm.password,
          ssl: connectionForm.useSSL,
        };
      }

      const payload: CreateConnectionRequest = {
        db_type: selectedDatabase.id as ApiConnection['db_type'],
        connection: connectionPayload,
      };

      const created = await connectionsService.create(payload);

      const newConnection: Connection = {
        id: created.id,
        dbType: selectedDatabase.name,
        dbTypeId: selectedDatabase.id,
        dbName: connectionForm.database || created.name,
        host: connectionForm.host,
        port: connectionForm.port || selectedDatabase.defaultPort || '0',
        username: connectionForm.username,
        connectionString: `${selectedDatabase.id}://${connectionForm.host}:${connectionForm.port || selectedDatabase.defaultPort}`,
        status: created.status === 'connected' ? 'connected' : 'disconnected',
        lastSync: 'Just now',
        health: created.status === 'connected' ? 100 : 0,
      };

      setActiveConnections(prev => [...prev, newConnection]);

      toast.success('Connected successfully!', {
        description: `${newConnection.dbName} is now active`,
        id: toastId,
      });

      setShowConnectDialog(false);
      setConnectionForm({
        host: '',
        port: '',
        database: '',
        username: '',
        password: '',
        useSSL: false,
        credentialsJson: '',
        projectId: '',
      });
      setTestResult(null);
    } catch (error) {
      console.error('Failed to connect', error);
      toast.error('Failed to connect', { id: toastId });
    } finally {
      setIsConnecting(false);
    }
  };

  // Handle exploring database (opens split pane, loads live schema where possible)
  const handleExploreDatabase = async (connection: Connection) => {
    setCurrentConnection(connection);
    setShowHierarchy(true);
    setIsLoadingHierarchy(true);
    setSelectedTableName(null);
    
    const toastId = toast.loading('Loading database schema...');

    try {
      let hierarchy: HierarchyNode | null = null;

      try {
        // Try to load real objects from backend first
        const objects: DatabaseObjectsResponse = await connectionsService.getObjects(connection.id);

        hierarchy = {
          id: `db-${connection.id}`,
          name: objects.database_info.name,
          type: 'database',
          children: Object.entries(objects.schemas).map(([schemaName, details]) => ({
            id: `schema-${schemaName}`,
            name: schemaName,
            type: 'schema',
            children: [
              ...details.tables.map((tableName) => ({
                id: `table-${schemaName}-${tableName}`,
                name: tableName,
                type: 'table' as const,
              })),
            ],
          })),
        };
      } catch {
        // Fallback to simulated hierarchy if backend objects are not available
        hierarchy = generateDatabaseHierarchy(connection.dbTypeId, connection.dbName);
      }

      setHierarchyData(hierarchy);

      const countTables = (node: HierarchyNode): number => {
        let count = 0;
        if (['table', 'view', 'collection', 'index', 'measurement', 'node', 'relationship'].includes(node.type)) {
          count = 1;
        }
        if (node.children) {
          count += node.children.reduce((sum, child) => sum + countTables(child), 0);
        }
        return count;
      };

      const tableCount = hierarchy ? countTables(hierarchy) : 0;
      toast.success(`Loaded database hierarchy (${tableCount} objects)`, { id: toastId });
    } catch (error) {
      console.error('Failed to load database schema', error);
      toast.error('Failed to load database schema', { id: toastId });
    } finally {
      setIsLoadingHierarchy(false);
    }
  };

  // Handle table selection from tree
  const handleTableClick = async (tableName: string, nodeType: string) => {
    setSelectedTableName(tableName);
    setSelectedTableType(nodeType);
    setIsLoadingTableData(true);
    setActiveTab('data');
    setCurrentPage(1);
    setSearchQuery('');

    try {
      if (!currentConnection) {
        throw new Error('No active connection');
      }

      // Fetch live table schema; backend currently does not provide row data
      const details: TableDetailsResponse = await connectionsService.getTableDetails(
        currentConnection.id,
        tableName
      );

      const columns = details.columns.map((col) => ({
        name: col.name,
        type: col.data_type,
        nullable: col.nullable,
        primaryKey: col.constraints?.includes('PRIMARY KEY') ?? false,
      }));

      setTableColumns(columns);
      // No mock/sample rows – wait for real backend support
      setTableData([]);
      setTableMetadata({
        rowCount: 0,
        size: '-',
        lastUpdated: '-',
      });
    } catch (error) {
      console.error('Failed to load table data', error);
      toast.error('Failed to load table data');
    } finally {
      setIsLoadingTableData(false);
    }
  };

  // Close split pane
  const handleCloseSplitPane = () => {
    setShowHierarchy(false);
    setCurrentConnection(null);
    setHierarchyData(null);
    setSelectedTableName(null);
  };

  // Get type icon for columns
  const getTypeIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('int') || lowerType.includes('number')) {
      return <Hash className="w-3 h-3" />;
    } else if (lowerType.includes('varchar') || lowerType.includes('text')) {
      return <Type className="w-3 h-3" />;
    } else if (lowerType.includes('date') || lowerType.includes('time')) {
      return <Calendar className="w-3 h-3" />;
    } else if (lowerType.includes('bool')) {
      return <ToggleLeft className="w-3 h-3" />;
    } else if (lowerType.includes('binary') || lowerType.includes('blob')) {
      return <Binary className="w-3 h-3" />;
    } else if (lowerType.includes('json')) {
      return <FileJson className="w-3 h-3" />;
    }
    return <AlignLeft className="w-3 h-3" />;
  };

  // Filter and paginate data
  const filteredData = tableData.filter(row => {
    if (!searchQuery) return true;
    return Object.values(row).some(value => 
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  const handleExecuteQuery = async () => {
    if (!customQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    setIsExecutingQuery(true);
    try {
      // Backend query execution endpoint not wired yet for this view
      toast.info('Query execution is not yet connected to the backend API');
    } finally {
      setIsExecutingQuery(false);
    }
  };

  const filteredDatabases = selectedCategory === 'All'
    ? databases
    : databases.filter(db => db.category === selectedCategory);

  return (
    <div className="bg-[#F4F6FA] min-h-screen">
      {!showHierarchy ? (
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <PageHeader
            title="Database Hub"
            subtitle="Connect and manage all your databases"
            icon={Database}
            actions={
              <Button
                onClick={() => setShowConnectDialog(true)}
                className="bg-[#C21807] hover:bg-[#A11505] gap-2"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Connection</span>
              </Button>
            }
          />

          {/* Active Connections Grid */}
          {activeConnections.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-[#1A1A1A] mb-4">Active Connections</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeConnections.map((connection) => (
                  <Card key={connection.id} className="p-6 hover:shadow-lg transition-shadow bg-white border-none">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                          <Database className="w-6 h-6 text-[#C21807]" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#1A1A1A]">{connection.dbName}</h3>
                          <p className="text-sm text-[#5C5F62]">{connection.dbType}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Connected</Badge>
                    </div>
                    
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-[#5C5F62]">
                        <Server className="w-4 h-4" />
                        <span>{connection.host}:{connection.port}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#5C5F62]">
                        <Clock className="w-4 h-4" />
                        <span>Last sync: {connection.lastSync}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
                        onClick={() => handleExploreDatabase(connection)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Explore
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setActiveConnections(activeConnections.filter(c => c.id !== connection.id));
                          toast.success('Connection removed');
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Database Catalog */}
          <div>
            <h2 className="text-xl font-semibold text-[#1A1A1A] mb-4">Database Catalog</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['All', 'Relational', 'NoSQL', 'Cache', 'Search', 'Graph', 'Time-Series', 'Warehouse'].map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Database Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredDatabases.map((db) => (
                <Card
                  key={db.id}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white border-none"
                  onClick={() => {
                    setSelectedDatabase(db);
                    setConnectionForm({
                      ...connectionForm,
                      port: db.defaultPort,
                    });
                    setShowConnectDialog(true);
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                      <db.icon className="w-5 h-5 text-[#C21807]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A]">{db.name}</h3>
                      <Badge variant="outline" className="text-xs">{db.category}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-[#5C5F62]">{db.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // Split Pane View - Fixed height with proper scrolling
        <div className="fixed inset-0 z-50 bg-[#F4F6FA] flex flex-col overflow-hidden">
          {/* Header - Fixed */}
          <div className="bg-white border-b border-[#E0E3E6] px-4 md:px-6 py-3 md:py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCloseSplitPane}
                className="gap-2 hover:bg-[#F5F7FA] flex-shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden md:inline">Back to Connections</span>
              </Button>
              <div className="hidden md:block h-6 w-px bg-[#E0E3E6] flex-shrink-0" />
              <div className="flex items-center gap-2 md:gap-3 min-w-0">
                <Database className="w-4 h-4 md:w-5 md:h-5 text-[#C21807] flex-shrink-0" />
                <div className="min-w-0">
                  <h1 className="font-semibold text-[#1A1A1A] text-sm md:text-base truncate">{currentConnection?.dbName}</h1>
                  <p className="text-xs md:text-sm text-[#5C5F62] truncate">{currentConnection?.dbType} • {currentConnection?.host}</p>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCloseSplitPane}
              className="flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Split Pane Content - Scrollable */}
          <div className="flex-1 flex overflow-hidden min-h-0">
            {/* Left Sidebar - Hierarchy */}
            <div className="w-64 md:w-72 lg:w-80 xl:w-96 bg-white border-r border-[#E0E3E6] flex flex-col overflow-hidden flex-shrink-0">
              <div className="p-3 md:p-4 border-b border-[#E0E3E6] flex-shrink-0">
                <h3 className="font-semibold text-[#1A1A1A] mb-2 md:mb-3 text-sm md:text-base">Database Explorer</h3>
                <Input
                  placeholder="Search objects..."
                  className="text-sm"
                />
              </div>
              
              <div className="flex-1 overflow-y-auto overflow-x-hidden">
                {isLoadingHierarchy ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 text-[#C21807] animate-spin mb-4" />
                    <p className="text-sm text-[#5C5F62]">Loading schema...</p>
                  </div>
                ) : hierarchyData ? (
                  <div className="p-2">
                    <TreeView
                      node={hierarchyData}
                      onTableClick={handleTableClick}
                    />
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-[#5C5F62]">
                    No schema data available
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel - Table Details */}
            <div className="flex-1 flex flex-col bg-[#F4F6FA] overflow-hidden min-w-0">
              {selectedTableName ? (
                <>
                  {/* Table Header - Fixed */}
                  <div className="bg-white border-b border-[#E0E3E6] px-4 md:px-6 py-3 md:py-4 flex-shrink-0">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
                        <TableIcon className="w-4 h-4 md:w-5 md:h-5 text-[#C21807] flex-shrink-0" />
                        <div className="min-w-0">
                          <h2 className="font-semibold text-[#1A1A1A] text-sm md:text-base truncate">{selectedTableName}</h2>
                          <p className="text-xs md:text-sm text-[#5C5F62] truncate">
                            {tableMetadata && `${tableMetadata.rowCount.toLocaleString()} rows • ${tableMetadata.size}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button variant="outline" size="sm" onClick={() => handleTableClick(selectedTableName, selectedTableType || 'table')}>
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="hidden md:flex">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Tabs - Fixed */}
                  <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
                      <div className="bg-white border-b px-4 md:px-6 flex-shrink-0">
                        <TabsList className="bg-transparent border-b-0 h-auto p-0">
                          <TabsTrigger 
                            value="data"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#C21807] rounded-none text-xs md:text-sm px-3 md:px-4"
                          >
                            <HardDrive className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            <span className="hidden sm:inline">Data</span>
                          </TabsTrigger>
                          <TabsTrigger 
                            value="schema"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#C21807] rounded-none text-xs md:text-sm px-3 md:px-4"
                          >
                            <Layers className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            <span className="hidden sm:inline">Schema</span>
                          </TabsTrigger>
                          <TabsTrigger 
                            value="query"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#C21807] rounded-none text-xs md:text-sm px-3 md:px-4"
                          >
                            <Play className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            <span className="hidden sm:inline">Query</span>
                          </TabsTrigger>
                          <TabsTrigger 
                            value="stats"
                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#C21807] rounded-none text-xs md:text-sm px-3 md:px-4"
                          >
                            <TrendingUp className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                            <span className="hidden sm:inline">Stats</span>
                          </TabsTrigger>
                        </TabsList>
                      </div>

                      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6">
                        {/* Data Tab */}
                        <TabsContent value="data" className="m-0 space-y-4">
                          {isLoadingTableData ? (
                            <div className="flex items-center justify-center py-20">
                              <Loader2 className="w-8 h-8 text-[#C21807] animate-spin" />
                            </div>
                          ) : (
                            <>
                              {/* Toolbar */}
                              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                <div className="flex-1 relative">
                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5C5F62]" />
                                  <Input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search in table..."
                                    className="pl-9 border-[#E0E3E6]"
                                  />
                                </div>
                                <Select value={String(rowsPerPage)} onValueChange={(v) => setRowsPerPage(Number(v))}>
                                  <SelectTrigger className="w-full sm:w-32 border-[#E0E3E6]">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="10">10 rows</SelectItem>
                                    <SelectItem value="25">25 rows</SelectItem>
                                    <SelectItem value="50">50 rows</SelectItem>
                                    <SelectItem value="100">100 rows</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              {/* Data Table */}
                              <Card className="border-none">
                                <div className="overflow-auto max-h-[60vh]">
                                  <Table>
                                    <TableHeader className="bg-[#F5F7FA] sticky top-0 z-10">
                                      <TableRow>
                                        {tableColumns.map((column, index) => (
                                          <TableHead key={index} className="font-semibold whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                              {getTypeIcon(column.type)}
                                              <span className="text-xs md:text-sm">{column.name}</span>
                                              {column.primaryKey && (
                                                <Badge className="text-xs bg-[#C21807]/10 text-[#C21807]">PK</Badge>
                                              )}
                                            </div>
                                          </TableHead>
                                        ))}
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {paginatedData.map((row, rowIndex) => (
                                        <TableRow key={rowIndex} className="hover:bg-[#F5F7FA]">
                                          {tableColumns.map((column, colIndex) => (
                                            <TableCell key={colIndex} className="whitespace-nowrap">
                                              {row[column.name] === null ? (
                                                <span className="text-[#5C5F62] italic text-xs md:text-sm">NULL</span>
                                              ) : typeof row[column.name] === 'boolean' ? (
                                                <Badge variant="outline" className={row[column.name] ? 'text-[#2E7D32]' : 'text-[#5C5F62]'}>
                                                  {String(row[column.name])}
                                                </Badge>
                                              ) : (
                                                <span className="text-xs md:text-sm">{String(row[column.name])}</span>
                                              )}
                                            </TableCell>
                                          ))}
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                </div>
                              </Card>

                              {/* Pagination */}
                              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                                <p className="text-xs md:text-sm text-[#5C5F62]">
                                  Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} rows
                                </p>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                  >
                                    <ChevronLeft className="w-4 h-4" />
                                  </Button>
                                  <span className="text-xs md:text-sm text-[#5C5F62]">
                                    Page {currentPage} of {totalPages}
                                  </span>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                    disabled={currentPage === totalPages}
                                  >
                                    <ChevronRight className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </>
                          )}
                        </TabsContent>

                        {/* Schema Tab */}
                        <TabsContent value="schema" className="m-0">
                          <Card className="border-none">
                            <div className="overflow-auto max-h-[70vh]">
                              <Table>
                                <TableHeader className="bg-[#F5F7FA] sticky top-0">
                                  <TableRow>
                                    <TableHead className="whitespace-nowrap">Column Name</TableHead>
                                    <TableHead className="whitespace-nowrap">Data Type</TableHead>
                                    <TableHead className="whitespace-nowrap">Nullable</TableHead>
                                    <TableHead className="whitespace-nowrap">Keys</TableHead>
                                    <TableHead className="whitespace-nowrap">Default</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {tableColumns.map((column, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-mono whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                          {getTypeIcon(column.type)}
                                          <span className="text-xs md:text-sm">{column.name}</span>
                                        </div>
                                      </TableCell>
                                      <TableCell className="whitespace-nowrap">
                                        <code className="text-xs bg-[#F5F7FA] px-2 py-1 rounded">
                                          {column.type}
                                        </code>
                                      </TableCell>
                                      <TableCell>
                                        <Badge variant="outline" className={column.nullable ? 'text-[#F5C518]' : 'text-[#2E7D32]'}>
                                          {column.nullable ? 'Yes' : 'No'}
                                        </Badge>
                                      </TableCell>
                                      <TableCell>
                                        {column.primaryKey && (
                                          <Badge className="text-xs bg-[#C21807]/10 text-[#C21807]">PK</Badge>
                                        )}
                                      </TableCell>
                                      <TableCell className="text-xs md:text-sm text-[#5C5F62]">
                                        {column.defaultValue || '-'}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </Card>
                        </TabsContent>

                        {/* Query Tab */}
                        <TabsContent value="query" className="m-0 space-y-4">
                          <div>
                            <Label className="mb-2 block">SQL Query</Label>
                            <Textarea
                              value={customQuery}
                              onChange={(e) => setCustomQuery(e.target.value)}
                              placeholder={`SELECT * FROM ${selectedTableName} WHERE ...`}
                              className="font-mono text-sm min-h-[200px] border-[#E0E3E6]"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button
                              onClick={handleExecuteQuery}
                              disabled={isExecutingQuery}
                              className="bg-[#C21807] hover:bg-[#A11505]"
                            >
                              {isExecutingQuery ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Executing...
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4 mr-2" />
                                  Execute Query
                                </>
                              )}
                            </Button>
                            <Button variant="outline" onClick={() => setCustomQuery('')}>
                              Clear
                            </Button>
                          </div>

                          {/* Query Templates */}
                          <div>
                            <h4 className="text-sm font-medium text-[#1A1A1A] mb-3">Quick Templates</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <Card
                                className="p-3 md:p-4 cursor-pointer hover:border-[#C21807] transition-colors border"
                                onClick={() => setCustomQuery(`SELECT * FROM ${selectedTableName} LIMIT 100;`)}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <Eye className="w-4 h-4 text-[#C21807]" />
                                  <span className="font-medium text-xs md:text-sm">Select All</span>
                                </div>
                                <code className="text-xs text-[#5C5F62] break-all">SELECT * FROM {selectedTableName}</code>
                              </Card>
                              
                              <Card
                                className="p-3 md:p-4 cursor-pointer hover:border-[#C21807] transition-colors border"
                                onClick={() => setCustomQuery(`SELECT COUNT(*) FROM ${selectedTableName};`)}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <Hash className="w-4 h-4 text-[#C21807]" />
                                  <span className="font-medium text-xs md:text-sm">Count Rows</span>
                                </div>
                                <code className="text-xs text-[#5C5F62]">SELECT COUNT(*)</code>
                              </Card>
                            </div>
                          </div>
                        </TabsContent>

                        {/* Statistics Tab */}
                        <TabsContent value="stats" className="m-0">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                            <Card className="p-6 bg-gradient-to-br from-[#C21807]/5 to-[#C21807]/10 border-none">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#C21807]/20 flex items-center justify-center">
                                  <Activity className="w-6 h-6 text-[#C21807]" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-[#1A1A1A]">Table Activity</h4>
                                  <p className="text-sm text-[#5C5F62]">Last 24 hours</p>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">Reads</span>
                                  <span className="font-semibold">12,456</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">Writes</span>
                                  <span className="font-semibold">3,245</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">Updates</span>
                                  <span className="font-semibold">892</span>
                                </div>
                              </div>
                            </Card>

                            <Card className="p-6 bg-gradient-to-br from-[#2E7D32]/5 to-[#2E7D32]/10 border-none">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#2E7D32]/20 flex items-center justify-center">
                                  <TrendingUp className="w-6 h-6 text-[#2E7D32]" />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-[#1A1A1A]">Growth</h4>
                                  <p className="text-sm text-[#5C5F62]">This month</p>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">New Rows</span>
                                  <span className="font-semibold text-[#2E7D32]">+1,234</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">Size Growth</span>
                                  <span className="font-semibold text-[#2E7D32]">+245 KB</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-sm text-[#5C5F62]">Growth Rate</span>
                                  <span className="font-semibold text-[#2E7D32]">+7.8%</span>
                                </div>
                              </div>
                            </Card>
                          </div>
                        </TabsContent>
                      </div>
                    </Tabs>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <TableIcon className="w-16 h-16 text-[#5C5F62] mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">Select a Table</h3>
                    <p className="text-sm text-[#5C5F62]">
                      Choose a table from the left sidebar to view its data and schema
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Connect Dialog */}
      <Dialog open={showConnectDialog} onOpenChange={setShowConnectDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl text-[#1A1A1A]">
              Connect to {selectedDatabase?.name}
            </DialogTitle>
            <DialogDescription className="text-[#5C5F62]">
              Enter the connection details for your {selectedDatabase?.name} database
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Host / Region / URL */}
            {!isDynamoDB && !isBigQuery && !isFirestore && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="host">{isInflux ? 'URL *' : 'Host'}</Label>
                  <Input
                    id="host"
                    value={connectionForm.host}
                    onChange={(e) => setConnectionForm({ ...connectionForm, host: e.target.value })}
                    placeholder={isInflux ? 'http://localhost:8086' : 'localhost'}
                    className="border-[#E0E3E6]"
                  />
                </div>
                <div>
                  <Label htmlFor="port">Port</Label>
                  <Input
                    id="port"
                    value={connectionForm.port}
                    onChange={(e) => setConnectionForm({ ...connectionForm, port: e.target.value })}
                    placeholder={selectedDatabase?.defaultPort}
                    className="border-[#E0E3E6]"
                  />
                </div>
              </div>
            )}

            {/* DynamoDB Region */}
            {isDynamoDB && (
              <div>
                <Label htmlFor="region">Region *</Label>
                <Input
                  id="region"
                  value={connectionForm.host}
                  onChange={(e) => setConnectionForm({ ...connectionForm, host: e.target.value })}
                  placeholder="ap-south-1"
                  className="border-[#E0E3E6]"
                />
              </div>
            )}

            {/* Database / Service Name / Keyspace / Org */}
            {selectedDatabase?.requiresDatabase && !isDynamoDB && !isBigQuery && !isFirestore && (
              <div>
                <Label htmlFor="database">
                  {isSQLite
                    ? 'Database File Path *'
                    : isOracle
                      ? 'Service Name *'
                      : isCassandra
                        ? 'Keyspace *'
                        : isNeo4j
                          ? 'Database Name'
                          : isInflux
                            ? 'Org *'
                            : 'Database Name *'}
                </Label>
                <Input
                  id="database"
                  value={connectionForm.database}
                  onChange={(e) => setConnectionForm({ ...connectionForm, database: e.target.value })}
                  placeholder={
                    isSQLite
                      ? 'path/to/database.sqlite'
                      : isOracle
                        ? 'your_service_name'
                        : isCassandra
                          ? 'your_keyspace'
                          : isInflux
                            ? 'your_org'
                            : 'my_database'
                  }
                  className="border-[#E0E3E6]"
                />
              </div>
            )}

            {selectedDatabase?.requiresAuth && (
              <>
                {!isRedis && !isBigQuery && !isFirestore && (
                  <div>
                    <Label htmlFor="username">
                      {isDynamoDB ? 'Access Key ID *' : isInflux ? 'Token *' : 'Username'}
                    </Label>
                    <Input
                      id="username"
                      value={connectionForm.username}
                      onChange={(e) => setConnectionForm({ ...connectionForm, username: e.target.value })}
                      placeholder={isDynamoDB ? 'AKIA...' : isInflux ? 'influx_token' : 'admin'}
                      className="border-[#E0E3E6]"
                    />
                  </div>
                )}

                {isRedis && (
                  <div>
                    <Label htmlFor="redis-db">
                      DB (varchar) *
                    </Label>
                    <Input
                      id="redis-db"
                      value={connectionForm.database}
                      onChange={(e) => setConnectionForm({ ...connectionForm, database: e.target.value })}
                      placeholder="0"
                      className="border-[#E0E3E6]"
                    />
                  </div>
                )}
                {!isBigQuery && !isFirestore && !isInflux && (
                  <div>
                    <Label htmlFor="password">
                      {isDynamoDB ? 'Secret Access Key *' : 'Password'}
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={connectionForm.password}
                      onChange={(e) => setConnectionForm({ ...connectionForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="border-[#E0E3E6]"
                    />
                  </div>
                )}

                {/* BigQuery / Firestore credentials & project ID */}
                {(isBigQuery || isFirestore) && (
                  <>
                    <div>
                      <Label htmlFor="bq-credentials">Credential *</Label>
                      <Input
                        id="bq-credentials"
                        value={connectionForm.credentialsJson}
                        onChange={(e) => setConnectionForm({ ...connectionForm, credentialsJson: e.target.value })}
                        placeholder="./service_account.json"
                        className="border-[#E0E3E6]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="bq-project">Project ID *</Label>
                      <Input
                        id="bq-project"
                        value={connectionForm.projectId}
                        onChange={(e) => setConnectionForm({ ...connectionForm, projectId: e.target.value })}
                        placeholder="my-bigquery-project"
                        className="border-[#E0E3E6]"
                      />
                    </div>
                  </>
                )}
              </>
            )}

            {selectedDatabase?.requiresSSL && (
              <div className="flex items-center gap-2">
                <Switch
                  checked={connectionForm.useSSL}
                  onCheckedChange={(checked) => setConnectionForm({ ...connectionForm, useSSL: checked })}
                />
                <Label>Use SSL Connection</Label>
              </div>
            )}

            {/* Test Progress */}
            {isTesting && (
              <div className="space-y-2">
                <Progress value={testProgress} className="h-2" />
                <p className="text-sm text-[#5C5F62]">Testing connection...</p>
              </div>
            )}

            {/* Test Result */}
            {testResult && (
              <div
                className={`flex flex-col gap-2 p-3 rounded-lg ${
                  testResult.success
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  {testResult.success ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-sm font-medium text-green-700 block">
                          {testResult.message}
                        </span>
                        {testResult.responseTime && (
                          <p className="text-xs text-green-600 mt-1">
                            Response time: {testResult.responseTime}ms
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-sm font-medium text-red-700 block">
                          {testResult.message}
                        </span>
                        {testResult.errors && testResult.errors.length > 0 && (
                          <ul className="text-xs text-red-600 mt-1 space-y-1">
                            {testResult.errors.map((error, index) => (
                              <li key={index}>• {error}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-[#E0E3E6]">
            <Button
              variant="outline"
              onClick={() => setShowConnectDialog(false)}
              className="flex-1"
              disabled={isTesting || isConnecting}
            >
              Cancel
            </Button>

            <Button
              variant="outline"
              onClick={handleTestConnection}
              disabled={isTesting || isConnecting}
              className="flex-1"
            >
              {isTesting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4 mr-2" />
                  Test Connection
                </>
              )}
            </Button>

            <Button
              onClick={handleConnect}
              disabled={isTesting || isConnecting}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 mr-2" />
                  Connect
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
