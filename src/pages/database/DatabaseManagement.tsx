import React, { useState, useEffect } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
import { Textarea } from '../../components/ui/textarea';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Separator } from '../../components/ui/separator';
import {
  Database,
  Plus,
  Play,
  Square,
  Save,
  Clock,
  FileText,
  ChevronRight,
  ChevronDown,
  Table as TableIcon,
  Columns,
  Key,
  GitBranch,
  Zap,
  Eye,
  RefreshCw,
  Download,
  // Upload,
  // Copy,
  // Trash2,
  // MoreVertical,
  Search,
  // Filter,
  Code,
  BarChart3,
  Network,
  CheckCircle2,
  XCircle,
  // AlertCircle,
  Loader2,
  X,
  Sparkles,
  Activity,
  // BookOpen,
  Boxes,
  // FileCode,
  // Settings as Settings2,
  // HelpCircle,
  Info,
  FolderTree,
  // Folder,
  ArrowLeft,
  Share2,
  Server,
  Lock,
  // Type,
  // Hash,
  // AlignLeft,
  // List,
} from 'lucide-react';
import { toast } from 'sonner';

// ============================================================================
// INTERFACES
// ============================================================================

interface Connection {
  id: string;
  name: string;
  type: 'PostgreSQL' | 'MySQL' | 'MariaDB' | 'SQL Server' | 'Oracle' | 'SQLite' | 'MongoDB' | 'Redis' | 'Elasticsearch';
  host: string;
  port: string;
  database: string;
  username?: string;
  password?: string;
  ssl?: boolean;
  status: 'connected' | 'disconnected' | 'error';
  schemas?: Schema[];
  connectionString?: string;
}

interface Schema {
  name: string;
  tables?: DatabaseTable[];
  views?: ViewItem[];
  functions?: FunctionItem[];
  procedures?: ProcedureItem[];
  triggers?: TriggerItem[];
}

interface DatabaseTable {
  name: string;
  type: string;
  rowCount: number;
  size?: string;
  columns?: Column[];
  indexes?: Index[];
  constraints?: Constraint[];
  triggers?: TriggerItem[];
}

interface Column {
  name: string;
  type: string;
  nullable: boolean;
  primaryKey: boolean;
  foreignKey?: boolean;
  unique?: boolean;
  defaultValue?: string;
  comment?: string;
}

interface ViewItem {
  name: string;
  definition?: string;
}

interface FunctionItem {
  name: string;
  returns?: string;
  language?: string;
  definition?: string;
}

interface ProcedureItem {
  name: string;
  parameters?: string[];
  language?: string;
  definition?: string;
}

interface TriggerItem {
  name: string;
  table?: string;
  event?: string;
  timing?: string;
  definition?: string;
}

interface Index {
  name: string;
  columns: string[];
  unique: boolean;
  type?: string;
}

interface Constraint {
  name: string;
  type: 'PRIMARY KEY' | 'FOREIGN KEY' | 'UNIQUE' | 'CHECK';
  columns: string[];
  references?: string;
}

interface QueryTab {
  id: string;
  title: string;
  query: string;
  results?: any[];
  messages?: string[];
  executionTime?: number;
  rowsAffected?: number;
  status: 'idle' | 'running' | 'success' | 'error';
}

interface QueryHistory {
  id: string;
  query: string;
  timestamp: Date;
  executionTime: number;
  status: 'success' | 'error';
  connection: string;
}

type SelectedObject = {
  type: 'table' | 'view' | 'function' | 'procedure' | 'trigger';
  data: DatabaseTable | ViewItem | FunctionItem | ProcedureItem | TriggerItem;
  schemaName: string;
};

// ============================================================================
// SAMPLE DATA
// ============================================================================

const generateSampleData = (count: number) => {
  const states = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Post Office ${i + 1}`,
    pincode: String(110001 + i).padStart(6, '0'),
    state: states[i % states.length],
    district: `District ${(i % 10) + 1}`,
    created_at: new Date(2020 + (i % 4), i % 12, (i % 28) + 1).toISOString(),
  }));
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

interface DatabaseManagementProps {
  onNavigate?: (page: string, params?: any) => void;
  connectionId?: string;
  connectionName?: string;
  dbType?: string;
  dbTypeId?: string;
  host?: string;
  port?: string;
}

const DatabaseManagement: React.FC<DatabaseManagementProps> = ({ 
  onNavigate, 
  connectionId, 
  connectionName, 
  dbType, 
  // dbTypeId, 
  host, 
  port 
}) => {
  // ==================== STATE ====================
  // View Mode: 'landing' for connection form, 'manager' for database manager
  // If connection params are provided, start directly in 'manager' mode
  const [viewMode, setViewMode] = useState<'landing' | 'manager'>(
    connectionId ? 'manager' : 'landing'
  );
  const [showConnectionWizard, setShowConnectionWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  // const [selectedDbType, setSelectedDbType] = useState<string>('');
  const [currentView, setCurrentView] = useState<'editor' | 'structure' | 'diagram'>('editor');
  // const [leftPanelExpanded, setLeftPanelExpanded] = useState(true);
  const [bottomPanelExpanded, setBottomPanelExpanded] = useState(true);
  const [bottomPanelHeight] = useState(300);
  const [activeQueryTab, setActiveQueryTab] = useState('1');
  const [activeResultTab, setActiveResultTab] = useState('results');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set([
    'conn-1', 
    'schema-public',
    'tables-public',
    'views-public', 
    'functions-public',
    'procedures-public',
    'triggers-public'
  ]));
  const [selectedObject, setSelectedObject] = useState<SelectedObject | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  // const [showCreateDB, setShowCreateDB] = useState(false);
  // const [dbName, setDbName] = useState('');
  // const [newDbType, setNewDbType] = useState('PostgreSQL');
  const [editorScrollRef, setEditorScrollRef] = useState<HTMLTextAreaElement | null>(null);
  
  // Connection wizard form
  const [newConnection, setNewConnection] = useState({
    name: '',
    type: '',
    host: '',
    port: '',
    database: '',
    username: '',
    password: '',
    ssl: false,
  });

  // Landing page state
  const [selectedTemplate, setSelectedTemplate] = useState('PostgreSQL');
  const [formData, setFormData] = useState({
    connectionName: '',
    host: '',
    port: '5432',
    database: '',
    username: '',
    password: '',
    ssl: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewGenerated, setPreviewGenerated] = useState(false);

  // Connections - Start with empty array for landing mode
  const [connections, setConnections] = useState<Connection[]>([]);

  // Query tabs
  const [queryTabs, setQueryTabs] = useState<QueryTab[]>([
    {
      id: '1',
      title: 'Query 1',
      query: '-- Post Offices in Delhi\nSELECT id, name, pincode, district\nFROM post_offices\nWHERE state = \'Delhi\'\nORDER BY pincode\nLIMIT 50;',
      status: 'idle',
    },
  ]);

  // Query history
  const [queryHistory, setQueryHistory] = useState<QueryHistory[]>([
    {
      id: 'h1',
      query: 'SELECT COUNT(*) FROM post_offices;',
      timestamp: new Date(Date.now() - 3600000),
      executionTime: 23.45,
      status: 'success',
      connection: 'Production PostgreSQL',
    },
    {
      id: 'h2',
      query: 'SELECT * FROM employees WHERE status = \'active\';',
      timestamp: new Date(Date.now() - 7200000),
      executionTime: 156.78,
      status: 'success',
      connection: 'Production PostgreSQL',
    },
  ]);

  // Settings
  const [settings] = useState({
    theme: 'light',
    fontSize: 14,
    autoComplete: true,
    syntaxHighlight: true,
    lineNumbers: true,
    queryTimeout: 30,
    resultLimit: 1000,
    autoSave: true,
  });

  // ==================== EFFECTS ====================
  
  // Initialize connection from props when navigating from DatabaseHub
  useEffect(() => {
    if (connectionId && connectionName && dbType && host && port) {
      const sampleTables: DatabaseTable[] = [
        {
          name: 'users',
          type: 'table',
          rowCount: 15847,
          size: '2.4 MB',
          columns: [
            { name: 'id', type: 'bigint', nullable: false, primaryKey: true },
            { name: 'username', type: 'varchar(100)', nullable: false, primaryKey: false, unique: true },
            { name: 'email', type: 'varchar(255)', nullable: false, primaryKey: false, unique: true },
            { name: 'full_name', type: 'varchar(255)', nullable: false, primaryKey: false },
            { name: 'created_at', type: 'timestamp', nullable: false, primaryKey: false, defaultValue: 'now()' },
          ],
          indexes: [
            { name: 'idx_users_username', columns: ['username'], unique: true, type: 'BTREE' },
            { name: 'idx_users_email', columns: ['email'], unique: true, type: 'BTREE' },
          ],
          constraints: [
            { name: 'pk_users', type: 'PRIMARY KEY', columns: ['id'] },
            { name: 'uk_users_username', type: 'UNIQUE', columns: ['username'] },
          ],
        },
        {
          name: 'orders',
          type: 'table',
          rowCount: 45621,
          size: '8.7 MB',
          columns: [
            { name: 'order_id', type: 'bigint', nullable: false, primaryKey: true },
            { name: 'user_id', type: 'bigint', nullable: false, primaryKey: false, foreignKey: true },
            { name: 'total_amount', type: 'decimal(10,2)', nullable: false, primaryKey: false },
            { name: 'status', type: 'varchar(50)', nullable: false, primaryKey: false, defaultValue: "'pending'" },
            { name: 'created_at', type: 'timestamp', nullable: false, primaryKey: false, defaultValue: 'now()' },
          ],
          indexes: [
            { name: 'idx_orders_user_id', columns: ['user_id'], unique: false, type: 'BTREE' },
            { name: 'idx_orders_status', columns: ['status'], unique: false, type: 'BTREE' },
          ],
          constraints: [
            { name: 'pk_orders', type: 'PRIMARY KEY', columns: ['order_id'] },
            { name: 'fk_orders_user', type: 'FOREIGN KEY', columns: ['user_id'], references: 'users(id)' },
          ],
        },
        {
          name: 'post_offices',
          type: 'table',
          rowCount: 23456,
          size: '5.6 MB',
          columns: [
            { name: 'office_id', type: 'bigint', nullable: false, primaryKey: true },
            { name: 'office_name', type: 'varchar(255)', nullable: false, primaryKey: false },
            { name: 'pincode', type: 'varchar(6)', nullable: false, primaryKey: false },
            { name: 'state', type: 'varchar(100)', nullable: false, primaryKey: false },
            { name: 'district', type: 'varchar(100)', nullable: false, primaryKey: false },
          ],
          indexes: [
            { name: 'idx_post_offices_pincode', columns: ['pincode'], unique: false, type: 'BTREE' },
            { name: 'idx_post_offices_state', columns: ['state'], unique: false, type: 'BTREE' },
          ],
          constraints: [
            { name: 'pk_post_offices', type: 'PRIMARY KEY', columns: ['office_id'] },
          ],
        },
      ];

      const sampleViews: ViewItem[] = [
        {
          name: 'active_users',
          definition: `CREATE VIEW active_users AS
SELECT id, username, email, full_name
FROM users
WHERE created_at >= NOW() - INTERVAL '30 days';`
        },
        {
          name: 'order_summary',
          definition: `CREATE VIEW order_summary AS
SELECT 
  u.username,
  COUNT(o.order_id) as total_orders,
  SUM(o.total_amount) as total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.username;`
        },
      ];

      const sampleFunctions: FunctionItem[] = [
        {
          name: 'get_user_order_count',
          returns: 'integer',
          language: 'plpgsql',
          definition: `CREATE OR REPLACE FUNCTION get_user_order_count(user_id_param bigint)
RETURNS integer AS $$
DECLARE
  order_count integer;
BEGIN
  SELECT COUNT(*) INTO order_count
  FROM orders
  WHERE user_id = user_id_param;
  
  RETURN order_count;
END;
$$ LANGUAGE plpgsql;`
        },
        {
          name: 'calculate_total_revenue',
          returns: 'decimal',
          language: 'plpgsql',
          definition: `CREATE OR REPLACE FUNCTION calculate_total_revenue()
RETURNS decimal AS $$
DECLARE
  total decimal;
BEGIN
  SELECT COALESCE(SUM(total_amount), 0) INTO total
  FROM orders
  WHERE status = 'completed';
  
  RETURN total;
END;
$$ LANGUAGE plpgsql;`
        },
      ];

      const sampleProcedures: ProcedureItem[] = [
        {
          name: 'update_order_status',
          parameters: ['order_id_param bigint', 'new_status varchar'],
          language: 'plpgsql',
          definition: `CREATE OR REPLACE PROCEDURE update_order_status(
  order_id_param bigint,
  new_status varchar
)
LANGUAGE plpgsql AS $$
BEGIN
  UPDATE orders
  SET status = new_status,
      updated_at = NOW()
  WHERE order_id = order_id_param;
  
  RAISE NOTICE 'Order % status updated to %', order_id_param, new_status;
END;
$$;`
        },
        {
          name: 'archive_old_orders',
          parameters: ['days_old integer'],
          language: 'plpgsql',
          definition: `CREATE OR REPLACE PROCEDURE archive_old_orders(days_old integer)
LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO archived_orders
  SELECT * FROM orders
  WHERE created_at < NOW() - (days_old || ' days')::interval;
  
  DELETE FROM orders
  WHERE created_at < NOW() - (days_old || ' days')::interval;
  
  RAISE NOTICE 'Archived orders older than % days', days_old;
END;
$$;`
        },
      ];

      const sampleTriggers: TriggerItem[] = [
        {
          name: 'update_users_timestamp',
          table: 'users',
          event: 'UPDATE',
          timing: 'BEFORE',
          definition: `CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- Function definition
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;`
        },
        {
          name: 'log_order_changes',
          table: 'orders',
          event: 'UPDATE',
          timing: 'AFTER',
          definition: `CREATE TRIGGER log_order_changes
AFTER UPDATE ON orders
FOR EACH ROW
WHEN (OLD.status IS DISTINCT FROM NEW.status)
EXECUTE FUNCTION log_status_change();`
        },
      ];

      const newConnectionFromProps: Connection = {
        id: connectionId,
        name: connectionName,
        type: dbType as Connection['type'],
        host: host,
        port: port,
        database: connectionName,
        status: 'connected',
        schemas: [
          {
            name: 'public',
            tables: sampleTables,
            views: sampleViews,
            functions: sampleFunctions,
            procedures: sampleProcedures,
            triggers: sampleTriggers,
          },
        ],
      };
      
      // Set the connection
      setConnections([newConnectionFromProps]);
      
      // Expand the connection node, schema, and all categories by default
      setExpandedNodes(new Set([
        `conn-${connectionId}`, 
        'schema-public',
        'tables-public',
        'views-public',
        'functions-public',
        'procedures-public',
        'triggers-public'
      ]));
    }
  }, [connectionId, connectionName, dbType, host, port]);

  // ==================== HANDLERS ====================

  const toggleNode = (nodeId: string) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const handleCreateConnection = () => {
    if (!newConnection.name || !newConnection.type || !newConnection.host) {
      toast.error('Please fill in all required fields');
      return;
    }

    const id = String(connections.length + 1);
    const connection: Connection = {
      id,
      name: newConnection.name,
      type: newConnection.type as any,
      host: newConnection.host,
      port: newConnection.port,
      database: newConnection.database,
      username: newConnection.username,
      password: newConnection.password,
      ssl: newConnection.ssl,
      status: 'disconnected',
    };

    setConnections([...connections, connection]);
    toast.success(`Connection "${newConnection.name}" created successfully`);
    
    // Reset wizard
    setShowConnectionWizard(false);
    setWizardStep(1);
    setNewConnection({
      name: '',
      type: '',
      host: '',
      port: '',
      database: '',
      username: '',
      password: '',
      ssl: false,
    });
  };

  const handleTestConnection = () => {
    toast.info('Testing connection...');
    setTimeout(() => {
      toast.success('Connection successful!');
    }, 1500);
  };

  const handleConnectToDatabase = (connId: string) => {
    setConnections(connections.map(conn => 
      conn.id === connId ? { ...conn, status: 'connected' } : conn
    ));
    toast.success('Connected to database');
  };

  const handleDisconnectFromDatabase = (connId: string) => {
    setConnections(connections.map(conn => 
      conn.id === connId ? { ...conn, status: 'disconnected' } : conn
    ));
    toast.info('Disconnected from database');
  };

  const handleRunQuery = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);
    if (!currentTab || !currentTab.query.trim()) {
      toast.error('Please enter a query');
      return;
    }

    // Update tab status to running
    setQueryTabs(queryTabs.map(tab => 
      tab.id === activeQueryTab 
        ? { ...tab, status: 'running', messages: ['Executing query...'] }
        : tab
    ));

    toast.info('Executing query...');

    // Simulate query execution
    setTimeout(() => {
      const mockResults = generateSampleData(50);
      const executionTime = Math.random() * 300 + 50;
      
      setQueryTabs(queryTabs.map(tab => 
        tab.id === activeQueryTab 
          ? { 
              ...tab, 
              status: 'success',
              results: mockResults,
              executionTime,
              rowsAffected: mockResults.length,
              messages: [
                `Query executed successfully`,
                `${mockResults.length} rows returned`,
                `Execution time: ${executionTime.toFixed(2)}ms`
              ]
            }
          : tab
      ));

      // Add to history
      setQueryHistory([
        {
          id: `h${queryHistory.length + 1}`,
          query: currentTab.query,
          timestamp: new Date(),
          executionTime,
          status: 'success',
          connection: connections[0].name,
        },
        ...queryHistory
      ]);

      toast.success(`Query executed in ${executionTime.toFixed(2)}ms`);
      setBottomPanelExpanded(true);
      setActiveResultTab('results');
    }, 2000);
  };

  const handleStopQuery = () => {
    setQueryTabs(queryTabs.map(tab => 
      tab.id === activeQueryTab 
        ? { ...tab, status: 'idle', messages: ['Query execution stopped'] }
        : tab
    ));
    toast.warning('Query execution stopped');
  };

  const handleExplainQuery = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);
    if (!currentTab || !currentTab.query.trim()) {
      toast.error('Please enter a query');
      return;
    }

    toast.info('Generating query execution plan...');
    
    setTimeout(() => {
      const explainPlan = [
        '→ Seq Scan on post_offices  (cost=0.00..5234.00 rows=155000 width=64)',
        '  Filter: ((state)::text = \'Delhi\'::text)',
        '  Planning Time: 0.234 ms',
        '  Execution Time: 45.678 ms',
        '',
        'Indexes suggested:',
        '  • CREATE INDEX idx_state ON post_offices(state);',
        '',
        'Performance Tips:',
        '  • Consider adding an index on the state column',
        '  • Current query uses sequential scan (slow for large tables)',
        '  • Estimated rows: 155,000 → Actual rows: ~15,000',
      ];

      setQueryTabs(queryTabs.map(tab => 
        tab.id === activeQueryTab 
          ? { ...tab, messages: explainPlan }
          : tab
      ));

      setActiveResultTab('messages');
      setBottomPanelExpanded(true);
      toast.success('Query plan generated');
    }, 1000);
  };

  const handleFormatQuery = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);
    if (!currentTab) return;

    // Simple SQL formatting
    const formatted = currentTab.query
      .replace(/\s+/g, ' ')
      .replace(/SELECT/gi, '\nSELECT\n  ')
      .replace(/FROM/gi, '\nFROM\n  ')
      .replace(/WHERE/gi, '\nWHERE\n  ')
      .replace(/ORDER BY/gi, '\nORDER BY\n  ')
      .replace(/GROUP BY/gi, '\nGROUP BY\n  ')
      .replace(/LIMIT/gi, '\nLIMIT ')
      .replace(/,/g, ',\n  ')
      .trim();

    setQueryTabs(queryTabs.map(tab => 
      tab.id === activeQueryTab 
        ? { ...tab, query: formatted }
        : tab
    ));

    toast.success('Query formatted');
  };

  const handleSaveQuery = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);
    if (!currentTab) return;

    // In a real app, this would save to a file or database
    const blob = new Blob([currentTab.query], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentTab.title}.sql`;
    a.click();
    URL.revokeObjectURL(url);

    toast.success('Query saved');
  };

  const handleNewQueryTab = () => {
    const newId = String(queryTabs.length + 1);
    const newTab: QueryTab = {
      id: newId,
      title: `Query ${queryTabs.length + 1}`,
      query: '',
      status: 'idle',
    };
    setQueryTabs([...queryTabs, newTab]);
    setActiveQueryTab(newId);
    toast.success('New query tab created');
  };

  const handleCloseQueryTab = (tabId: string) => {
    if (queryTabs.length === 1) {
      toast.error('Cannot close the last tab');
      return;
    }

    const tabIndex = queryTabs.findIndex(tab => tab.id === tabId);
    const newTabs = queryTabs.filter(tab => tab.id !== tabId);
    setQueryTabs(newTabs);

    if (activeQueryTab === tabId) {
      const newActiveIndex = Math.max(0, tabIndex - 1);
      setActiveQueryTab(newTabs[newActiveIndex].id);
    }

    toast.success('Tab closed');
  };

  const handleUpdateQuery = (query: string) => {
    setQueryTabs(queryTabs.map(tab => 
      tab.id === activeQueryTab 
        ? { ...tab, query }
        : tab
    ));
  };

  const handleExportResults = (format: 'csv' | 'json' | 'excel') => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);
    if (!currentTab?.results) {
      toast.error('No results to export');
      return;
    }

    if (format === 'json') {
      const json = JSON.stringify(currentTab.results, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `results-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Results exported as JSON');
    } else if (format === 'csv') {
      const headers = Object.keys(currentTab.results[0]);
      const csv = [
        headers.join(','),
        ...currentTab.results.map(row => 
          headers.map(h => JSON.stringify(row[h] ?? '')).join(',')
        )
      ].join('\n');
      
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `results-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Results exported as CSV');
    } else {
      toast.info('Excel export would require a library like xlsx');
    }
  };

  const handleSelectObject = (
    type: 'table' | 'view' | 'function' | 'procedure' | 'trigger',
    data: any,
    schemaName: string
  ) => {
    setSelectedObject({ type, data, schemaName });
    setCurrentView('structure');
    toast.info(`Viewing ${type}: ${data.name}`);
  };

  // ==================== RENDER HELPERS ====================

  const getDbTypeIcon = (type: string) => {
    switch (type) {
      case 'PostgreSQL': return '🐘';
      case 'MySQL': return '🐬';
      case 'MariaDB': return '🦭';
      case 'SQL Server': return '🗄️';
      case 'Oracle': return '🔶';
      case 'SQLite': return '📦';
      case 'MongoDB': return '🍃';
      case 'Redis': return '📮';
      case 'Elasticsearch': return '🔍';
      default: return '💾';
    }
  };

  // const getDbTypeColor = (type: string): string => {
  //   switch (type) {
  //     case 'PostgreSQL': return '#336791';
  //     case 'MySQL': return '#00758F';
  //     case 'MariaDB': return '#003545';
  //     case 'SQL Server': return '#CC2927';
  //     case 'Oracle': return '#F80000';
  //     case 'SQLite': return '#003B57';
  //     case 'MongoDB': return '#47A248';
  //     case 'Redis': return '#DC382D';
  //     case 'Elasticsearch': return '#005571';
  //     default: return '#0B1B34';
  //   }
  // };

  // const getStatusColor = (status: string) => {
  //   switch (status) {
  //     case 'connected': return 'bg-green-100 text-green-700 border-green-300';
  //     case 'disconnected': return 'bg-gray-100 text-gray-700 border-gray-300';
  //     case 'error': return 'bg-red-100 text-red-700 border-red-300';
  //     default: return 'bg-gray-100 text-gray-700 border-gray-300';
  //   }
  // };

  // ==================== RENDER COMPONENTS ====================

  const renderConnectionWizard = () => (
    <Dialog open={showConnectionWizard} onOpenChange={setShowConnectionWizard}>
      <DialogContent className="max-w-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0B1B34' }}>
            <Database className="w-5 h-5" />
            Create New Connection
          </DialogTitle>
          <DialogDescription>
            Step {wizardStep} of 4: {
              wizardStep === 1 ? 'Select Database Type' :
              wizardStep === 2 ? 'Connection Details' :
              wizardStep === 3 ? 'Authentication' :
              'Review & Create'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Step 1: Database Type */}
          {wizardStep === 1 && (
            <div className="grid grid-cols-3 gap-3">
              {['PostgreSQL', 'MySQL', 'MariaDB', 'MongoDB', 'Redis', 'SQLite'].map((db) => (
                <button
                  key={db}
                  onClick={() => setNewConnection({ ...newConnection, type: db })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    newConnection.type === db
                      ? 'border-[#C21807] bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{getDbTypeIcon(db)}</div>
                  <div className="text-sm" style={{ color: '#0B1B34' }}>{db}</div>
                </button>
              ))}
            </div>
          )}

          {/* Step 2: Connection Details */}
          {wizardStep === 2 && (
            <div className="space-y-3">
              <div>
                <Label>Connection Name *</Label>
                <Input
                  value={newConnection.name}
                  onChange={(e) => setNewConnection({ ...newConnection, name: e.target.value })}
                  placeholder="Production Database"
                  className="border-gray-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Host *</Label>
                  <Input
                    value={newConnection.host}
                    onChange={(e) => setNewConnection({ ...newConnection, host: e.target.value })}
                    placeholder="localhost"
                    className="border-gray-300"
                  />
                </div>
                <div>
                  <Label>Port *</Label>
                  <Input
                    value={newConnection.port}
                    onChange={(e) => setNewConnection({ ...newConnection, port: e.target.value })}
                    placeholder="5432"
                    className="border-gray-300"
                  />
                </div>
              </div>
              <div>
                <Label>Database Name</Label>
                <Input
                  value={newConnection.database}
                  onChange={(e) => setNewConnection({ ...newConnection, database: e.target.value })}
                  placeholder="mydb"
                  className="border-gray-300"
                />
              </div>
            </div>
          )}

          {/* Step 3: Authentication */}
          {wizardStep === 3 && (
            <div className="space-y-3">
              <div>
                <Label>Username</Label>
                <Input
                  value={newConnection.username}
                  onChange={(e) => setNewConnection({ ...newConnection, username: e.target.value })}
                  placeholder="postgres"
                  className="border-gray-300"
                />
              </div>
              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={newConnection.password}
                  onChange={(e) => setNewConnection({ ...newConnection, password: e.target.value })}
                  placeholder="••••••••"
                  className="border-gray-300"
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={newConnection.ssl}
                  onCheckedChange={(checked) => setNewConnection({ ...newConnection, ssl: checked })}
                />
                <Label>Use SSL/TLS Connection</Label>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {wizardStep === 4 && (
            <div className="space-y-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-gray-600">Database Type</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.type}</div>
                </div>
                <div>
                  <div className="text-gray-600">Connection Name</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.name}</div>
                </div>
                <div>
                  <div className="text-gray-600">Host</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.host}</div>
                </div>
                <div>
                  <div className="text-gray-600">Port</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.port}</div>
                </div>
                <div>
                  <div className="text-gray-600">Database</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.database}</div>
                </div>
                <div>
                  <div className="text-gray-600">SSL</div>
                  <div className="font-medium" style={{ color: '#0B1B34' }}>{newConnection.ssl ? 'Enabled' : 'Disabled'}</div>
                </div>
              </div>
              
              <Separator />
              
              <Button onClick={handleTestConnection} variant="outline" className="w-full">
                <Activity className="w-4 h-4 mr-2" />
                Test Connection
              </Button>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={() => setWizardStep(Math.max(1, wizardStep - 1))}
              disabled={wizardStep === 1}
            >
              Previous
            </Button>
            {wizardStep < 4 ? (
              <Button
                onClick={() => setWizardStep(wizardStep + 1)}
                disabled={
                  (wizardStep === 1 && !newConnection.type) ||
                  (wizardStep === 2 && (!newConnection.name || !newConnection.host || !newConnection.port))
                }
                style={{ backgroundColor: '#C21807', color: 'white' }}
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleCreateConnection}
                style={{ backgroundColor: '#C21807', color: 'white' }}
              >
                Create Connection
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const renderHistoryDialog = () => (
    <Dialog open={showHistory} onOpenChange={setShowHistory}>
      <DialogContent className="max-w-3xl bg-white">
        <DialogHeader>
          <DialogTitle style={{ color: '#0B1B34' }}>Query History</DialogTitle>
          <DialogDescription>
            Previously executed queries
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-96">
          <div className="space-y-2">
            {queryHistory.map((item) => (
              <Card key={item.id} className="p-3 hover:bg-gray-50 cursor-pointer border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {item.status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-xs text-gray-500">
                      {item.timestamp.toLocaleString()}
                    </span>
                  </div>
                  <Badge variant="outline" className="border-gray-300">
                    {item.executionTime.toFixed(2)}ms
                  </Badge>
                </div>
                <pre className="text-sm bg-gray-100 p-2 rounded border border-gray-200 overflow-x-auto">
                  <code>{item.query}</code>
                </pre>
                <div className="text-xs text-gray-500 mt-1">{item.connection}</div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );

  const renderLeftPanel = () => (
    <div className="h-full flex flex-col bg-white border-r border-gray-300 overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-gray-300 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold" style={{ color: '#0B1B34' }}>Database Objects</h3>
          <div className="flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowConnectionWizard(true)}
              className="h-8 w-8 p-0"
              title="New Connection"
            >
              <Database className="w-4 h-4" style={{ color: '#C21807' }} />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                toast.info('Refreshing database structure...');
                setTimeout(() => toast.success('Database refreshed'), 1000);
              }}
              className="h-8 w-8 p-0"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" style={{ color: '#C21807' }} />
            </Button>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search objects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8 h-9 border-gray-300"
          />
        </div>
      </div>

      {/* Connections Tree */}
      <div className="flex-1 overflow-y-auto" style={{ minHeight: 0 }}>
        <div className="p-2">
          {connections
            .filter(conn => conn.name.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((conn) => (
            <div key={conn.id} className="mb-1">
              {/* Connection Node */}
              <div
                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer group"
                onClick={() => toggleNode(`conn-${conn.id}`)}
              >
                {expandedNodes.has(`conn-${conn.id}`) ? (
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                )}
                <div className="text-lg mr-1">{getDbTypeIcon(conn.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate" style={{ color: '#0B1B34' }}>
                      {conn.name}
                    </span>
                    {conn.status === 'connected' && (
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    )}
                  </div>
                  <div className="text-xs text-gray-500">{conn.type}</div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                  {conn.status === 'connected' ? (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDisconnectFromDatabase(conn.id);
                      }}
                    >
                      <XCircle className="w-3 h-3 text-red-600" />
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConnectToDatabase(conn.id);
                      }}
                    >
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Schemas */}
              {expandedNodes.has(`conn-${conn.id}`) && conn.schemas && (
                <div className="ml-4">
                  {conn.schemas.map((schema) => (
                    <div key={schema.name}>
                      {/* Schema Node */}
                      <div
                        className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                        onClick={() => toggleNode(`schema-${schema.name}`)}
                      >
                        {expandedNodes.has(`schema-${schema.name}`) ? (
                          <ChevronDown className="w-4 h-4 text-gray-600" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-600" />
                        )}
                        <FolderTree className="w-4 h-4 text-blue-600" />
                        <span className="text-sm" style={{ color: '#0B1B34' }}>{schema.name}</span>
                      </div>

                      {expandedNodes.has(`schema-${schema.name}`) && (
                        <div className="ml-4">
                          {/* Tables */}
                          {schema.tables && schema.tables.length > 0 && (
                            <div>
                              <div
                                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                onClick={() => toggleNode(`tables-${schema.name}`)}
                              >
                                {expandedNodes.has(`tables-${schema.name}`) ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                                <TableIcon className="w-4 h-4 text-green-600" />
                                <span className="text-sm" style={{ color: '#0B1B34' }}>Tables</span>
                                <Badge variant="secondary" className="ml-auto text-xs bg-gray-100 text-gray-700">
                                  {schema.tables.length}
                                </Badge>
                              </div>

                              {expandedNodes.has(`tables-${schema.name}`) && (
                                <div className="ml-4">
                                  {schema.tables.map((table) => (
                                    <div
                                      key={table.name}
                                      className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer group"
                                      onClick={() => handleSelectObject('table', table, schema.name)}
                                    >
                                      <TableIcon className="w-3 h-3 text-gray-500" />
                                      <span className="text-sm flex-1" style={{ color: '#0B1B34' }}>{table.name}</span>
                                      <span className="text-xs text-gray-500 opacity-0 group-hover:opacity-100">
                                        {table.rowCount.toLocaleString()}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Views */}
                          {schema.views && schema.views.length > 0 && (
                            <div>
                              <div
                                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                onClick={() => toggleNode(`views-${schema.name}`)}
                              >
                                {expandedNodes.has(`views-${schema.name}`) ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                                <Eye className="w-4 h-4 text-purple-600" />
                                <span className="text-sm" style={{ color: '#0B1B34' }}>Views</span>
                                <Badge variant="secondary" className="ml-auto text-xs bg-gray-100 text-gray-700">
                                  {schema.views.length}
                                </Badge>
                              </div>

                              {expandedNodes.has(`views-${schema.name}`) && (
                                <div className="ml-4">
                                  {schema.views.map((view) => (
                                    <div
                                      key={view.name}
                                      className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                      onClick={() => handleSelectObject('view', view, schema.name)}
                                    >
                                      <Eye className="w-3 h-3 text-gray-500" />
                                      <span className="text-sm" style={{ color: '#0B1B34' }}>{view.name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Functions */}
                          {schema.functions && schema.functions.length > 0 && (
                            <div>
                              <div
                                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                onClick={() => toggleNode(`functions-${schema.name}`)}
                              >
                                {expandedNodes.has(`functions-${schema.name}`) ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                                <Code className="w-4 h-4 text-orange-600" />
                                <span className="text-sm" style={{ color: '#0B1B34' }}>Functions</span>
                                <Badge variant="secondary" className="ml-auto text-xs bg-gray-100 text-gray-700">
                                  {schema.functions.length}
                                </Badge>
                              </div>

                              {expandedNodes.has(`functions-${schema.name}`) && (
                                <div className="ml-4">
                                  {schema.functions.map((func) => (
                                    <div
                                      key={func.name}
                                      className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                      onClick={() => handleSelectObject('function', func, schema.name)}
                                    >
                                      <Code className="w-3 h-3 text-gray-500" />
                                      <span className="text-sm" style={{ color: '#0B1B34' }}>{func.name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Procedures */}
                          {schema.procedures && schema.procedures.length > 0 && (
                            <div>
                              <div
                                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                onClick={() => toggleNode(`procedures-${schema.name}`)}
                              >
                                {expandedNodes.has(`procedures-${schema.name}`) ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                                <Boxes className="w-4 h-4 text-indigo-600" />
                                <span className="text-sm" style={{ color: '#0B1B34' }}>Procedures</span>
                                <Badge variant="secondary" className="ml-auto text-xs bg-gray-100 text-gray-700">
                                  {schema.procedures.length}
                                </Badge>
                              </div>

                              {expandedNodes.has(`procedures-${schema.name}`) && (
                                <div className="ml-4">
                                  {schema.procedures.map((proc) => (
                                    <div
                                      key={proc.name}
                                      className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                      onClick={() => handleSelectObject('procedure', proc, schema.name)}
                                    >
                                      <Boxes className="w-3 h-3 text-gray-500" />
                                      <span className="text-sm" style={{ color: '#0B1B34' }}>{proc.name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Triggers */}
                          {schema.triggers && schema.triggers.length > 0 && (
                            <div>
                              <div
                                className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                onClick={() => toggleNode(`triggers-${schema.name}`)}
                              >
                                {expandedNodes.has(`triggers-${schema.name}`) ? (
                                  <ChevronDown className="w-4 h-4 text-gray-600" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-gray-600" />
                                )}
                                <Zap className="w-4 h-4 text-yellow-600" />
                                <span className="text-sm" style={{ color: '#0B1B34' }}>Triggers</span>
                                <Badge variant="secondary" className="ml-auto text-xs bg-gray-100 text-gray-700">
                                  {schema.triggers.length}
                                </Badge>
                              </div>

                              {expandedNodes.has(`triggers-${schema.name}`) && (
                                <div className="ml-4">
                                  {schema.triggers.map((trigger) => (
                                    <div
                                      key={trigger.name}
                                      className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 cursor-pointer"
                                      onClick={() => handleSelectObject('trigger', trigger, schema.name)}
                                    >
                                      <Zap className="w-3 h-3 text-gray-500" />
                                      <span className="text-sm" style={{ color: '#0B1B34' }}>{trigger.name}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEditor = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);

    return (
      <div className="h-full flex flex-col overflow-hidden">
        {/* Top Section - SQL Editor */}
        <div 
          className="flex flex-col bg-white border-b border-gray-300" 
          style={{ 
            height: bottomPanelExpanded ? `calc(100% - ${bottomPanelHeight}px)` : '100%',
            minHeight: 0
          }}
        >
          {/* Query Tabs */}
          <div className="flex items-center gap-1 p-2 border-b border-gray-300 bg-gray-50 flex-shrink-0">
            <div className="flex-1 overflow-x-auto">
              <div className="flex gap-1">
                {queryTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-t cursor-pointer border ${
                      activeQueryTab === tab.id
                        ? 'bg-white border-gray-300 border-b-white'
                        : 'bg-gray-100 border-transparent hover:bg-gray-200'
                    }`}
                    onClick={() => setActiveQueryTab(tab.id)}
                  >
                    <span className="text-sm whitespace-nowrap" style={{ color: '#0B1B34' }}>
                      {tab.title}
                    </span>
                    {tab.status === 'running' && (
                      <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
                    )}
                    {tab.status === 'success' && (
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                    )}
                    {tab.status === 'error' && (
                      <XCircle className="w-3 h-3 text-red-600" />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCloseQueryTab(tab.id);
                      }}
                      className="hover:bg-gray-300 rounded p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={handleNewQueryTab}
                  className="px-2 py-1.5 rounded hover:bg-gray-200 text-gray-600"
                  title="New Query Tab"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex items-center gap-2 p-2 border-b border-gray-300 bg-gray-50 flex-shrink-0 overflow-x-auto">
            <Button
              size="sm"
              onClick={handleRunQuery}
              disabled={currentTab?.status === 'running'}
              style={{ backgroundColor: '#C21807', color: 'white' }}
            >
              <Play className="w-4 h-4 mr-1" />
              Run
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleStopQuery}
              disabled={currentTab?.status !== 'running'}
              className="border-gray-300"
            >
              <Square className="w-4 h-4 mr-1" />
              Stop
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleExplainQuery}
              className="border-gray-300"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              Explain
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Button
              size="sm"
              variant="outline"
              onClick={handleFormatQuery}
              className="border-gray-300"
            >
              <Code className="w-4 h-4 mr-1" />
              Format
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSaveQuery}
              className="border-gray-300"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowHistory(true)}
              className="border-gray-300"
            >
              <Clock className="w-4 h-4 mr-1" />
              History
            </Button>
            <div className="ml-auto flex items-center gap-2">
              <Badge variant="outline" className="border-gray-300">
                {connections.find(c => c.status === 'connected')?.name || 'No connection'}
              </Badge>
            </div>
          </div>

          {/* SQL Editor with Line Numbers */}
          <div className="flex-1 flex overflow-hidden min-h-0">
            {/* Line Numbers */}
            <div className="w-12 bg-gray-50 border-r border-gray-200 flex-shrink-0 overflow-y-auto" 
                 style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                 onScroll={(e) => {
                   if (editorScrollRef) {
                     editorScrollRef.scrollTop = e.currentTarget.scrollTop;
                   }
                 }}>
              <div className="py-2 px-2 text-xs text-gray-500 font-mono text-right select-none">
                {(currentTab?.query || '').split('\n').map((_, idx) => (
                  <div key={idx} style={{ lineHeight: '1.5', height: '21px' }}>
                    {idx + 1}
                  </div>
                ))}
              </div>
            </div>

            {/* Editor */}
            <div className="flex-1 overflow-hidden">
              <Textarea
                ref={(ref) => {
                  setEditorScrollRef(ref);
                  if (ref) {
                    ref.addEventListener('scroll', () => {
                      const lineNumbers = ref.parentElement?.previousElementSibling;
                      if (lineNumbers) {
                        lineNumbers.scrollTop = ref.scrollTop;
                      }
                    });
                  }
                }}
                value={currentTab?.query || ''}
                onChange={(e) => handleUpdateQuery(e.target.value)}
                placeholder="-- Write your SQL query here
SELECT * FROM post_offices
WHERE state = 'Delhi'
LIMIT 100;"
                className="w-full h-full resize-none font-mono text-sm border-0 focus-visible:ring-0 p-2"
                style={{ 
                  fontFamily: 'monospace',
                  fontSize: `${settings.fontSize}px`,
                  lineHeight: '1.5'
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Section - Results */}
        {bottomPanelExpanded && (
          <div 
            className="bg-white border-t-2 border-gray-300 flex-shrink-0" 
            style={{ height: `${bottomPanelHeight}px` }}
          >
            {renderResults()}
          </div>
        )}

        {/* Toggle Bottom Panel Button */}
        <div className="absolute bottom-2 right-2 z-10">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setBottomPanelExpanded(!bottomPanelExpanded)}
            className="shadow-lg border-gray-300 bg-white"
          >
            {bottomPanelExpanded ? (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                Hide Results
              </>
            ) : (
              <>
                <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                Show Results
              </>
            )}
          </Button>
        </div>
      </div>
    );
  };

  const renderStructure = () => {
    if (!selectedObject) {
      return (
        <div className="flex items-center justify-center h-full bg-gray-50">
          <div className="text-center text-gray-500">
            <Columns className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p>Select an object from the left panel to view its structure</p>
            <p className="text-sm mt-2">Available: Tables, Views, Functions, Procedures, Triggers</p>
          </div>
        </div>
      );
    }

    // Render based on object type
    if (selectedObject.type === 'table') {
      const table = selectedObject.data as DatabaseTable;
      return (
        <div className="h-full flex flex-col bg-white overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-300 flex-shrink-0">
            <div className="flex items-center gap-2 mb-1">
              <TableIcon className="w-5 h-5" style={{ color: '#C21807' }} />
              <h2 className="text-lg font-semibold" style={{ color: '#0B1B34' }}>{table.name}</h2>
              <Badge variant="outline" className="border-gray-300">{selectedObject.schemaName}</Badge>
            </div>
            <div className="flex gap-4 text-sm text-gray-600">
              <span>{table.rowCount.toLocaleString()} rows</span>
              {table.size && <span>{table.size}</span>}
              <span className="capitalize">{table.type}</span>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="columns" className="flex-1 flex flex-col overflow-hidden min-h-0">
            <TabsList className="mx-4 mt-2 bg-gray-100 flex-shrink-0">
              <TabsTrigger value="columns">Columns</TabsTrigger>
              <TabsTrigger value="indexes">Indexes</TabsTrigger>
              <TabsTrigger value="constraints">Constraints</TabsTrigger>
              <TabsTrigger value="ddl">DDL</TabsTrigger>
            </TabsList>

            {/* Columns Tab */}
            <TabsContent value="columns" className="flex-1 overflow-hidden m-0 min-h-0">
              <div className="h-full overflow-auto">
                <div className="p-4">
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100 border-b border-gray-300">
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Column</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Type</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Nullable</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Default</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Constraints</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.columns?.map((col, idx) => (
                          <tr key={col.name} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-mono text-sm" style={{ color: '#0B1B34' }}>
                              {col.name}
                            </td>
                            <td className="px-4 py-2 text-sm text-gray-700">{col.type}</td>
                            <td className="px-4 py-2 text-sm">
                              {col.nullable ? (
                                <span className="text-gray-500">NULL</span>
                              ) : (
                                <span className="text-red-600 font-medium">NOT NULL</span>
                              )}
                            </td>
                            <td className="px-4 py-2 text-sm text-gray-600 font-mono">
                              {col.defaultValue || '-'}
                            </td>
                            <td className="px-4 py-2">
                              <div className="flex gap-1">
                                {col.primaryKey && (
                                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-300">
                                    <Key className="w-3 h-3 mr-1" />
                                    PK
                                  </Badge>
                                )}
                                {col.foreignKey && (
                                  <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-300">
                                    <GitBranch className="w-3 h-3 mr-1" />
                                    FK
                                  </Badge>
                                )}
                                {col.unique && (
                                  <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-300">
                                    UNIQUE
                                  </Badge>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Indexes Tab */}
            <TabsContent value="indexes" className="flex-1 overflow-hidden m-0 min-h-0">
              <div className="h-full overflow-auto">
                <div className="p-4">
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100 border-b border-gray-300">
                        <tr>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Index Name</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Columns</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Type</th>
                          <th className="px-4 py-2 text-left text-sm font-semibold" style={{ color: '#0B1B34' }}>Unique</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.indexes?.map((idx, i) => (
                          <tr key={idx.name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-mono text-sm" style={{ color: '#0B1B34' }}>
                              {idx.name}
                            </td>
                            <td className="px-4 py-2 text-sm text-gray-700">
                              {idx.columns.join(', ')}
                            </td>
                            <td className="px-4 py-2 text-sm text-gray-600">{idx.type || 'BTREE'}</td>
                            <td className="px-4 py-2">
                              {idx.unique ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <XCircle className="w-4 h-4 text-gray-400" />
                              )}
                            </td>
                          </tr>
                        ))}
                        {(!table.indexes || table.indexes.length === 0) && (
                          <tr>
                            <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                              No indexes defined
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Constraints Tab */}
            <TabsContent value="constraints" className="flex-1 overflow-hidden m-0 min-h-0">
              <div className="h-full overflow-auto">
                <div className="p-4">
                  <div className="space-y-3">
                    {table.constraints?.map((constraint) => (
                      <Card key={constraint.name} className="p-3 border-gray-300">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-mono text-sm font-medium mb-1" style={{ color: '#0B1B34' }}>
                              {constraint.name}
                            </div>
                            <Badge variant="outline" className="text-xs border-gray-300">
                              {constraint.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-600">
                          Columns: <span className="font-mono">{constraint.columns.join(', ')}</span>
                        </div>
                        {constraint.references && (
                          <div className="mt-1 text-sm text-gray-600">
                            References: <span className="font-mono">{constraint.references}</span>
                          </div>
                        )}
                      </Card>
                    ))}
                    {(!table.constraints || table.constraints.length === 0) && (
                      <div className="text-center text-gray-500 py-8">
                        No constraints defined
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* DDL Tab */}
            <TabsContent value="ddl" className="flex-1 overflow-hidden m-0 min-h-0">
              <div className="h-full overflow-auto">
                <div className="p-4">
                  <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto font-mono">
                    <code>{`CREATE TABLE ${table.name} (\n${table.columns?.map(col => `  ${col.name} ${col.type}${col.nullable ? '' : ' NOT NULL'}${col.defaultValue ? ` DEFAULT ${col.defaultValue}` : ''}${col.primaryKey ? ' PRIMARY KEY' : ''}`).join(',\n')}\n);`}</code>
                  </pre>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      );
    }

    // Render View, Function, Procedure, or Trigger
    const obj = selectedObject.data as ViewItem | FunctionItem | ProcedureItem | TriggerItem;
    const iconMap = {
      view: <Eye className="w-5 h-5" style={{ color: '#C21807' }} />,
      function: <Code className="w-5 h-5" style={{ color: '#C21807' }} />,
      procedure: <Boxes className="w-5 h-5" style={{ color: '#C21807' }} />,
      trigger: <Zap className="w-5 h-5" style={{ color: '#C21807' }} />,
    };

    return (
      <div className="h-full flex flex-col bg-white overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-300 flex-shrink-0">
          <div className="flex items-center gap-2 mb-1">
            {iconMap[selectedObject.type]}
            <h2 className="text-lg font-semibold" style={{ color: '#0B1B34' }}>{obj.name}</h2>
            <Badge variant="outline" className="border-gray-300 capitalize">{selectedObject.type}</Badge>
            <Badge variant="outline" className="border-gray-300">{selectedObject.schemaName}</Badge>
          </div>
          {selectedObject.type === 'function' && (obj as FunctionItem).returns && (
            <div className="text-sm text-gray-600">
              Returns: <span className="font-mono">{(obj as FunctionItem).returns}</span>
            </div>
          )}
          {selectedObject.type === 'trigger' && (obj as TriggerItem).table && (
            <div className="text-sm text-gray-600">
              Table: <span className="font-mono">{(obj as TriggerItem).table}</span> | 
              Event: <span className="font-mono">{(obj as TriggerItem).event}</span> | 
              Timing: <span className="font-mono">{(obj as TriggerItem).timing}</span>
            </div>
          )}
        </div>

        {/* Definition */}
        <div className="flex-1 overflow-hidden min-h-0">
          <div className="h-full overflow-auto">
            <div className="p-4">
              <Label className="text-sm text-gray-600 mb-2 block">Definition</Label>
              <pre className="text-sm bg-gray-900 text-green-400 p-4 rounded-lg font-mono whitespace-pre-wrap">
                <code>{obj.definition || 'No definition available'}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDiagram = () => {
    // Simple ER Diagram visualization
    const schema = connections[0]?.schemas?.[0];
    if (!schema || !schema.tables || schema.tables.length === 0) {
      return (
        <div className="h-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <Network className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600">No tables available for diagram</p>
          </div>
        </div>
      );
    }

    return (
      <div className="h-full bg-gray-50 overflow-auto p-8">
        <div className="min-w-max">
          <div className="grid grid-cols-3 gap-6">
            {schema.tables.map((table) => (
              <Card key={table.name} className="p-4 border-2 border-gray-300 bg-white shadow-lg">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-300">
                  <TableIcon className="w-5 h-5" style={{ color: '#C21807' }} />
                  <h3 className="font-semibold" style={{ color: '#0B1B34' }}>{table.name}</h3>
                </div>
                <div className="space-y-1">
                  {table.columns?.slice(0, 6).map((col) => (
                    <div key={col.name} className="flex items-center gap-2 text-sm">
                      {col.primaryKey && <Key className="w-3 h-3 text-blue-600" />}
                      {col.foreignKey && <GitBranch className="w-3 h-3 text-purple-600" />}
                      {!col.primaryKey && !col.foreignKey && <div className="w-3" />}
                      <span className="font-mono text-xs" style={{ color: '#0B1B34' }}>{col.name}</span>
                      <span className="text-xs text-gray-500 ml-auto">{col.type}</span>
                    </div>
                  ))}
                  {table.columns && table.columns.length > 6 && (
                    <div className="text-xs text-gray-500 italic pt-1">
                      + {table.columns.length - 6} more columns
                    </div>
                  )}
                </div>
                <div className="mt-3 pt-2 border-t border-gray-200 text-xs text-gray-500">
                  {table.rowCount.toLocaleString()} rows • {table.size}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const currentTab = queryTabs.find(tab => tab.id === activeQueryTab);

    return (
      <div className="h-full flex flex-col bg-white overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center justify-between p-2 border-b border-gray-300 bg-gray-50 flex-shrink-0">
          <Tabs value={activeResultTab} onValueChange={setActiveResultTab} className="flex-1">
            <TabsList className="bg-white border border-gray-300">
              <TabsTrigger value="results" className="data-[state=active]:bg-gray-100">
                <TableIcon className="w-4 h-4 mr-1" />
                Results
                {currentTab?.results && (
                  <Badge variant="secondary" className="ml-2 bg-gray-200 text-gray-700">
                    {currentTab.results.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="messages" className="data-[state=active]:bg-gray-100">
                <FileText className="w-4 h-4 mr-1" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="stats" className="data-[state=active]:bg-gray-100">
                <BarChart3 className="w-4 h-4 mr-1" />
                Stats
              </TabsTrigger>
              <TabsTrigger value="json" className="data-[state=active]:bg-gray-100">
                <Code className="w-4 h-4 mr-1" />
                JSON
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleExportResults('csv')}
              disabled={!currentTab?.results}
              className="border-gray-300"
            >
              <Download className="w-4 h-4 mr-1" />
              CSV
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleExportResults('json')}
              disabled={!currentTab?.results}
              className="border-gray-300"
            >
              <Download className="w-4 h-4 mr-1" />
              JSON
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden min-h-0">
          {activeResultTab === 'results' && (
            <div className="h-full overflow-auto">
              {currentTab?.results && currentTab.results.length > 0 ? (
                <div className="p-2">
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-100 sticky top-0 border-b border-gray-300">
                        <tr>
                          {Object.keys(currentTab.results[0]).map((key) => (
                            <th key={key} className="px-4 py-2 text-left font-semibold whitespace-nowrap" style={{ color: '#0B1B34' }}>
                              {key}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {currentTab.results.map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            {Object.values(row).map((val: any, colIdx) => (
                              <td key={colIdx} className="px-4 py-2 border-t border-gray-200 whitespace-nowrap">
                                {val === null ? (
                                  <span className="text-gray-400 italic">NULL</span>
                                ) : typeof val === 'object' ? (
                                  JSON.stringify(val)
                                ) : (
                                  String(val)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <TableIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p>No results to display</p>
                    <p className="text-sm">Run a query to see results here</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeResultTab === 'messages' && (
            <div className="h-full overflow-auto">
              <div className="p-4 font-mono text-sm space-y-1">
                {currentTab?.messages?.map((msg, idx) => (
                  <div key={idx} className="text-gray-700">{msg}</div>
                )) || (
                  <div className="text-gray-500">No messages</div>
                )}
              </div>
            </div>
          )}

          {activeResultTab === 'stats' && (
            <div className="h-full overflow-auto">
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="p-4 border-gray-300">
                    <div className="text-sm text-gray-600">Execution Time</div>
                    <div className="text-2xl font-semibold mt-1" style={{ color: '#0B1B34' }}>
                      {currentTab?.executionTime?.toFixed(2) || '0'}ms
                    </div>
                  </Card>
                  <Card className="p-4 border-gray-300">
                    <div className="text-sm text-gray-600">Rows Returned</div>
                    <div className="text-2xl font-semibold mt-1" style={{ color: '#0B1B34' }}>
                      {currentTab?.results?.length || 0}
                    </div>
                  </Card>
                  <Card className="p-4 border-gray-300">
                    <div className="text-sm text-gray-600">Rows Affected</div>
                    <div className="text-2xl font-semibold mt-1" style={{ color: '#0B1B34' }}>
                      {currentTab?.rowsAffected || 0}
                    </div>
                  </Card>
                  <Card className="p-4 border-gray-300">
                    <div className="text-sm text-gray-600">Status</div>
                    <div className="text-2xl font-semibold mt-1 capitalize" style={{ color: '#0B1B34' }}>
                      {currentTab?.status || 'idle'}
                    </div>
                  </Card>
                </div>

                <Card className="mt-4 p-4 border-gray-300">
                  <h3 className="font-semibold mb-3" style={{ color: '#0B1B34' }}>Query Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Connection:</span>
                      <span className="font-medium">{connections.find(c => c.status === 'connected')?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Database:</span>
                      <span className="font-medium">{connections.find(c => c.status === 'connected')?.database}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{connections.find(c => c.status === 'connected')?.type}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeResultTab === 'json' && (
            <div className="h-full overflow-auto">
              <div className="p-4">
                <pre className="text-sm bg-gray-100 p-4 rounded-lg border border-gray-300">
                  <code>{JSON.stringify(currentTab?.results || [], null, 2)}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==================== LANDING PAGE RENDER ====================

  const renderLandingPage = () => {
    const templates = [
      { id: 'PostgreSQL', name: 'PostgreSQL', port: '5432', icon: Database },
      { id: 'MySQL', name: 'MySQL', port: '3306', icon: Database },
      { id: 'MongoDB', name: 'MongoDB', port: '27017', icon: Server },
      { id: 'Redis', name: 'Redis', port: '6379', icon: Zap },
    ];

    const handleTemplateChange = (template: string) => {
      setSelectedTemplate(template);
      const temp = templates.find(t => t.id === template);
      if (temp) {
        setFormData({ ...formData, port: temp.port });
      }
    };

    const handleGeneratePreview = () => {
      if (!formData.connectionName || !formData.host || !formData.database) {
        toast.error('Please fill in all required fields');
        return;
      }
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        setPreviewGenerated(true);
        toast.success('Connection preview generated!');
      }, 1500);
    };

    const handleConnect = () => {
      setIsGenerating(true);
      toast.success('Connecting to database...');
      
      setTimeout(() => {
        // Create sample connection data
        const newConnection: Connection = {
          id: '1',
          name: formData.connectionName,
          type: selectedTemplate as any,
          host: formData.host,
          port: formData.port,
          database: formData.database,
          username: formData.username,
          password: formData.password,
          ssl: formData.ssl,
          status: 'connected',
          schemas: [{
            name: 'public',
            tables: [],
            views: [],
            functions: [],
            procedures: [],
            triggers: [],
          }],
        };
        
        setConnections([newConnection]);
        setIsGenerating(false);
        setViewMode('manager');
        toast.success('Successfully connected to database!');
      }, 2000);
    };

    return (
      <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-50">
        {/* Header */}
        <div className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-sm flex items-center justify-between px-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C21807] to-[#A01505] flex items-center justify-center shadow-md">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl" style={{ color: '#0B1B34' }}>Database Connection</h1>
              <p className="text-xs text-gray-500">India Post Intelligent Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Select value={selectedTemplate} onValueChange={handleTemplateChange}>
              <SelectTrigger className="w-48 border-gray-300">
                <SelectValue placeholder="Select Template" />
              </SelectTrigger>
              <SelectContent>
                {templates.map(template => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              className="border-gray-300"
              onClick={() => {
                if (onNavigate) onNavigate('database');
              }}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Form */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-2xl mx-auto">
              {!previewGenerated ? (
                <Card className="border-2 border-gray-200 shadow-xl">
                  <div className="p-8">
                    <h2 className="text-2xl mb-6" style={{ color: '#0B1B34' }}>Configure Connection</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <Label>Connection Name *</Label>
                        <Input
                          value={formData.connectionName}
                          onChange={(e) => setFormData({ ...formData, connectionName: e.target.value })}
                          placeholder="My Database Connection"
                          className="border-gray-300"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Host *</Label>
                          <Input
                            value={formData.host}
                            onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                            placeholder="localhost"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <Label>Port</Label>
                          <Input
                            value={formData.port}
                            onChange={(e) => setFormData({ ...formData, port: e.target.value })}
                            placeholder="5432"
                            className="border-gray-300"
                          />
                        </div>
                      </div>

                      <div>
                        <Label>Database Name *</Label>
                        <Input
                          value={formData.database}
                          onChange={(e) => setFormData({ ...formData, database: e.target.value })}
                          placeholder="mydb"
                          className="border-gray-300"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Username</Label>
                          <Input
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="postgres"
                            className="border-gray-300"
                          />
                        </div>
                        <div>
                          <Label>Password</Label>
                          <Input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="••••••••"
                            className="border-gray-300"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Switch
                          checked={formData.ssl}
                          onCheckedChange={(checked) => setFormData({ ...formData, ssl: checked })}
                        />
                        <Label>Enable SSL Connection</Label>
                      </div>

                      <Button
                        onClick={handleGeneratePreview}
                        className="w-full"
                        style={{ backgroundColor: '#C21807' }}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Preview
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="max-w-4xl mx-auto border-2 border-gray-200 shadow-xl">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center border-2 border-green-200">
                          <CheckCircle2 className="w-8 h-8 text-green-600" />
                        </div>
                        <div>
                          <h2 className="text-2xl" style={{ color: '#0B1B34' }}>Connection Preview</h2>
                          <p className="text-gray-500">Ready to connect to your database</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 border-green-200">Ready</Badge>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="text-sm text-gray-500 mb-1">Connection Name</div>
                          <div style={{ color: '#0B1B34' }}>{formData.connectionName}</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="text-sm text-gray-500 mb-1">Database Type</div>
                          <div style={{ color: '#0B1B34' }}>{selectedTemplate}</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="text-sm text-gray-500 mb-1">Host</div>
                          <div style={{ color: '#0B1B34' }}>{formData.host}:{formData.port}</div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="text-sm text-gray-500 mb-1">Database</div>
                          <div style={{ color: '#0B1B34' }}>{formData.database}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <div className="text-sm text-blue-700 mb-2">Connection String</div>
                        <code className="text-sm text-blue-900 break-all">
                          {selectedTemplate.toLowerCase()}://{formData.username || 'user'}:****@{formData.host}:{formData.port}/{formData.database}
                          {formData.ssl ? '?sslmode=require' : ''}
                        </code>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <Lock className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div>
                          <div className="text-sm text-amber-900 mb-1">Security Information</div>
                          <div className="text-sm text-amber-700">
                            {formData.ssl 
                              ? 'SSL encryption is enabled. Your connection will be secure.'
                              : 'SSL is disabled. Consider enabling SSL for production environments.'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Right Panel - Actions */}
          <div className="w-80 border-l border-gray-200 bg-white overflow-y-auto">
            <div className="p-6">
              <div className="mb-6">
                <h2 className="text-lg mb-1" style={{ color: '#0B1B34' }}>Actions</h2>
                <p className="text-sm text-gray-500">Manage your database connection</p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={handleConnect}
                  disabled={!previewGenerated || isGenerating}
                  className="w-full justify-start"
                  style={{ backgroundColor: '#C21807' }}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Connect to Database
                </Button>

                <Button
                  variant="outline"
                  disabled={!previewGenerated}
                  className="w-full justify-start border-gray-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Configuration
                </Button>

                <Button
                  variant="outline"
                  disabled={!previewGenerated}
                  className="w-full justify-start border-gray-300"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share with Team
                </Button>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-900">Quick Tips</span>
                    </div>
                    <ul className="text-xs text-blue-700 space-y-1.5 ml-6 list-disc">
                      <li>Test your connection before saving</li>
                      <li>Use SSL for production databases</li>
                      <li>Store credentials securely</li>
                      <li>Enable read-only mode for analysis</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-900">Supported Features</span>
                    </div>
                    <ul className="text-xs text-green-700 space-y-1.5 ml-6 list-disc">
                      <li>SQL Query Editor</li>
                      <li>Schema Explorer</li>
                      <li>ER Diagram Viewer</li>
                      <li>Data Import/Export</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {isGenerating && (
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="p-8 text-center">
              <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin" style={{ color: '#C21807' }} />
              <h3 className="text-lg mb-2" style={{ color: '#0B1B34' }}>
                {previewGenerated ? 'Connecting to Database...' : 'Generating Preview...'}
              </h3>
              <p className="text-sm text-gray-500">
                {previewGenerated 
                  ? 'Establishing secure connection and loading schema...'
                  : 'Validating connection parameters...'}
              </p>
            </Card>
          </div>
        )}
      </div>
    );
  };

  // ==================== MAIN RENDER ====================

  // Show landing page if no connections, otherwise show manager
  if (viewMode === 'landing' || connections.length === 0) {
    return renderLandingPage();
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="h-14 border-b border-gray-300 bg-white flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (onNavigate) {
                // Navigate back to Database Hub
                onNavigate('database');
              } else {
                // Fallback to landing mode
                setViewMode('landing');
                setConnections([]);
              }
              toast.info('Disconnected from database');
            }}
            className="mr-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Database className="w-6 h-6" style={{ color: '#C21807' }} />
          <h1 className="text-xl" style={{ color: '#0B1B34' }}>
            Database IDE
          </h1>
          {connections[0] && (
            <Badge variant="outline" className="ml-2">
              {connections[0].name}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 border border-gray-300">
            <button
              onClick={() => setCurrentView('editor')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                currentView === 'editor' 
                  ? 'bg-white shadow-sm' 
                  : 'hover:bg-gray-200'
              }`}
              style={currentView === 'editor' ? { color: '#C21807' } : { color: '#0B1B34' }}
            >
              <Code className="w-4 h-4 inline mr-1" />
              Editor
            </button>
            <button
              onClick={() => setCurrentView('structure')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                currentView === 'structure' 
                  ? 'bg-white shadow-sm' 
                  : 'hover:bg-gray-200'
              }`}
              style={currentView === 'structure' ? { color: '#C21807' } : { color: '#0B1B34' }}
            >
              <Columns className="w-4 h-4 inline mr-1" />
              Structure
            </button>
            <button
              onClick={() => setCurrentView('diagram')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                currentView === 'diagram' 
                  ? 'bg-white shadow-sm' 
                  : 'hover:bg-gray-200'
              }`}
              style={currentView === 'diagram' ? { color: '#C21807' } : { color: '#0B1B34' }}
            >
              <Network className="w-4 h-4 inline mr-1" />
              Diagram
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-80 flex-shrink-0 h-full">
          {renderLeftPanel()}
        </div>

        {/* Right Panel */}
        <div className="flex-1 relative overflow-hidden">
          {currentView === 'editor' && renderEditor()}
          {currentView === 'structure' && renderStructure()}
          {currentView === 'diagram' && renderDiagram()}
        </div>
      </div>

      {/* Dialogs */}
      {renderConnectionWizard()}
      {renderHistoryDialog()}
    </div>
  );
};

export default DatabaseManagement;
