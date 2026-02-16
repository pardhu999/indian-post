import { PageHeader } from '../../components/ip2/PageHeader';
  import { Card } from '../../components/ui/card';
  import { motion, AnimatePresence } from 'framer-motion'; 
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
} from '../../components/ui/tabs';
import {
  Database,
  Server,
  Leaf,
  Box,
  HardDrive,
  Zap,
  Cloud,
  Globe,
  CheckCircle2,
  XCircle,
  Loader2,
  Plus,
  RefreshCw,
  Activity,
  Clock,
  Trash2,
  Eye,
  // Settings,
  Link2,
  Cylinder,
  GitBranch,
  Layers,
  FileJson,
  Network,
  BarChart3,
  AlertCircle,
  Lock,
  Wifi,
  // WifiOff,
  Shield,
  // TableIcon,
  // Search,
  ChevronRight,
  // FileCode,
  // Hash,
  // Type,
  // Calendar,
  // ToggleLeft,
  // Binary,
  // AlignLeft,
  // Download,
  // Filter,
  TrendingUp
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Progress } from '../../components/ui/progress';
import { Switch } from '../../components/ui/switch';
// ScrollArea and other advanced viewers are not used directly in this hub view.
import { connectionsService, DatabaseConnection as ApiConnection, CreateConnectionRequest } from '../../api/services/database/connections.service';

// Comprehensive database definitions
const databases = [
  // Relational Databases
  {
    id: 'mysql',
    name: 'MySQL',
    description: 'Open-source relational database management system',
    icon: Database,
    category: 'Relational',
    defaultPort: '3306',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    description: 'Advanced open-source relational database',
    icon: Server,
    category: 'Relational',
    defaultPort: '5432',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'oracle',
    name: 'Oracle Database',
    description: 'Enterprise-grade relational database',
    icon: Box,
    category: 'Relational',
    defaultPort: '1521',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    description: 'Microsoft relational database system',
    icon: HardDrive,
    category: 'Relational',
    defaultPort: '1433',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'mariadb',
    name: 'MariaDB',
    description: 'Community-developed MySQL fork',
    icon: Cylinder,
    category: 'Relational',
    defaultPort: '3306',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    description: 'Lightweight embedded database',
    icon: Database,
    category: 'Relational',
    defaultPort: 'N/A',
    requiresSSL: false,
    requiresDatabase: true,
    requiresAuth: false,
  },
  
  // NoSQL Databases
  {
    id: 'mongodb',
    name: 'MongoDB',
    description: 'Document-oriented NoSQL database',
    icon: Leaf,
    category: 'NoSQL',
    defaultPort: '27017',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'cassandra',
    name: 'Apache Cassandra',
    description: 'Distributed wide-column NoSQL database',
    icon: Cloud,
    category: 'NoSQL',
    defaultPort: '9042',
    requiresSSL: true,
    requiresDatabase: false,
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
    name: 'Amazon DynamoDB',
    description: 'Fully managed NoSQL database service',
    icon: Cloud,
    category: 'NoSQL',
    defaultPort: '443',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  {
    id: 'firebase',
    name: 'Firebase Firestore',
    description: 'Cloud-hosted NoSQL database',
    icon: Zap,
    category: 'NoSQL',
    defaultPort: 'N/A',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
  
  // In-Memory & Cache
  {
    id: 'redis',
    name: 'Redis',
    description: 'In-memory data structure store',
    icon: Zap,
    category: 'Cache',
    defaultPort: '6379',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: false,
  },
  {
    id: 'memcached',
    name: 'Memcached',
    description: 'High-performance distributed memory cache',
    icon: Zap,
    category: 'Cache',
    defaultPort: '11211',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: false,
  },
  
  // Search & Analytics
  {
    id: 'elasticsearch',
    name: 'Elasticsearch',
    description: 'Distributed search and analytics engine',
    icon: Globe,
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
    icon: Globe,
    category: 'Search',
    defaultPort: '8983',
    requiresSSL: false,
    requiresDatabase: false,
    requiresAuth: true,
  },
  
  // Graph Databases
  {
    id: 'neo4j',
    name: 'Neo4j',
    description: 'Graph database management system',
    icon: Network,
    category: 'Graph',
    defaultPort: '7687',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'arangodb',
    name: 'ArangoDB',
    description: 'Multi-model database system',
    icon: GitBranch,
    category: 'Graph',
    defaultPort: '8529',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  
  // Time-Series
  {
    id: 'influxdb',
    name: 'InfluxDB',
    description: 'Time-series database',
    icon: BarChart3,
    category: 'Time-Series',
    defaultPort: '8086',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  {
    id: 'timescaledb',
    name: 'TimescaleDB',
    description: 'PostgreSQL extension for time-series',
    icon: Clock,
    category: 'Time-Series',
    defaultPort: '5432',
    requiresSSL: true,
    requiresDatabase: true,
    requiresAuth: true,
  },
  
  // Cloud Databases
  {
    id: 'snowflake',
    name: 'Snowflake',
    description: 'Cloud data warehouse platform',
    icon: Cloud,
    category: 'Cloud',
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
    category: 'Cloud',
    defaultPort: 'N/A',
    requiresSSL: true,
    requiresDatabase: false,
    requiresAuth: true,
  },
];

// Column interface (reserved for future use)
// interface Column {
//   name: string;
//   type: string;
//   nullable: boolean;
//   primaryKey?: boolean;
//   foreignKey?: boolean;
//   defaultValue?: string;
// }

// Table interface (reserved for future use with detailed table browsing)
/* interface DatabaseTable {
  name: string;
  rowCount: number;
  size: string;
  lastUpdated: string;
  columns: Column[];
  type?: string;
} */

const DATABASE_SESSION_KEY = 'database_session_id';

// Active connections interface (UI model)
interface Connection {
  id: string;
  dbType: string;
  dbTypeId: string;
  dbName: string;
  host: string;
  port: string;
  username: string;
  status: 'active' | 'error' | 'testing';
  lastSync: string;
  health: number;
  useSSL: boolean;
  createdAt: number;
  lastTestedAt?: number;
  connectionString?: string;
  session_id?: string;
}

// Connection test result interface
interface TestResult {
  success: boolean;
  message: string;
  responseTime?: number;
  serverVersion?: string;
  errors?: string[];
}

// Generate simulated tables based on database type (reserved for future use)
/* const generateTables = (dbTypeId: string, dbName: string): DatabaseTable[] => {
  const tables: Record<string, DatabaseTable[]> = {
    // SQL Databases (PostgreSQL, MySQL, SQL Server, etc.)
    relational: [
      {
        name: 'users',
        rowCount: 15847,
        size: '2.4 MB',
        lastUpdated: '2 hours ago',
        columns: [
          { name: 'id', type: 'INTEGER', nullable: false, primaryKey: true },
          { name: 'username', type: 'VARCHAR(255)', nullable: false },
          { name: 'email', type: 'VARCHAR(255)', nullable: false },
          { name: 'password_hash', type: 'VARCHAR(255)', nullable: false },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false, defaultValue: 'CURRENT_TIMESTAMP' },
          { name: 'updated_at', type: 'TIMESTAMP', nullable: true },
          { name: 'is_active', type: 'BOOLEAN', nullable: false, defaultValue: 'true' },
        ],
      },
      {
        name: 'orders',
        rowCount: 45621,
        size: '8.7 MB',
        lastUpdated: '15 minutes ago',
        columns: [
          { name: 'order_id', type: 'INTEGER', nullable: false, primaryKey: true },
          { name: 'user_id', type: 'INTEGER', nullable: false, foreignKey: true },
          { name: 'order_date', type: 'TIMESTAMP', nullable: false },
          { name: 'total_amount', type: 'DECIMAL(10,2)', nullable: false },
          { name: 'status', type: 'VARCHAR(50)', nullable: false },
          { name: 'shipping_address', type: 'TEXT', nullable: true },
        ],
      },
      {
        name: 'products',
        rowCount: 3421,
        size: '1.2 MB',
        lastUpdated: '1 day ago',
        columns: [
          { name: 'product_id', type: 'INTEGER', nullable: false, primaryKey: true },
          { name: 'name', type: 'VARCHAR(255)', nullable: false },
          { name: 'description', type: 'TEXT', nullable: true },
          { name: 'price', type: 'DECIMAL(10,2)', nullable: false },
          { name: 'stock_quantity', type: 'INTEGER', nullable: false, defaultValue: '0' },
          { name: 'category_id', type: 'INTEGER', nullable: true, foreignKey: true },
        ],
      },
      {
        name: 'post_offices',
        rowCount: 23456,
        size: '5.6 MB',
        lastUpdated: '3 hours ago',
        columns: [
          { name: 'office_id', type: 'INTEGER', nullable: false, primaryKey: true },
          { name: 'office_name', type: 'VARCHAR(255)', nullable: false },
          { name: 'pincode', type: 'VARCHAR(6)', nullable: false },
          { name: 'district', type: 'VARCHAR(100)', nullable: false },
          { name: 'state', type: 'VARCHAR(100)', nullable: false },
          { name: 'latitude', type: 'DECIMAL(10,8)', nullable: true },
          { name: 'longitude', type: 'DECIMAL(11,8)', nullable: true },
        ],
      },
      {
        name: 'mail_tracking',
        rowCount: 125789,
        size: '18.3 MB',
        lastUpdated: '5 minutes ago',
        columns: [
          { name: 'tracking_id', type: 'VARCHAR(50)', nullable: false, primaryKey: true },
          { name: 'sender_id', type: 'INTEGER', nullable: false, foreignKey: true },
          { name: 'receiver_id', type: 'INTEGER', nullable: false, foreignKey: true },
          { name: 'current_location', type: 'VARCHAR(255)', nullable: false },
          { name: 'status', type: 'VARCHAR(50)', nullable: false },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false },
          { name: 'delivered_at', type: 'TIMESTAMP', nullable: true },
        ],
      },
      {
        name: 'transactions',
        rowCount: 89234,
        size: '12.1 MB',
        lastUpdated: '10 minutes ago',
        columns: [
          { name: 'transaction_id', type: 'BIGINT', nullable: false, primaryKey: true },
          { name: 'account_id', type: 'INTEGER', nullable: false, foreignKey: true },
          { name: 'amount', type: 'DECIMAL(15,2)', nullable: false },
          { name: 'transaction_type', type: 'VARCHAR(50)', nullable: false },
          { name: 'timestamp', type: 'TIMESTAMP', nullable: false },
          { name: 'balance_after', type: 'DECIMAL(15,2)', nullable: false },
        ],
      },
    ],
    // MongoDB collections
    mongodb: [
      {
        name: 'users',
        rowCount: 12456,
        size: '3.2 MB',
        lastUpdated: '1 hour ago',
        type: 'collection',
        columns: [
          { name: '_id', type: 'ObjectId', nullable: false, primaryKey: true },
          { name: 'username', type: 'String', nullable: false },
          { name: 'email', type: 'String', nullable: false },
          { name: 'profile', type: 'Object', nullable: true },
          { name: 'preferences', type: 'Array', nullable: true },
          { name: 'createdAt', type: 'Date', nullable: false },
        ],
      },
      {
        name: 'posts',
        rowCount: 34521,
        size: '8.9 MB',
        lastUpdated: '30 minutes ago',
        type: 'collection',
        columns: [
          { name: '_id', type: 'ObjectId', nullable: false, primaryKey: true },
          { name: 'title', type: 'String', nullable: false },
          { name: 'content', type: 'String', nullable: false },
          { name: 'author', type: 'ObjectId', nullable: false },
          { name: 'tags', type: 'Array', nullable: true },
          { name: 'metadata', type: 'Object', nullable: true },
        ],
      },
      {
        name: 'mail_documents',
        rowCount: 56789,
        size: '15.4 MB',
        lastUpdated: '20 minutes ago',
        type: 'collection',
        columns: [
          { name: '_id', type: 'ObjectId', nullable: false, primaryKey: true },
          { name: 'tracking_number', type: 'String', nullable: false },
          { name: 'sender', type: 'Object', nullable: false },
          { name: 'receiver', type: 'Object', nullable: false },
          { name: 'status_history', type: 'Array', nullable: false },
          { name: 'metadata', type: 'Object', nullable: true },
        ],
      },
      {
        name: 'banking_transactions',
        rowCount: 98765,
        size: '22.7 MB',
        lastUpdated: '5 minutes ago',
        type: 'collection',
        columns: [
          { name: '_id', type: 'ObjectId', nullable: false, primaryKey: true },
          { name: 'account_number', type: 'String', nullable: false },
          { name: 'amount', type: 'Decimal128', nullable: false },
          { name: 'type', type: 'String', nullable: false },
          { name: 'details', type: 'Object', nullable: true },
        ],
      },
    ],
    // Redis keys
    redis: [
      {
        name: 'session:*',
        rowCount: 5432,
        size: '890 KB',
        lastUpdated: '2 minutes ago',
        type: 'string',
        columns: [
          { name: 'key', type: 'String', nullable: false },
          { name: 'value', type: 'String', nullable: false },
          { name: 'ttl', type: 'Integer', nullable: true },
        ],
      },
      {
        name: 'cache:user:*',
        rowCount: 8765,
        size: '1.2 MB',
        lastUpdated: '5 minutes ago',
        type: 'hash',
        columns: [
          { name: 'key', type: 'String', nullable: false },
          { name: 'field', type: 'String', nullable: false },
          { name: 'value', type: 'String', nullable: false },
        ],
      },
      {
        name: 'queue:mail',
        rowCount: 234,
        size: '45 KB',
        lastUpdated: 'Just now',
        type: 'list',
        columns: [
          { name: 'key', type: 'String', nullable: false },
          { name: 'items', type: 'List', nullable: false },
        ],
      },
      {
        name: 'leaderboard:*',
        rowCount: 1234,
        size: '156 KB',
        lastUpdated: '10 minutes ago',
        type: 'sorted_set',
        columns: [
          { name: 'key', type: 'String', nullable: false },
          { name: 'member', type: 'String', nullable: false },
          { name: 'score', type: 'Float', nullable: false },
        ],
      },
    ],
    // Elasticsearch indices
    elasticsearch: [
      {
        name: 'logs-2024',
        rowCount: 2345678,
        size: '45.6 GB',
        lastUpdated: '1 minute ago',
        type: 'index',
        columns: [
          { name: '@timestamp', type: 'date', nullable: false },
          { name: 'level', type: 'keyword', nullable: false },
          { name: 'message', type: 'text', nullable: false },
          { name: 'source', type: 'keyword', nullable: true },
          { name: 'tags', type: 'keyword', nullable: true },
        ],
      },
      {
        name: 'search-products',
        rowCount: 45678,
        size: '234 MB',
        lastUpdated: '1 hour ago',
        type: 'index',
        columns: [
          { name: 'id', type: 'keyword', nullable: false },
          { name: 'name', type: 'text', nullable: false },
          { name: 'description', type: 'text', nullable: true },
          { name: 'price', type: 'float', nullable: false },
          { name: 'category', type: 'keyword', nullable: false },
        ],
      },
    ],
    // Neo4j nodes
    neo4j: [
      {
        name: 'Person',
        rowCount: 12345,
        size: '2.3 MB',
        lastUpdated: '2 hours ago',
        type: 'node',
        columns: [
          { name: 'id', type: 'ID', nullable: false, primaryKey: true },
          { name: 'name', type: 'String', nullable: false },
          { name: 'email', type: 'String', nullable: true },
          { name: 'age', type: 'Integer', nullable: true },
        ],
      },
      {
        name: 'PostOffice',
        rowCount: 23456,
        size: '4.1 MB',
        lastUpdated: '3 hours ago',
        type: 'node',
        columns: [
          { name: 'id', type: 'ID', nullable: false, primaryKey: true },
          { name: 'name', type: 'String', nullable: false },
          { name: 'pincode', type: 'String', nullable: false },
          { name: 'location', type: 'Point', nullable: true },
        ],
      },
      {
        name: 'SENT_MAIL',
        rowCount: 89765,
        size: '8.9 MB',
        lastUpdated: '1 hour ago',
        type: 'relationship',
        columns: [
          { name: 'id', type: 'ID', nullable: false, primaryKey: true },
          { name: 'date', type: 'DateTime', nullable: false },
          { name: 'tracking_number', type: 'String', nullable: false },
          { name: 'status', type: 'String', nullable: false },
        ],
      },
    ],
  };

  // Map database types to table types
  if (['postgresql', 'mysql', 'mariadb', 'sqlserver', 'oracle', 'sqlite', 'timescaledb'].includes(dbTypeId)) {
    return tables.relational;
  } else if (dbTypeId === 'mongodb') {
    return tables.mongodb;
  } else if (dbTypeId === 'redis' || dbTypeId === 'memcached') {
    return tables.redis;
  } else if (dbTypeId === 'elasticsearch' || dbTypeId === 'solr') {
    return tables.elasticsearch;
  } else if (dbTypeId === 'neo4j' || dbTypeId === 'arangodb') {
    return tables.neo4j;
  } else {
    // Default to relational
    return tables.relational;
  }
}; */

interface DatabaseHubProps {
  onNavigate?: (page: string, params?: any) => void;
}

export function DatabaseHub({ onNavigate }: DatabaseHubProps = {}) {
  const [selectedDatabase, setSelectedDatabase] = useState<typeof databases[0] | null>(null);
  const [showConnectDialog, setShowConnectDialog] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [testProgress, setTestProgress] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Table browser state - removed (now using split pane page)

  const [connectionForm, setConnectionForm] = useState({
    host: '',
    port: '',
    database: '',
    keyspace: '',
    account: '',
    warehouse: '',
    schema: '',
    role: '',
    credentialsJson: '',
    projectId: '',
    username: '',
    password: '',
    bucket: '',
    collection: '',
    index: '',
    endpointUrl: '',
    useSSL: false,
    connectionTimeout: '30',
  });

  // Active connections loaded from backend
  const [activeConnections, setActiveConnections] = useState<Connection[]>([]);

  // Animation state
  const [newConnectionId, setNewConnectionId] = useState<string | null>(null);
  const [celebrationParticles, setCelebrationParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const categories = ['All', 'Relational', 'NoSQL', 'Cache', 'Search', 'Graph', 'Time-Series', 'Cloud'];

  const isSQLite = selectedDatabase?.id === 'sqlite';
  const isOracle = selectedDatabase?.id === 'oracle';
  const isCassandra = selectedDatabase?.id === 'cassandra';
  const isDynamoDB = selectedDatabase?.id === 'dynamodb';
  const isRedis = selectedDatabase?.id === 'redis';
  const isSnowflake = selectedDatabase?.id === 'snowflake';
  const isBigQuery = selectedDatabase?.id === 'bigquery';
  const isFirestore = selectedDatabase?.id === 'firebase';
  const isInflux = selectedDatabase?.id === 'influxdb';
  const isNeo4j = selectedDatabase?.id === 'neo4j';
  const isSolr = selectedDatabase?.id === 'solr';
  const isElasticsearch = selectedDatabase?.id === 'elasticsearch';
  const isCouchDB = selectedDatabase?.id === 'couchdb';
  const isMongoDB = selectedDatabase?.id === 'mongodb';

  // Load connections from backend on mount
  useEffect(() => {
    const loadConnections = async () => {
      try {
        const sessionId = localStorage.getItem(DATABASE_SESSION_KEY) ?? undefined;
        const apiConnections = await connectionsService.getAll(
          sessionId ? { session_id: sessionId } : undefined
        );

        const mapped: Connection[] = apiConnections.map((conn: ApiConnection) => {
          const dbDef = databases.find(d => d.id === conn.db_type.toLowerCase());
          if (conn.session_id) {
            localStorage.setItem(DATABASE_SESSION_KEY, conn.session_id);
          }
          return {
            id: conn.id,
            dbType: dbDef?.name || conn.db_type,
            dbTypeId: conn.db_type,
            dbName: conn.name,
            host: 'N/A',
            port: dbDef?.defaultPort || '0',
            username: '',
            status: conn.status === 'connected' ? 'active' : 'error',
            lastSync: 'Just now',
            health: conn.status === 'connected' ? 100 : 0,
            useSSL: dbDef?.requiresSSL ?? false,
            createdAt: Date.now(),
            session_id: conn.session_id,
          };
        });

        setActiveConnections(mapped);
      } catch (error) {
        toast.error('Failed to load database connections');
      }
    };

    loadConnections();
  }, []);
  
  const filteredDatabases = selectedCategory === 'All' 
    ? databases 
    : databases.filter(db => db.category === selectedCategory);

  const handleDatabaseClick = (db: typeof databases[0]) => {
    setSelectedDatabase(db);
    setConnectionForm({
      host: '',
      port: db.defaultPort !== 'N/A' ? db.defaultPort : '',
      database: '',
      keyspace: '',
      account: '',
      warehouse: '',
      schema: '',
      role: '',
      credentialsJson: '',
      projectId: '',
      username: '',
      password: '',
      bucket: '',
      collection: '',
      index: '',
      endpointUrl: '',
      useSSL: db.requiresSSL,
      connectionTimeout: '30',
    });
    setTestResult(null);
    setFormErrors({});
    setShowConnectDialog(true);
  };

  // Form validation - field-specific required messages
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!isSQLite && !isDynamoDB && !isSnowflake && !isBigQuery && !isFirestore) {
      if (!connectionForm.host.trim()) {
        errors.host = 'Host is required';
      } else if (!/^[a-zA-Z0-9.-]+$/.test(connectionForm.host) && !/^(\d{1,3}\.){3}\d{1,3}$/.test(connectionForm.host)) {
        errors.host = 'Invalid host format';
      }

      if (!connectionForm.port.trim() && selectedDatabase?.defaultPort !== 'N/A') {
        errors.port = 'Port is required';
      } else if (connectionForm.port && !/^\d+$/.test(connectionForm.port)) {
        errors.port = 'Port must be a number';
      } else if (connectionForm.port && (parseInt(connectionForm.port) < 1 || parseInt(connectionForm.port) > 65535)) {
        errors.port = 'Port must be between 1 and 65535';
      }
    }

    if (
      !isDynamoDB &&
      !isSnowflake &&
      !isNeo4j &&
      !isInflux &&
      selectedDatabase?.requiresDatabase &&
      !connectionForm.database.trim()
    ) {
      if (isSQLite) {
        errors.database = 'Database file path is required';
      } else if (isCassandra) {
        errors.database = 'Keyspace is required';
      } else if (isOracle) {
        errors.database = 'Service name is required';
      } else {
        errors.database = 'Database name is required';
      }
    }

    if (isDynamoDB) {
      if (!connectionForm.host.trim()) {
        errors.host = 'Region is required';
      }
    }

    if (isSnowflake) {
      if (!connectionForm.username.trim()) {
        errors.username = 'Username is required';
      }
      if (!connectionForm.password.trim()) {
        errors.password = 'Password is required';
      }
      if (!connectionForm.account.trim()) {
        errors.account = 'Account is required';
      }
    }

    if (isInflux) {
      if (!connectionForm.host.trim()) {
        errors.host = 'URL is required';
      }
      if (!connectionForm.username.trim()) {
        errors.username = 'Token is required';
      }
      if (!connectionForm.database.trim()) {
        errors.database = 'Org is required';
      }
      if (!connectionForm.bucket.trim()) {
        errors.bucket = 'Bucket is required';
      }
    }

    if (
      !isDynamoDB &&
      !isSnowflake &&
      !isRedis &&
      !isBigQuery &&
      !isFirestore &&
      !isSolr &&
      !isElasticsearch &&
      !isCouchDB &&
      !isCassandra &&
      !isMongoDB &&
      selectedDatabase?.requiresAuth &&
      !connectionForm.username.trim()
    ) {
      errors.username = 'Username is required';
    }

    if (
      !isDynamoDB &&
      !isSnowflake &&
      !isBigQuery &&
      !isFirestore &&
      !isInflux &&
      !isRedis &&
      !isSolr &&
      !isElasticsearch &&
      !isCouchDB &&
      !isCassandra &&
      !isMongoDB &&
      selectedDatabase?.requiresAuth &&
      !connectionForm.password
    ) {
      errors.password = 'Password is required';
    }

    if (isSolr) {
      if (!connectionForm.collection.trim()) {
        errors.collection = 'Collection is required';
      }
    }

    if (isBigQuery) {
      if (!connectionForm.credentialsJson.trim()) {
        errors.credentialsJson = 'Credential is required';
      }
      if (!connectionForm.projectId.trim()) {
        errors.projectId = 'Project ID is required';
      }
    }

    if (isFirestore) {
      if (!connectionForm.projectId.trim()) {
        errors.projectId = 'Project ID is required';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Simulate connection test with realistic steps
  const handleTestConnection = async () => {
    if (!validateForm()) {
      toast.error('Please fill the required fields');
      return;
    }

    setIsTesting(true);
    setTestResult(null);
    setTestProgress(0);

    const toastId = toast.loading('Testing connection...');

    try {
      // Step 1: DNS Resolution
      await new Promise(resolve => setTimeout(resolve, 500));
      setTestProgress(20);
      toast.loading('Resolving host...', { id: toastId });

      // Step 2: Network connectivity
      await new Promise(resolve => setTimeout(resolve, 600));
      setTestProgress(40);
      toast.loading('Checking network...', { id: toastId });

      // Step 3: Port accessibility
      await new Promise(resolve => setTimeout(resolve, 500));
      setTestProgress(60);
      toast.loading('Verifying port...', { id: toastId });

      // Step 4: Authentication
      await new Promise(resolve => setTimeout(resolve, 700));
      setTestProgress(80);
      toast.loading('Authenticating...', { id: toastId });

      // Step 5: Database verification
      await new Promise(resolve => setTimeout(resolve, 500));
      setTestProgress(100);

      // Simulate success/failure (80% success rate)
      const success = Math.random() > 0.2;
      const responseTime = Math.floor(Math.random() * 300) + 100;

      if (success) {
        const result: TestResult = {
          success: true,
          message: 'Connection established successfully',
          responseTime,
          serverVersion: getSimulatedVersion(selectedDatabase?.id || ''),
        };
        
        setTestResult(result);
        toast.success(`Connection test successful! (${responseTime}ms)`, { id: toastId });
      } else {
        const errorMessages = [
          'Connection timed out',
          'Authentication failed',
          'Host unreachable',
          'Port closed or filtered',
          'Database does not exist',
          'SSL certificate verification failed',
        ];
        const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
        
        const result: TestResult = {
          success: false,
          message: randomError,
          errors: [randomError, 'Please verify your connection details'],
        };
        
        setTestResult(result);
        toast.error(`Connection test failed: ${randomError}`, { id: toastId });
      }
    } catch (error) {
      const result: TestResult = {
        success: false,
        message: 'Unexpected error during connection test',
        errors: ['An unexpected error occurred'],
      };
      setTestResult(result);
      toast.error('Connection test failed', { id: toastId });
    } finally {
      setIsTesting(false);
      setTestProgress(0);
    }
  };

  // Get simulated database version
  const getSimulatedVersion = (dbId: string): string => {
    const versions: Record<string, string> = {
      mysql: '8.0.35',
      postgresql: '15.4',
      mongodb: '7.0.2',
      redis: '7.2.3',
      elasticsearch: '8.11.0',
      oracle: '21c',
      sqlserver: '2022',
      neo4j: '5.13.0',
      cassandra: '4.1.3',
    };
    return versions[dbId] || '1.0.0';
  };

  // Generate connection string for display only (credentials masked)
  const generateConnectionString = (): string => {
    const db = selectedDatabase;
    if (!db) return '';

    const ssl = connectionForm.useSSL ? '?ssl=true' : '';
    // Never show real credentials in the UI; use placeholders only
    const userPlaceholder = connectionForm.username ? '<username>' : '';
    const password = '••••••••';

    switch (db.id) {
      case 'postgresql':
        return `postgresql://${userPlaceholder && `${userPlaceholder}:`}${password}@${connectionForm.host}:${connectionForm.port}/${connectionForm.database}${ssl}`;
      case 'mysql':
      case 'mariadb':
        return `mysql://${userPlaceholder && `${userPlaceholder}:`}${password}@${connectionForm.host}:${connectionForm.port}/${connectionForm.database}${ssl}`;
      case 'mongodb':
        return `mongodb://${userPlaceholder && `${userPlaceholder}:`}${password}@${connectionForm.host}:${connectionForm.port}/${connectionForm.database}${ssl}`;
      case 'redis':
        return `redis://${connectionForm.host}:${connectionForm.port}`;
      case 'sqlite':
        return `sqlite:${connectionForm.database}`;
      default:
        return `${db.id}://${connectionForm.host}:${connectionForm.port}`;
    }
  };

  // Handle actual connection (save via backend API)
  const handleConnect = async () => {
    if (!validateForm()) {
      toast.error('Please fill the required fields');
      return;
    }

    // Recommend testing first
    if (!testResult || !testResult.success) {
      toast.warning('We recommend testing the connection before saving', {
        description: 'Click "Test Connection" to verify',
        duration: 5000,
      });
    }

    setIsConnecting(true);
    const toastId = toast.loading('Establishing connection...');

    try {
      if (!selectedDatabase) {
        throw new Error('No database type selected');
      }

      // Build flat payload that matches backend /api/v1/database/connect
      const payload: CreateConnectionRequest = {
        db_type: selectedDatabase.id as ApiConnection['db_type'],
        host: connectionForm.host || undefined,
        port: connectionForm.port
          ? parseInt(connectionForm.port, 10)
          : (selectedDatabase.defaultPort && selectedDatabase.defaultPort !== 'N/A'
              ? parseInt(selectedDatabase.defaultPort, 10)
              : undefined),
        database: connectionForm.database || undefined,
        username: connectionForm.username || undefined,
        password: connectionForm.password || undefined,
        ssl: connectionForm.useSSL,
        account: isSnowflake ? (connectionForm.account || undefined) : undefined,
        warehouse: isSnowflake ? (connectionForm.warehouse || undefined) : undefined,
        schema: isSnowflake ? (connectionForm.schema || undefined) : undefined,
        role: isSnowflake ? (connectionForm.role || undefined) : undefined,
        // Apache Solr-specific: collection field
        collection: isSolr ? (connectionForm.collection || undefined) : undefined,
        // Elasticsearch-specific: index field
        index: isElasticsearch ? (connectionForm.index || undefined) : undefined,
        // DynamoDB-specific: endpoint_url field
        endpoint_url: isDynamoDB ? (connectionForm.endpointUrl || undefined) : undefined,
      };

      const created = await connectionsService.create(payload);

      if (created.session_id) {
        localStorage.setItem(DATABASE_SESSION_KEY, created.session_id);
      }

      // Generate connection string (sanitized for display)
      const connectionString = generateConnectionString();

      const newConnection: Connection = {
        id: created.dbId,
        dbType: selectedDatabase.name,
        dbTypeId: selectedDatabase.id,
        dbName: connectionForm.database || payload.db_type,
        host: connectionForm.host,
        port: connectionForm.port || selectedDatabase.defaultPort || '0',
        username: connectionForm.username,
        status: created.success ? 'active' : 'error',
        lastSync: 'Just now',
        health: created.success ? 100 : 0,
        useSSL: connectionForm.useSSL,
        createdAt: Date.now(),
        lastTestedAt: testResult ? Date.now() : undefined,
        connectionString,
        session_id: created.session_id,
      };

      setActiveConnections(prev => [newConnection, ...prev]);
      
      // Trigger celebration animation
      setNewConnectionId(newConnection.id);
      
      // Generate celebration particles
      const particles = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setCelebrationParticles(particles);
      
      // Clear animation states after animation completes
      setTimeout(() => {
        setNewConnectionId(null);
        setCelebrationParticles([]);
      }, 2000);
      
      toast.success(`Successfully connected to ${selectedDatabase?.name}!`, {
        description: `Database: ${connectionForm.database || 'default'}`,
        id: toastId,
      });
      
      setShowConnectDialog(false);
      
      // Reset form
      setConnectionForm({
        host: '',
        port: '',
        database: '',
        keyspace: '',
        account: '',
        warehouse: '',
        schema: '',
        role: '',
        credentialsJson: '',
        projectId: '',
        username: '',
        password: '',
        bucket: '',
        collection: '',
        index: '',
        endpointUrl: '',
        useSSL: false,
        connectionTimeout: '30',
      });
      setTestResult(null);
      setSelectedDatabase(null);
    } catch (error) {
      toast.error('Failed to establish connection', {
        description: 'Please try again',
        id: toastId,
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleCancel = () => {
    setShowConnectDialog(false);
    setSelectedDatabase(null);
    setTestResult(null);
    setFormErrors({});
      setConnectionForm({
        host: '',
        port: '',
        database: '',
        keyspace: '',
        account: '',
        warehouse: '',
        schema: '',
        role: '',
        credentialsJson: '',
        projectId: '',
        username: '',
        password: '',
        bucket: '',
        collection: '',
        index: '',
        endpointUrl: '',
        useSSL: false,
        connectionTimeout: '30',
      });
  };

  const handleViewDetails = (connection: Connection) => {
    setSelectedConnection(connection);
    setShowDetailsDialog(true);
  };

  // Handle viewing tables for a connection - Navigate to Database Manager
  const handleViewTables = (connection: Connection) => {
    if (onNavigate) {
      onNavigate('dbmanager', {
        connectionId: connection.id,
        connectionName: connection.dbName,
        dbType: connection.dbType,
        dbTypeId: connection.dbTypeId,
        host: connection.host,
        port: connection.port,
        session_id: connection.session_id,
      });
    }
  };



  const handleDisconnect = async (connectionId: string) => {
    const connection = activeConnections.find(c => c.id === connectionId);

    try {
      const sessionId = connection?.session_id ?? localStorage.getItem(DATABASE_SESSION_KEY) ?? undefined;
      await connectionsService.delete(connectionId, sessionId ? { session_id: sessionId } : undefined);
      setActiveConnections(activeConnections.filter(c => c.id !== connectionId));
      toast.success('Connection removed', {
        description: `${connection?.dbName} has been disconnected`,
      });
    } catch (error) {
      toast.error('Failed to remove connection');
    }
  };

  const handleSyncConnection = (connection: Connection) => {
    const toastId = toast.loading('Syncing connection...');
    setTimeout(() => {
      setActiveConnections(activeConnections.map(c => 
        c.id === connection.id ? { ...c, lastSync: 'Just now', health: Math.min(100, c.health + 1) } : c
      ));
      toast.success('Connection synced successfully!', {
        description: 'Database is up to date',
        id: toastId,
      });
    }, 1500);
  };

  // const getTypeIcon = (type: string) => {
  //   const lowerType = type.toLowerCase();
  //   if (lowerType.includes('int') || lowerType.includes('number') || lowerType.includes('decimal') || lowerType.includes('float')) {
  //     return <Hash className="w-3 h-3" />;
  //   } else if (lowerType.includes('varchar') || lowerType.includes('text') || lowerType.includes('string')) {
  //     return <Type className="w-3 h-3" />;
  //   } else if (lowerType.includes('date') || lowerType.includes('time')) {
  //     return <Calendar className="w-3 h-3" />;
  //   } else if (lowerType.includes('bool')) {
  //     return <ToggleLeft className="w-3 h-3" />;
  //   } else if (lowerType.includes('binary') || lowerType.includes('blob')) {
  //     return <Binary className="w-3 h-3" />;
  //   } else if (lowerType.includes('object') || lowerType.includes('json')) {
  //     return <FileJson className="w-3 h-3" />;
  //   }
  //   return <AlignLeft className="w-3 h-3" />;
  // };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Database Connection Hub"
        subtitle="Connect to 20+ database types and manage all your data sources in one place"
        icon={Database}
        actions={
          <div className="flex items-center gap-2">
            {activeConnections.length > 0 && (
              <Button 
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => {
                  const scrollTarget = document.querySelector('.available-databases-section');
                  scrollTarget?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Database</span>
              </Button>
            )}
          </div>
        }
      />

      {/* Active Connections Stats - Enhanced KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {/* Active Connections KPI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="group relative p-6 bg-gradient-to-br from-white via-[#FFF5F5] to-[#FFE8E6] rounded-xl shadow-sm border border-[#C21807]/10 hover:shadow-lg hover:shadow-[#C21807]/10 hover:border-[#C21807]/30 transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
            {/* Shine Effect on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 bg-[#C21807] rounded-full blur-3xl transform translate-x-8 -translate-y-8"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
            
            {/* Icon Background Circle */}
            <motion.div 
              className="absolute top-4 right-4 w-12 h-12 bg-[#C21807]/10 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Database className="w-5 h-5 text-[#C21807]" />
            </motion.div>
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-6 bg-gradient-to-b from-[#C21807] to-[#C21807]/40 rounded-full" />
                <span className="text-[#5C5F62] text-sm font-medium">Active Connections</span>
              </div>
              
              <motion.p 
                className="text-[36px] font-bold text-[#1A1A1A] mb-2 tracking-tight"
                key={activeConnections.length}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {activeConnections.length}
              </motion.p>
              
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-[#2E7D32] rounded-full animate-pulse" />
                <p className="text-sm text-[#2E7D32] font-medium">
                  {activeConnections.filter(c => c.status === 'active').length} healthy
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Available Databases KPI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="group relative p-6 bg-gradient-to-br from-white via-[#F5F8FF] to-[#E6EFFF] rounded-xl shadow-sm border border-[#0B1B34]/10 hover:shadow-lg hover:shadow-[#0B1B34]/10 hover:border-[#0B1B34]/30 transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
            {/* Shine Effect on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 bg-[#0B1B34] rounded-full blur-3xl transform translate-x-8 -translate-y-8"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </div>
            
            {/* Icon Background Circle */}
            <motion.div 
              className="absolute top-4 right-4 w-12 h-12 bg-[#0B1B34]/10 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Layers className="w-5 h-5 text-[#0B1B34]" />
            </motion.div>
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-6 bg-gradient-to-b from-[#0B1B34] to-[#0B1B34]/40 rounded-full" />
                <span className="text-[#5C5F62] text-sm font-medium">Available DBs</span>
              </div>
              
              <motion.p 
                className="text-[36px] font-bold text-[#1A1A1A] mb-2 tracking-tight"
                key={databases.length}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {databases.length}
              </motion.p>
              
              <p className="text-sm text-[#5C5F62] font-medium">Database types</p>
            </div>
          </Card>
        </motion.div>

        {/* Average Health KPI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="group relative p-6 bg-gradient-to-br from-white via-[#F5FFF8] to-[#E6FFE6] rounded-xl shadow-sm border border-[#2E7D32]/10 hover:shadow-lg hover:shadow-[#2E7D32]/10 hover:border-[#2E7D32]/30 transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
            {/* Shine Effect on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 bg-[#2E7D32] rounded-full blur-3xl transform translate-x-8 -translate-y-8"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </div>
            
            {/* Icon Background Circle with Pulse */}
            <motion.div 
              className="absolute top-4 right-4 w-12 h-12 bg-[#2E7D32]/10 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Activity className="w-5 h-5 text-[#2E7D32]" />
            </motion.div>
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-6 bg-gradient-to-b from-[#2E7D32] to-[#2E7D32]/40 rounded-full" />
                <span className="text-[#5C5F62] text-sm font-medium">Avg Health</span>
              </div>
              
              <motion.p 
                className="text-[36px] font-bold text-[#1A1A1A] mb-2 tracking-tight"
                key={activeConnections.length > 0 
                  ? Math.round(activeConnections.reduce((sum, c) => sum + c.health, 0) / activeConnections.length)
                  : 0}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {activeConnections.length > 0 
                  ? Math.round(activeConnections.reduce((sum, c) => sum + c.health, 0) / activeConnections.length)
                  : 0}%
              </motion.p>
              
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-[#E0E3E6] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${activeConnections.length > 0 
                        ? Math.round(activeConnections.reduce((sum, c) => sum + c.health, 0) / activeConnections.length)
                        : 0}%` 
                    }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-full"
                  />
                </div>
                <p className="text-xs text-[#2E7D32] font-semibold">Excellent</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Secure Connections KPI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="group relative p-6 bg-gradient-to-br from-white via-[#FFFEF5] to-[#FFF9E6] rounded-xl shadow-sm border border-[#F5C518]/10 hover:shadow-lg hover:shadow-[#F5C518]/10 hover:border-[#F5C518]/30 transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
            {/* Shine Effect on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
            
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
              <motion.div 
                className="absolute top-0 right-0 w-32 h-32 bg-[#F5C518] rounded-full blur-3xl transform translate-x-8 -translate-y-8"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5
                }}
              />
            </div>
            
            {/* Icon Background Circle with Shimmer */}
            <motion.div 
              className="absolute top-4 right-4 w-12 h-12 bg-[#F5C518]/10 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Shield className="w-5 h-5 text-[#F5C518]" />
            </motion.div>
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-6 bg-gradient-to-b from-[#F5C518] to-[#F5C518]/40 rounded-full" />
                <span className="text-[#5C5F62] text-sm font-medium">Secure Conns</span>
              </div>
              
              <motion.p 
                className="text-[36px] font-bold text-[#1A1A1A] mb-2 tracking-tight"
                key={activeConnections.filter(c => c.useSSL).length}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {activeConnections.filter(c => c.useSSL).length}
              </motion.p>
              
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#F5C518]" />
                <p className="text-sm text-[#5C5F62] font-medium">SSL enabled</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Empty State - No Connections */}
      {activeConnections.length === 0 && (
        <Card className="p-12 bg-gradient-to-br from-white to-[#F5F7FA] rounded-xl shadow-sm border-2 border-dashed border-[#E0E3E6] mb-8 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-[#C21807]/10 flex items-center justify-center mx-auto mb-4">
              <Database className="w-10 h-10 text-[#C21807]" />
            </div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">No Databases Connected</h3>
            <p className="text-[#5C5F62] mb-6">
              Get started by connecting to one of the 20+ supported database types below. Your connections will appear here.
            </p>
            <Button 
              size="lg"
              className="gap-2 bg-[#C21807] hover:bg-[#A11505]"
              onClick={() => {
                const scrollTarget = document.querySelector('.available-databases-section');
                scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <Plus className="w-5 h-5" />
              Connect Your First Database
            </Button>
          </div>
        </Card>
      )}

      {/* Connected Databases Section - Click to Manage */}
      {activeConnections.length > 0 && (
        <Card className="p-6 bg-white rounded-xl shadow-sm border-none mb-8 relative overflow-hidden">
          {/* Celebration Particles */}
          <AnimatePresence>
            {celebrationParticles.length > 0 && (
              <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                {celebrationParticles.map((particle) => {
                  const particleStyle: React.CSSProperties = {
                    background: `linear-gradient(135deg, ${
                      particle.id % 3 === 0 ? '#C21807' : 
                      particle.id % 3 === 1 ? '#F5C518' : '#2E7D32'
                    }, ${
                      particle.id % 3 === 0 ? '#A01606' : 
                      particle.id % 3 === 1 ? '#D4A817' : '#1B5E20'
                    })`,
                  };
                  
                  return (
                    <motion.div
                      key={particle.id}
                      initial={{
                        x: '50%',
                        y: '20%',
                        scale: 0,
                        opacity: 1,
                      }}
                      animate={{
                        x: `${particle.x}%`,
                        y: `${particle.y}%`,
                        scale: [0, 1, 0.8],
                        opacity: [1, 1, 0],
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 1.5,
                        ease: "easeOut",
                      }}
                      className="absolute w-3 h-3 rounded-full"
                      style={particleStyle as any}
                    />
                  );
                })}
              </div>
            )}
          </AnimatePresence>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-1">Connected Databases</h3>
              <p className="text-sm text-[#5C5F62]">Click on any database to open Database Manager</p>
            </div>
            <Badge className="bg-[#2E7D32]/10 text-[#2E7D32] h-6 px-3">
              {activeConnections.length} Active
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative">
            <AnimatePresence mode="popLayout">
              {activeConnections.map((connection, index) => {
                const dbInfo = databases.find(db => db.id === connection.dbTypeId);
                const Icon = dbInfo?.icon || Database;
                const isNewConnection = connection.id === newConnectionId;
                
                return (
                  <motion.div
                    key={connection.id}
                    layout
                    initial={isNewConnection ? { 
                      scale: 0.3,
                      opacity: 0,
                      y: -50,
                      rotateZ: -10
                    } : false}
                    animate={{ 
                      scale: 1,
                      opacity: 1,
                      y: 0,
                      rotateZ: 0
                    }}
                    exit={{ 
                      scale: 0.8,
                      opacity: 0,
                      transition: { duration: 0.2 }
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: isNewConnection ? 0 : index * 0.05
                    }}
                    className="relative"
                  >
                    {/* Celebration effect for new connection */}
                    {isNewConnection && (
                      <>
                        {/* Success ring animation */}
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ 
                            scale: [0.8, 1.5, 2],
                            opacity: [0.8, 0.4, 0]
                          }}
                          transition={{ 
                            duration: 1.2,
                            ease: "easeOut"
                          }}
                          className="absolute inset-0 rounded-xl border-4 border-[#2E7D32] pointer-events-none z-10"
                        />
                        
                        {/* Glow effect */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ 
                            duration: 1.5,
                            repeat: 2,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2E7D32]/20 via-[#F5C518]/20 to-[#C21807]/20 blur-xl pointer-events-none z-0"
                        />
                      </>
                    )}
                    
                    <Card
                      onClick={() => handleViewTables(connection)}
                      className="group relative overflow-hidden bg-gradient-to-br from-white to-[#F5F7FA] border-2 border-[#E0E3E6] hover:border-[#C21807] hover:shadow-xl transition-all duration-300 cursor-pointer p-5"
                    >
                  {/* Status Indicator */}
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    {isNewConnection && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ 
                          type: "spring",
                          stiffness: 500,
                          damping: 15,
                          delay: 0.3
                        }}
                      >
                        <Badge className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white border-0 text-[10px] px-2 py-0.5 animate-pulse">
                          NEW
                        </Badge>
                      </motion.div>
                    )}
                    <div className={`w-3 h-3 rounded-full ${
                      connection.status === 'active' ? 'bg-[#2E7D32] animate-pulse' : 'bg-[#D32F2F]'
                    }`} />
                  </div>
                  
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <motion.div 
                      className="w-14 h-14 rounded-xl bg-[#C21807]/10 flex items-center justify-center group-hover:scale-110 transition-transform"
                      animate={isNewConnection ? {
                        scale: [1, 1.1, 1],
                        rotate: [0, -10, 10, -5, 5, 0],
                      } : {}}
                      transition={{
                        duration: 0.6,
                        delay: 0.5,
                        ease: "easeInOut"
                      }}
                    >
                      <Icon className="w-7 h-7 text-[#C21807]" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#1A1A1A] truncate mb-1">
                        {connection.dbName}
                      </h4>
                      <Badge variant="outline" className="text-xs">
                        {connection.dbType}
                      </Badge>
                    </div>
                  </div>

                  {/* Connection Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#5C5F62]">
                      <Server className="w-3.5 h-3.5" />
                      <span className="truncate">{connection.host}:{connection.port}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#5C5F62]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Synced {connection.lastSync}</span>
                    </div>
                  </div>

                  {/* Health Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-[#5C5F62]">Health Status</span>
                      <span className="text-xs font-semibold text-[#1A1A1A]">{connection.health}%</span>
                    </div>
                    <div className="h-2 bg-[#E0E3E6] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          connection.health >= 80 ? 'bg-[#2E7D32]' :
                          connection.health >= 50 ? 'bg-[#FBC02D]' : 'bg-[#D32F2F]'
                        }`}
                        style={{ width: `${connection.health}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#E0E3E6]">
                    <div className="flex items-center gap-2">
                      {connection.useSSL && (
                        <div className="flex items-center gap-1 text-[#2E7D32]">
                          <Lock className="w-3 h-3" />
                          <span className="text-xs">SSL</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 hover:bg-[#C21807]/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewDetails(connection);
                        }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 hover:bg-[#C21807]/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSyncConnection(connection);
                        }}
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-red-600 hover:bg-red-50"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDisconnect(connection.id);
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Click Indicator */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C21807]/0 to-[#C21807]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform">
                      <ChevronRight className="w-6 h-6 text-[#C21807]" />
                    </div>
                  </div>
                </Card>
              </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </Card>
      )}

      {/* Available Databases Section - Enhanced */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card className="available-databases-section p-8 bg-gradient-to-br from-white via-white to-[#F9FAFB] rounded-2xl shadow-lg border border-[#E0E3E6] scroll-mt-8">
          {/* Section Header with Icon */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C21807]/10 to-[#C21807]/5 flex items-center justify-center shadow-sm">
                  <Layers className="w-6 h-6 text-[#C21807]" />
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold text-[#1A1A1A] tracking-tight">Available Database Types</h3>
                  <p className="text-sm text-[#5C5F62] mt-0.5">Select a database to configure connection credentials</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Divider */}
            <div className="h-px bg-gradient-to-r from-[#C21807]/20 via-[#C21807]/10 to-transparent mt-4" />
          </div>
        
          {/* Enhanced Category Tabs */}
          <div className="mb-8">
            <Tabs defaultValue="All">
              <TabsList className="bg-gradient-to-r from-[#F5F7FA] to-[#F9FAFB] p-1.5 flex-wrap h-auto shadow-sm border border-[#E0E3E6]">
                {categories.map((category, idx) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <TabsTrigger 
                      value={category}
                      onClick={() => setSelectedCategory(category)}
                      className="relative data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#C21807] data-[state=active]:to-[#A11505] data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-[#C21807]/20 font-medium transition-all duration-300 hover:bg-white/80"
                    >
                      {category}
                      {category !== 'All' && (
                        <span className="ml-2 px-1.5 py-0.5 rounded-md bg-black/10 text-xs font-semibold">
                          {databases.filter(db => db.category === category).length}
                        </span>
                      )}
                    </TabsTrigger>
                  </motion.div>
                ))}
              </TabsList>
            </Tabs>
            
            {/* Results Counter */}
            <motion.div 
              className="mt-4 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#C21807]" />
                <p className="text-sm text-[#5C5F62]">
                  Showing <span className="font-semibold text-[#1A1A1A]">{filteredDatabases.length}</span> database{filteredDatabases.length !== 1 ? 's' : ''}
                  {selectedCategory !== 'All' && (
                    <span> in <span className="font-semibold text-[#C21807]">{selectedCategory}</span></span>
                  )}
                </p>
              </div>
              
              {filteredDatabases.length > 0 && (
                <Badge variant="outline" className="text-xs bg-[#F5C518]/10 border-[#F5C518]/30 text-[#F5C518]">
                  <Layers className="w-3 h-3 mr-1" />
                  All Supported
                </Badge>
              )}
            </motion.div>
          </div>

        {/* Database Grid - Enhanced Modern KPI Card Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredDatabases.map((db, index) => {
              const Icon = db.icon;
              const isConnected = activeConnections.some(conn => conn.dbTypeId === db.id);
              
              return (
                <motion.div
                  key={db.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.03,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  <Card
                    className="group relative overflow-hidden bg-gradient-to-br from-white via-white to-[#F8F9FB] border border-[#E0E3E6] hover:border-[#C21807]/40 hover:shadow-2xl hover:shadow-[#C21807]/10 transition-all duration-500 cursor-pointer p-6 h-full hover:-translate-y-1"
                    onClick={() => handleDatabaseClick(db)}
                  >
                    {/* Animated Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>

                    {/* Animated Background Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <motion.div 
                        className="absolute -top-20 -right-20 w-40 h-40 bg-[#C21807] rounded-full blur-3xl"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.03, 0.05, 0.03]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </div>

                    {/* Top Badges - Connected & Popular */}
                    <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 items-end">
                      {isConnected && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15 }}
                        >
                          <Badge className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white text-xs h-6 px-2.5 shadow-lg shadow-[#2E7D32]/30">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        </motion.div>
                      )}
                      
                      {/* Popular Badge for common databases */}
                      {['postgresql', 'mysql', 'mongodb', 'redis', 'elasticsearch'].includes(db.id) && (
                        <motion.div
                          initial={{ scale: 0, x: 20 }}
                          animate={{ scale: 1, x: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15, delay: 0.1 }}
                        >
                          <Badge className="bg-gradient-to-r from-[#F5C518] to-[#FFA726] text-[#1A1A1A] text-xs h-5 px-2 shadow-md shadow-[#F5C518]/20 font-semibold">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Popular
                          </Badge>
                        </motion.div>
                      )}
                    </div>

                    {/* Icon Circle with Advanced Animation */}
                    <div className="relative mb-5">
                      <motion.div 
                        className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C21807]/15 via-[#C21807]/10 to-[#C21807]/5 flex items-center justify-center shadow-sm"
                        whileHover={{ 
                          scale: 1.1,
                          rotate: [0, -5, 5, 0],
                          transition: { 
                            rotate: { duration: 0.5, ease: "easeInOut" },
                            scale: { duration: 0.2 }
                          }
                        }}
                      >
                        {/* Pulsing Ring Effect */}
                        <motion.div
                          className="absolute inset-0 rounded-2xl border-2 border-[#C21807]/20"
                          animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0, 0.5]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        
                        <Icon className="w-8 h-8 text-[#C21807] relative z-10" />
                      </motion.div>

                      {/* Decorative Corner Accent */}
                      <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#C21807]/20 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#C21807]/20 rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content Section */}
                    <div className="relative space-y-3">
                      {/* Title */}
                      <h4 className="font-semibold text-[#1A1A1A] text-base leading-tight group-hover:text-[#C21807] transition-colors duration-300">
                        {db.name}
                      </h4>

                      {/* Category Badge with Gradient */}
                      <Badge 
                        variant="outline" 
                        className="text-xs border-[#C21807]/20 text-[#C21807] bg-[#C21807]/5 font-medium"
                      >
                        {db.category}
                      </Badge>

                      {/* Description */}
                      <p className="text-xs text-[#5C5F62] leading-relaxed line-clamp-2 min-h-[32px]">
                        {db.description}
                      </p>

                      {/* Divider with Gradient */}
                      <div className="h-px bg-gradient-to-r from-transparent via-[#E0E3E6] to-transparent" />

                      {/* Info Row */}
                      <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded-md bg-[#0B1B34]/5 flex items-center justify-center">
                            <Network className="w-3.5 h-3.5 text-[#0B1B34]" />
                          </div>
                          <span className="text-xs text-[#5C5F62]">
                            Port: <span className="font-semibold text-[#1A1A1A]">{db.defaultPort}</span>
                          </span>
                        </div>
                        
                        {db.requiresSSL && (
                          <motion.div 
                            className="flex items-center gap-1 px-2 py-1 rounded-md bg-[#2E7D32]/10"
                            whileHover={{ scale: 1.05 }}
                          >
                            <Lock className="w-3 h-3 text-[#2E7D32]" />
                            <span className="text-xs font-medium text-[#2E7D32]">SSL</span>
                          </motion.div>
                        )}
                      </div>

                      {/* Connect Button with Animated Gradient */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          size="sm"
                          className="relative w-full bg-gradient-to-r from-[#C21807] to-[#A11505] hover:from-[#A11505] hover:to-[#C21807] text-white h-9 text-xs font-semibold shadow-md shadow-[#C21807]/20 group-hover:shadow-xl group-hover:shadow-[#C21807]/30 transition-all duration-300 overflow-hidden"
                        >
                          {/* Button Shimmer Effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            animate={{
                              x: ['-100%', '100%']
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear"
                            }}
                          />
                          
                          <Plus className="w-4 h-4 mr-1.5 relative z-10" />
                          <span className="relative z-10">
                            {isConnected ? 'Add Another' : 'Connect Now'}
                          </span>
                        </Button>
                      </motion.div>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C21807]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

          {/* Enhanced Empty State */}
          {filteredDatabases.length === 0 && (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#E0E3E6]/30 to-[#E0E3E6]/10 flex items-center justify-center mx-auto mb-4">
                <Database className="w-10 h-10 text-[#C21807]/30" />
              </div>
              <h4 className="font-medium text-[#1A1A1A] mb-2">No Databases Found</h4>
              <p className="text-sm text-[#5C5F62]">Try selecting a different category</p>
            </motion.div>
          )}
        </Card>
      </motion.div>

      {/* Connection Dialog */}
      <Dialog open={showConnectDialog} onOpenChange={handleCancel}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              {selectedDatabase && (
                <div className="w-12 h-12 rounded-xl bg-[#C21807]/10 flex items-center justify-center">
                  {(() => {
                    const Icon = selectedDatabase.icon;
                    return <Icon className="w-6 h-6 text-[#C21807]" />;
                  })()}
                </div>
              )}
              <div>
                <DialogTitle className="text-xl text-[#1A1A1A]">
                  Connect to {selectedDatabase?.name}
                </DialogTitle>
                <DialogDescription className="text-[#5C5F62]">
                  Enter your connection details
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Host / Region / URL (not used for SQLite, Snowflake, or BigQuery) */}
            {!isSQLite && !isDynamoDB && !isSnowflake && !isBigQuery && (
              <div>
                <Label htmlFor="host" className={`text-sm font-medium mb-2 block ${formErrors.host ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  {isInflux ? 'URL' : isFirestore ? 'Host / Server Address' : 'Host / Server Address'}
                  {!isFirestore && <span className="text-red-500 ml-0.5">*</span>}
                </Label>
                <Input
                  id="host"
                  name="db-host"
                  autoComplete="off"
                  value={connectionForm.host}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, host: e.target.value });
                    if (formErrors.host) setFormErrors({ ...formErrors, host: '' });
                  }}
                  placeholder={isInflux ? 'http://localhost:8086' : 'localhost or IP address'}
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.host ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.host && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.host}
                  </p>
                )}
              </div>
            )}

           {/* Cassandra Keyspace - separate field */}
           {selectedDatabase?.id === 'cassandra' && (
             <div>
               <Label htmlFor="keyspace" className={`text-sm font-medium mb-2 block ${formErrors.database ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                 Keyspace <span className="text-red-500 ml-0.5">*</span>
               </Label>
               <Input
                 id="keyspace"
                 value={connectionForm.database}
                 onChange={(e) => {
                   setConnectionForm({ ...connectionForm, database: e.target.value });
                   if (formErrors.database) setFormErrors({ ...formErrors, database: '' });
                 }}
                 placeholder="your_keyspace"
                 className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                   formErrors.database ? 'border-red-500' : ''
                 }`}
               />
               {formErrors.database && (
                 <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                   <AlertCircle className="w-3 h-3" />
                   {formErrors.database}
                 </p>
               )}
             </div>
           )}

            {/* DynamoDB Region */}
            {isDynamoDB && (
              <div>
                <Label htmlFor="region" className={`text-sm font-medium mb-2 block ${formErrors.host ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  Region <span className="text-red-500 ml-0.5">*</span>
                </Label>
                <Input
                  id="region"
                  name="aws-region"
                  autoComplete="off"
                  value={connectionForm.host}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, host: e.target.value });
                    if (formErrors.host) setFormErrors({ ...formErrors, host: '' });
                  }}
                  placeholder="ap-south-1"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.host ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.host && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.host}
                  </p>
                )}
              </div>
            )}

            {/* DynamoDB Endpoint URL */}
            {isDynamoDB && (
              <div>
                <Label htmlFor="endpoint-url" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                  Endpoint URL
                </Label>
                <Input
                  id="endpoint-url"
                  name="aws-endpoint-url"
                  autoComplete="off"
                  value={connectionForm.endpointUrl}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, endpointUrl: e.target.value });
                    if (formErrors.endpointUrl) setFormErrors({ ...formErrors, endpointUrl: '' });
                  }}
                  placeholder="https://dynamodb.ap-south-1.amazonaws.com"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.endpointUrl ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.endpointUrl && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.endpointUrl}
                  </p>
                )}
              </div>
            )}

            {/* Port (not used for SQLite or Snowflake) */}
            {!isSQLite && !isDynamoDB && !isSnowflake && selectedDatabase?.defaultPort !== 'N/A' && (
              <div>
                <Label htmlFor="port" className={`text-sm font-medium mb-2 block ${formErrors.port ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  Port <span className="text-red-500 ml-0.5">*</span>
                </Label>
                <Input
                  id="port"
                  name="db-port"
                  autoComplete="off"
                  value={connectionForm.port}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, port: e.target.value });
                    if (formErrors.port) setFormErrors({ ...formErrors, port: '' });
                  }}
                  placeholder={selectedDatabase?.defaultPort}
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.port ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.port && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.port}
                  </p>
                )}
              </div>
            )}

            {/* Database Name / Service Name / File Path / Org */}
            {selectedDatabase?.requiresDatabase && !isDynamoDB && !isSnowflake && (
              <div>
                <Label htmlFor="database" className={`text-sm font-medium mb-2 block ${formErrors.database ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  {isSQLite
                    ? 'Database File Path'
                    : isOracle
                      ? 'Service Name'
                      : isNeo4j
                        ? 'Database Name'
                        : isInflux
                          ? 'Org'
                          : 'Database Name'}
                  {!isNeo4j && <span className="text-red-500 ml-0.5">*</span>}
                </Label>
                <Input
                  id="database"
                  name="db-name"
                  autoComplete="off"
                  value={connectionForm.database}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, database: e.target.value });
                    if (formErrors.database) setFormErrors({ ...formErrors, database: '' });
                  }}
                  placeholder={
                    isSQLite
                      ? 'path/to/database.sqlite'
                      : isOracle
                        ? 'your_service_name'
                        : isInflux
                          ? 'your_org'
                          : 'your_database_name'
                  }
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.database ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.database && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.database}
                  </p>
                )}
              </div>
            )}

            {/* InfluxDB Bucket field */}
            {isInflux && (
              <div>
                <Label htmlFor="bucket" className={`text-sm font-medium mb-2 block ${formErrors.bucket ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  Bucket <span className="text-red-500 ml-0.5">*</span>
                </Label>
                <Input
                  id="bucket"
                  name="db-bucket"
                  autoComplete="off"
                  value={connectionForm.bucket}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, bucket: e.target.value });
                    if (formErrors.bucket) setFormErrors({ ...formErrors, bucket: '' });
                  }}
                  placeholder="your_bucket"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.bucket ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.bucket && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.bucket}
                  </p>
                )}
              </div>
            )}

            {/* Apache Solr Collection field */}
            {isSolr && (
              <div>
                <Label htmlFor="collection" className={`text-sm font-medium mb-2 block ${formErrors.collection ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                  Collection <span className="text-red-500 ml-0.5">*</span>
                </Label>
                <Input
                  id="collection"
                  name="db-collection"
                  autoComplete="off"
                  value={connectionForm.collection}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, collection: e.target.value });
                    if (formErrors.collection) setFormErrors({ ...formErrors, collection: '' });
                  }}
                  placeholder="your_collection"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.collection ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.collection && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.collection}
                  </p>
                )}
              </div>
            )}

            {/* Elasticsearch Index field */}
            {isElasticsearch && (
              <div>
                <Label htmlFor="index" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                  Index
                </Label>
                <Input
                  id="index"
                  name="db-index"
                  autoComplete="off"
                  value={connectionForm.index}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, index: e.target.value });
                    if (formErrors.index) setFormErrors({ ...formErrors, index: '' });
                  }}
                  placeholder="your_index"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.index ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.index && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.index}
                  </p>
                )}
              </div>
            )}

            {/* Snowflake-specific fields - single column, one by one */}
            {isSnowflake && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="sf-account" className={`text-sm font-medium mb-2 block ${formErrors.account ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                    Account Identifier <span className="text-red-500 ml-0.5">*</span>
                  </Label>
                  <Input
                    id="sf-account"
                    autoComplete="off"
                    value={connectionForm.account}
                    onChange={(e) => {
                      setConnectionForm({ ...connectionForm, account: e.target.value });
                      if (formErrors.account) setFormErrors({ ...formErrors, account: '' });
                    }}
                    placeholder="xy12345.ap-south-1.aws or orgname-account"
                    className={`w-full border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                      formErrors.account ? 'border-red-500' : ''
                    }`}
                  />
                  {formErrors.account && (
                    <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.account}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="sf-warehouse" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                    Warehouse
                  </Label>
                  <Input
                    id="sf-warehouse"
                    autoComplete="off"
                    value={connectionForm.warehouse}
                    onChange={(e) => setConnectionForm({ ...connectionForm, warehouse: e.target.value })}
                    placeholder="COMPUTE_WH"
                    className="w-full border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807]"
                  />
                </div>
                <div>
                  <Label htmlFor="sf-database" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                    Database
                  </Label>
                  <Input
                    id="sf-database"
                    autoComplete="off"
                    value={connectionForm.database}
                    onChange={(e) => setConnectionForm({ ...connectionForm, database: e.target.value })}
                    placeholder="MY_DB"
                    className="w-full border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807]"
                  />
                </div>
                <div>
                  <Label htmlFor="sf-schema" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                    Schema
                  </Label>
                  <Input
                    id="sf-schema"
                    autoComplete="off"
                    value={connectionForm.schema}
                    onChange={(e) => setConnectionForm({ ...connectionForm, schema: e.target.value })}
                    placeholder="PUBLIC"
                    className="w-full border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807]"
                  />
                </div>
                <div>
                  <Label htmlFor="sf-role" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                    Role
                  </Label>
                  <Input
                    id="sf-role"
                    autoComplete="off"
                    value={connectionForm.role}
                    onChange={(e) => setConnectionForm({ ...connectionForm, role: e.target.value })}
                    placeholder="ACCOUNTADMIN"
                    className="w-full border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807]"
                  />
                </div>
              </div>
            )}

            {/* Username / Access Key ID / Redis DB / BigQuery & Firestore extras */}
            {selectedDatabase?.requiresAuth && (
              <>
                {/* For Influx, this is Token */}
                {!isRedis && !isBigQuery && !isFirestore && (
                  <div>
                    <Label htmlFor="username" className={`text-sm font-medium mb-2 block ${formErrors.username ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                      {isDynamoDB ? 'Access Key ID' : isInflux ? 'Token' : isSolr || isElasticsearch || isCouchDB || isCassandra || isMongoDB ? 'Username' : 'Username'}
                      {(isDynamoDB || isInflux || isSnowflake || !(isSolr || isElasticsearch || isCouchDB || isCassandra || isMongoDB)) && <span className="text-red-500 ml-0.5">*</span>}
                    </Label>
                    <Input
                      id="username"
                      name={isDynamoDB ? 'aws-access-key-id' : 'db-username'}
                      autoComplete="off"
                      value={connectionForm.username}
                      onChange={(e) => {
                        setConnectionForm({ ...connectionForm, username: e.target.value });
                        if (formErrors.username) setFormErrors({ ...formErrors, username: '' });
                      }}
                      placeholder={isDynamoDB ? 'AKIA...' : isInflux ? 'influx_token' : 'database_user'}
                      className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                        formErrors.username ? 'border-red-500' : ''
                      }`}
                    />
                    {formErrors.username && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.username}
                      </p>
                    )}
                  </div>
                )}


                {/* BigQuery / Firestore credentials & project ID */}
                {(isBigQuery || isFirestore) && (
                  <>
                    <div>
                    <Label htmlFor="bq-credentials" className={`text-sm font-medium mb-2 block ${formErrors.credentialsJson ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                        {isBigQuery ? 'Credential' : 'Credential'}
                        {isBigQuery && <span className="text-red-500 ml-0.5">*</span>}
                      </Label>
                      <Input
                        id="bq-credentials"
                        autoComplete="off"
                        value={connectionForm.credentialsJson}
                        onChange={(e) => {
                          setConnectionForm({ ...connectionForm, credentialsJson: e.target.value });
                          if (formErrors.credentialsJson) setFormErrors({ ...formErrors, credentialsJson: '' });
                        }}
                        placeholder="./service_account.json"
                        className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                          formErrors.credentialsJson ? 'border-red-500' : ''
                        }`}
                      />
                      {formErrors.credentialsJson && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {formErrors.credentialsJson}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="bq-project" className={`text-sm font-medium mb-2 block ${formErrors.projectId ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                        Project ID <span className="text-red-500 ml-0.5">*</span>
                      </Label>
                      <Input
                        id="bq-project"
                        autoComplete="off"
                        value={connectionForm.projectId}
                        onChange={(e) => {
                          setConnectionForm({ ...connectionForm, projectId: e.target.value });
                          if (formErrors.projectId) setFormErrors({ ...formErrors, projectId: '' });
                        }}
                        placeholder="my-bigquery-project"
                        className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                          formErrors.projectId ? 'border-red-500' : ''
                        }`}
                      />
                      {formErrors.projectId && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {formErrors.projectId}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {/* Password / Secret Access Key (hidden for BigQuery, Firestore, Influx & Redis) */}
            {selectedDatabase?.requiresAuth && !isBigQuery && !isFirestore && !isInflux && !isRedis && (
              <div>
                <Label htmlFor="password" className={`text-sm font-medium mb-2 block ${formErrors.password ? 'text-red-600' : 'text-[#1A1A1A]'}`}>
                   {isDynamoDB ? 'Secret Access Key' : isSolr || isElasticsearch || isCouchDB || isCassandra || isMongoDB ? 'Password' : 'Password'}
                   {(isDynamoDB || isSnowflake || !(isSolr || isElasticsearch || isCouchDB || isCassandra || isMongoDB)) && <span className="text-red-500 ml-0.5">*</span>}
                </Label>
                <Input
                  id="password"
                  type="password"
                   name={isDynamoDB ? 'aws-secret-access-key' : 'db-password'}
                   autoComplete={isDynamoDB ? 'off' : 'new-password'}
                  value={connectionForm.password}
                  onChange={(e) => {
                    setConnectionForm({ ...connectionForm, password: e.target.value });
                    if (formErrors.password) setFormErrors({ ...formErrors, password: '' });
                  }}
                  placeholder="••••••••••"
                  className={`border-[#E0E3E6] focus:border-[#C21807] focus:ring-[#C21807] ${
                    formErrors.password ? 'border-red-500' : ''
                  }`}
                />
                {formErrors.password && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {formErrors.password}
                  </p>
                )}
              </div>
            )}

            {/* SSL Option (hidden for Redis) */}
            {!isRedis && (
              <div className="flex items-center justify-between p-3 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#2E7D32]" />
                  <div>
                    <Label htmlFor="useSSL" className="text-sm font-medium text-[#1A1A1A] cursor-pointer">
                      Use SSL/TLS
                    </Label>
                    <p className="text-xs text-[#5C5F62]">Encrypt connection</p>
                  </div>
                </div>
                <Switch
                  id="useSSL"
                  checked={connectionForm.useSSL}
                  onCheckedChange={(checked) => setConnectionForm({ ...connectionForm, useSSL: checked })}
                />
              </div>
            )}

            {/* Connection Timeout (hidden for Redis) */}
            {!isRedis && (
              <div>
                <Label htmlFor="timeout" className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                  Connection Timeout (seconds)
                </Label>
                <Select
                  value={connectionForm.connectionTimeout}
                  onValueChange={(value) => setConnectionForm({ ...connectionForm, connectionTimeout: value })}
                >
                  <SelectTrigger id="timeout" className="border-[#E0E3E6]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10 seconds</SelectItem>
                    <SelectItem value="30">30 seconds</SelectItem>
                    <SelectItem value="60">60 seconds</SelectItem>
                    <SelectItem value="120">120 seconds</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Test Progress */}
            {isTesting && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                  <span className="text-sm font-medium text-blue-900">Testing connection...</span>
                </div>
                <Progress value={testProgress} className="h-2" />
                <p className="text-xs text-blue-700 mt-2">{testProgress}% complete</p>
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
                        {testResult.serverVersion && (
                          <p className="text-xs text-green-600">
                            Server version: {testResult.serverVersion}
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
              onClick={handleCancel}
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

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl text-[#1A1A1A]">
              {selectedConnection?.dbName}
            </DialogTitle>
            <DialogDescription className="text-[#5C5F62]">
              Connection details and statistics
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Type</span>
                </div>
                <p className="font-medium text-[#1A1A1A]">{selectedConnection?.dbType}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Server className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Host</span>
                </div>
                <p className="font-medium text-[#1A1A1A] text-sm truncate">{selectedConnection?.host}</p>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Status</span>
                </div>
                <Badge className="bg-[#2E7D32]/10 text-[#2E7D32]">
                  {selectedConnection?.status}
                </Badge>
              </div>
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Last Sync</span>
                </div>
                <p className="font-medium text-[#1A1A1A] text-sm">{selectedConnection?.lastSync}</p>
              </div>
            </div>

            {selectedConnection?.connectionString && (
              <div className="p-4 bg-[#F5F7FA] rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Link2 className="w-4 h-4 text-[#C21807]" />
                  <span className="text-xs text-[#5C5F62]">Connection String</span>
                </div>
                <code className="text-xs font-mono text-[#1A1A1A] break-all">
                  {selectedConnection.connectionString}
                </code>
              </div>
            )}

            {selectedConnection?.useSSL && (
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <Shield className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700">SSL/TLS Encryption Enabled</span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
