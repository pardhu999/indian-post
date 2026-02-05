import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileUp,
  Cloud,
  Server,
  ArrowRight,
  Activity,
  Zap,
  Shield,
  ChevronLeft,
  X,
  Lock,
  Upload,
  Link,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';

interface DataSourceManagerProps {
  onSourceSelected: (databaseName?: string, dbId?: string) => void;
  onBack?: () => void;
  mode?: 'quick' | 'modeling';
}

type DataSourceType = 'postgresql' | 'mysql' | 'mongodb' | 'snowflake' | 'bigquery' | 'redshift' | 'csv' | null;

type ConnectedSourceItem = {
  id: string;
  name: string;
  type: string;
  status: string;
  icon: typeof Database;
  color: string;
  lastSync: string;
  tables: number | string;
  latency: string;
  rows: string;
};

const MOCK_CONNECTED_SOURCES: ConnectedSourceItem[] = [
  { id: 'postgres', name: 'PostgreSQL', type: 'SQL Database', status: 'connected', icon: Database, color: '#0052FF', lastSync: '2 mins ago', tables: 47, latency: '12ms', rows: '2.4M' },
  { id: 'mongo', name: 'MongoDB', type: 'NoSQL Database', status: 'connected', icon: Database, color: '#10B981', lastSync: '5 mins ago', tables: 23, latency: '8ms', rows: '892K' },
  { id: 'snowflake', name: 'Snowflake', type: 'Data Warehouse', status: 'syncing', icon: Cloud, color: '#8B5CF6', lastSync: 'Syncing...', tables: 156, latency: '45ms', rows: '18.2M' },
];

export function DataSourceManager({ onSourceSelected, onBack, mode = 'modeling' }: DataSourceManagerProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedSourceType, setSelectedSourceType] = useState<DataSourceType>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [quickSources, setQuickSources] = useState<ConnectedSourceItem[]>([]);
  const [quickLoading, setQuickLoading] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);

  const connectedSources = mode === 'quick' ? quickSources : MOCK_CONNECTED_SOURCES;

  useEffect(() => {
    if (mode !== 'quick') return;
    setQuickLoading(true);
    setQuickError(null);
    quickInsightsApi.getDatabases()
      .then((res) => {
        const list: ConnectedSourceItem[] = res.databases.map((db) => ({
          id: db.dbId,
          name: db.displayName,
          type: db.dbType || 'Database',
          status: db.status || 'connected',
          icon: Database,
          color: '#0052FF',
          lastSync: '—',
          tables: '—',
          latency: '—',
          rows: '—',
        }));
        setQuickSources(list);
      })
      .catch((err) => setQuickError(err instanceof Error ? err.message : 'Failed to load databases'))
      .finally(() => setQuickLoading(false));
  }, [mode]);

  // Form states
  const [connectionName, setConnectionName] = useState('');
  const [host, setHost] = useState('');
  const [port, setPort] = useState('');
  const [database, setDatabase] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [connectionString, setConnectionString] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const availableSources = [
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      type: 'SQL Database',
      icon: Database,
      color: '#0052FF',
      description: 'Open-source relational database',
      popular: true
    },
    {
      id: 'mysql',
      name: 'MySQL',
      type: 'SQL Database',
      icon: Database,
      color: '#F59E0B',
      description: 'World\'s most popular database',
      popular: true
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      type: 'NoSQL Database',
      icon: Database,
      color: '#10B981',
      description: 'Document-oriented NoSQL database',
      popular: true
    },
    {
      id: 'snowflake',
      name: 'Snowflake',
      type: 'Cloud Warehouse',
      icon: Cloud,
      color: '#8B5CF6',
      description: 'Cloud data warehouse platform',
      popular: false
    },
    {
      id: 'bigquery',
      name: 'Google BigQuery',
      type: 'Cloud Warehouse',
      icon: Cloud,
      color: '#EF4444',
      description: 'Google Cloud analytics warehouse',
      popular: false
    },
    {
      id: 'redshift',
      name: 'Amazon Redshift',
      type: 'Cloud Warehouse',
      icon: Cloud,
      color: '#FF9900',
      description: 'AWS data warehouse service',
      popular: false
    },
    {
      id: 'csv',
      name: 'CSV / Excel Upload',
      type: 'File Upload',
      icon: FileUp,
      color: '#6B7280',
      description: 'Upload CSV, Excel, or JSON files',
      popular: true
    },
  ];

  const handleOpenDialog = () => {
    setShowAddDialog(true);
    setSelectedSourceType(null);
  };

  const handleCloseDialog = () => {
    setShowAddDialog(false);
    setSelectedSourceType(null);
    resetForm();
  };

  const resetForm = () => {
    setConnectionName('');
    setHost('');
    setPort('');
    setDatabase('');
    setUsername('');
    setPassword('');
    setConnectionString('');
    setUploadedFile(null);
  };

  const handleSelectSourceType = (type: DataSourceType) => {
    setSelectedSourceType(type);
    resetForm();
    
    // Set default ports
    if (type === 'postgresql') setPort('5432');
    if (type === 'mysql') setPort('3306');
    if (type === 'mongodb') setPort('27017');
  };

  const handleConnect = () => {
    setIsConnecting(true);
    
    // Simulate connection
    setTimeout(() => {
      setIsConnecting(false);
      handleCloseDialog();
      // Show success message (could add toast notification here)
    }, 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setConnectionName(file.name.replace(/\.[^/.]+$/, '')); // Remove extension
    }
  };

  const isFormValid = () => {
    if (selectedSourceType === 'csv') {
      return uploadedFile !== null;
    }
    
    if (selectedSourceType === 'bigquery' || selectedSourceType === 'snowflake') {
      return connectionString.trim() !== '' && connectionName.trim() !== '';
    }
    
    return (
      connectionName.trim() !== '' &&
      host.trim() !== '' &&
      port.trim() !== '' &&
      database.trim() !== '' &&
      username.trim() !== ''
    );
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#FAFBFC] via-[#F9FAFB] to-[#FAFBFC] flex overflow-hidden">
      {/* Left Sidebar - Connected Sources */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-[#E5E9F0]">
          <h2 className="text-lg font-bold text-[#111827] mb-1">Data Sources</h2>
          <p className="text-xs text-[#9CA3AF]">Manage your connections</p>
        </div>

        {/* Connected Sources List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2 mb-2">
            Connected ({connectedSources.length})
          </div>
          {mode === 'quick' && quickLoading && (
            <div className="px-2 py-4 text-xs text-[#6B7280]">Loading databases...</div>
          )}
          {mode === 'quick' && quickError && (
            <div className="px-2 py-2 text-xs text-[#DC2626]">{quickError}</div>
          )}
          {connectedSources.map((source) => {
            const Icon = source.icon;
            return (
              <button
                key={source.id}
                onClick={() => onSourceSelected(source.name, mode === 'quick' ? source.id : undefined)}
                className="w-full group"
                disabled={mode === 'quick' && quickLoading}
              >
                <Card className="p-3 border-[#E5E9F0] hover:border-[#0052FF] hover:shadow-md transition-all">
                  <div className="flex items-start gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${source.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: source.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-sm font-semibold text-[#111827] truncate">
                          {source.name}
                        </h3>
                        {source.status === 'connected' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full border-2 border-[#0052FF] border-t-transparent animate-spin flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#9CA3AF]">{source.type}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-[#9CA3AF] text-[10px]">Tables</div>
                      <div className="font-semibold text-[#374151]">{source.tables}</div>
                    </div>
                    <div>
                      <div className="text-[#9CA3AF] text-[10px]">Rows</div>
                      <div className="font-semibold text-[#374151]">{source.rows}</div>
                    </div>
                  </div>

                  {/* Last Sync */}
                  <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-[#F3F5F9]">
                    <Clock className="w-3 h-3 text-[#9CA3AF]" />
                    <span className="text-[10px] text-[#9CA3AF]">{source.lastSync}</span>
                    <Badge className="ml-auto bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px]">
                      {source.latency}
                    </Badge>
                  </div>
                </Card>
              </button>
            );
          })}
        </div>

        {/* Trust Badge */}
        <div className="p-4 border-t border-[#E5E9F0]">
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-[#F0F4FF] to-[#F9FAFB] rounded-lg">
            <Shield className="w-4 h-4 text-[#0052FF]" />
            <div className="flex-1">
              <div className="text-xs font-semibold text-[#374151]">Secure Connection</div>
              <div className="text-[10px] text-[#9CA3AF]">End-to-end encrypted</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Panel - Add Data Source */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          {/* Back Button */}
          {onBack && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6"
            >
              <Button
                onClick={onBack}
                variant="ghost"
                className="h-9"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Mode Selection
              </Button>
            </motion.div>
          )}

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-[#111827] mb-2">Connect Data Source</h1>
            <p className="text-[#6B7280]">
              Choose a data source to connect and start analyzing your data
            </p>
          </motion.div>

          {/* Large Add Data Source Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card 
              onClick={handleOpenDialog}
              className="p-8 mb-8 bg-gradient-to-br from-white to-[#FAFBFC] border-2 border-dashed border-[#D0DFFF] hover:border-[#0052FF] transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                    <Plus className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#111827] mb-1">Add New Data Source</h3>
                    <p className="text-sm text-[#6B7280]">
                      Connect to databases, warehouses, or upload files
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-[#9CA3AF] group-hover:text-[#0052FF] group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <Card className="p-4 bg-gradient-to-br from-[#F0F4FF] to-white border-[#D0DFFF]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#0052FF] bg-opacity-10 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-[#0052FF]" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Avg Response</div>
                  <div className="text-lg font-bold text-[#111827]">21ms</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-[#D1FAE5] to-white border-[#A7F3D0]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#10B981] bg-opacity-10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Uptime</div>
                  <div className="text-lg font-bold text-[#111827]">99.9%</div>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-[#FEF3C7] to-white border-[#FDE68A]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F59E0B] bg-opacity-10 flex items-center justify-center">
                  <Server className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="text-xs text-[#9CA3AF]">Data Sources</div>
                  <div className="text-lg font-bold text-[#111827]">{connectedSources.length}</div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Enterprise Trust Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#F9FAFB] to-[#F3F5F9] border border-[#E5E9F0]"
          >
            <div className="flex items-center justify-center gap-8 text-center">
              <div>
                <Shield className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
                <div className="text-xs font-semibold text-[#374151]">SOC 2 Certified</div>
              </div>
              <div className="w-px h-8 bg-[#E5E9F0]" />
              <div>
                <Database className="w-6 h-6 text-[#0052FF] mx-auto mb-2" />
                <div className="text-xs font-semibold text-[#374151]">Encrypted at Rest</div>
              </div>
              <div className="w-px h-8 bg-[#E5E9F0]" />
              <div>
                <Activity className="w-6 h-6 text-[#8B5CF6] mx-auto mb-2" />
                <div className="text-xs font-semibold text-[#374151]">99.9% Uptime SLA</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Add Data Source Dialog */}
      <AnimatePresence>
        {showAddDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleCloseDialog}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            >
              {/* Dialog Header */}
              <div className="p-6 border-b border-[#E5E9F0]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[#111827] mb-1">
                      {selectedSourceType ? 'Configure Connection' : 'Choose Data Source'}
                    </h2>
                    <p className="text-sm text-[#6B7280]">
                      {selectedSourceType 
                        ? `Enter connection details for ${availableSources.find(s => s.id === selectedSourceType)?.name}`
                        : 'Select a data source to connect to your analytics workspace'
                      }
                    </p>
                  </div>
                  <button
                    onClick={handleCloseDialog}
                    className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                  >
                    <X className="w-5 h-5 text-[#6B7280]" />
                  </button>
                </div>
              </div>

              {/* Dialog Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {!selectedSourceType ? (
                  // Source Selection Grid
                  <div className="space-y-6">
                    {/* Popular Sources */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                        <h3 className="text-sm font-semibold text-[#111827]">Popular Sources</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {availableSources.filter(s => s.popular).map((source) => {
                          const Icon = source.icon;
                          return (
                            <Card
                              key={source.id}
                              onClick={() => handleSelectSourceType(source.id as DataSourceType)}
                              className="p-4 border-[#E5E9F0] hover:border-[#0052FF] hover:shadow-md transition-all cursor-pointer group"
                            >
                              <div className="flex items-start gap-3">
                                <div 
                                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                                  style={{ backgroundColor: `${source.color}15` }}
                                >
                                  <Icon className="w-6 h-6" style={{ color: source.color }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-[#111827] mb-1">
                                    {source.name}
                                  </h4>
                                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                                    {source.description}
                                  </p>
                                  <Badge className="mt-2 bg-[#F9FAFB] text-[#6B7280] border-[#E5E9F0] text-[10px]">
                                    {source.type}
                                  </Badge>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#D1D5DB] group-hover:text-[#0052FF] group-hover:translate-x-1 transition-all flex-shrink-0" />
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    </div>

                    {/* Other Sources */}
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827] mb-4">Cloud Warehouses</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {availableSources.filter(s => !s.popular).map((source) => {
                          const Icon = source.icon;
                          return (
                            <Card
                              key={source.id}
                              onClick={() => handleSelectSourceType(source.id as DataSourceType)}
                              className="p-4 border-[#E5E9F0] hover:border-[#0052FF] hover:shadow-md transition-all cursor-pointer group"
                            >
                              <div className="flex items-start gap-3">
                                <div 
                                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                                  style={{ backgroundColor: `${source.color}15` }}
                                >
                                  <Icon className="w-6 h-6" style={{ color: source.color }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-[#111827] mb-1">
                                    {source.name}
                                  </h4>
                                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                                    {source.description}
                                  </p>
                                  <Badge className="mt-2 bg-[#F9FAFB] text-[#6B7280] border-[#E5E9F0] text-[10px]">
                                    {source.type}
                                  </Badge>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#D1D5DB] group-hover:text-[#0052FF] group-hover:translate-x-1 transition-all flex-shrink-0" />
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  // Connection Form
                  <div className="max-w-2xl mx-auto space-y-6">
                    {/* CSV Upload Form */}
                    {selectedSourceType === 'csv' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Upload File
                          </label>
                          <div className="relative">
                            <input
                              type="file"
                              accept=".csv,.xlsx,.xls,.json"
                              onChange={handleFileUpload}
                              className="hidden"
                              id="file-upload"
                            />
                            <label
                              htmlFor="file-upload"
                              className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-[#D0DFFF] rounded-xl hover:border-[#0052FF] transition-all cursor-pointer bg-gradient-to-br from-[#F9FAFB] to-white group"
                            >
                              {uploadedFile ? (
                                <div className="text-center">
                                  <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto mb-3" />
                                  <div className="text-sm font-semibold text-[#111827]">
                                    {uploadedFile.name}
                                  </div>
                                  <div className="text-xs text-[#9CA3AF] mt-1">
                                    {(uploadedFile.size / 1024).toFixed(2)} KB
                                  </div>
                                  <div className="text-xs text-[#0052FF] mt-2">
                                    Click to replace file
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center">
                                  <Upload className="w-12 h-12 text-[#9CA3AF] group-hover:text-[#0052FF] mx-auto mb-3 transition-colors" />
                                  <div className="text-sm font-semibold text-[#111827]">
                                    Click to upload or drag and drop
                                  </div>
                                  <div className="text-xs text-[#9CA3AF] mt-1">
                                    CSV, Excel, or JSON files (max 100MB)
                                  </div>
                                </div>
                              )}
                            </label>
                          </div>
                        </div>

                        {uploadedFile && (
                          <div>
                            <label className="block text-sm font-semibold text-[#374151] mb-2">
                              Dataset Name
                            </label>
                            <input
                              type="text"
                              value={connectionName}
                              onChange={(e) => setConnectionName(e.target.value)}
                              placeholder="e.g., Sales Data Q4"
                              className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Database Connection Form */}
                    {(selectedSourceType === 'postgresql' || 
                      selectedSourceType === 'mysql' || 
                      selectedSourceType === 'mongodb') && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Connection Name
                          </label>
                          <input
                            type="text"
                            value={connectionName}
                            onChange={(e) => setConnectionName(e.target.value)}
                            placeholder="e.g., Production Database"
                            className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-[#374151] mb-2">
                              Host
                            </label>
                            <input
                              type="text"
                              value={host}
                              onChange={(e) => setHost(e.target.value)}
                              placeholder="localhost or IP address"
                              className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-[#374151] mb-2">
                              Port
                            </label>
                            <input
                              type="text"
                              value={port}
                              onChange={(e) => setPort(e.target.value)}
                              placeholder="5432"
                              className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Database Name
                          </label>
                          <input
                            type="text"
                            value={database}
                            onChange={(e) => setDatabase(e.target.value)}
                            placeholder="database_name"
                            className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Username
                          </label>
                          <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="username"
                            className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Password
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full pl-10 pr-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-[#F0F4FF] rounded-xl border border-[#D0DFFF]">
                          <div className="flex items-start gap-3">
                            <Shield className="w-5 h-5 text-[#0052FF] flex-shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-semibold text-[#111827] mb-1">
                                Secure Connection
                              </div>
                              <div className="text-xs text-[#6B7280] leading-relaxed">
                                Your credentials are encrypted end-to-end and never stored in plain text. We use SSL/TLS for all database connections.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Cloud Warehouse Connection */}
                    {(selectedSourceType === 'snowflake' || 
                      selectedSourceType === 'bigquery' || 
                      selectedSourceType === 'redshift') && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Connection Name
                          </label>
                          <input
                            type="text"
                            value={connectionName}
                            onChange={(e) => setConnectionName(e.target.value)}
                            placeholder="e.g., Production Warehouse"
                            className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#374151] mb-2">
                            Connection String / Configuration
                          </label>
                          <textarea
                            value={connectionString}
                            onChange={(e) => setConnectionString(e.target.value)}
                            placeholder="Paste your connection string or JSON configuration..."
                            rows={6}
                            className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent resize-none font-mono"
                          />
                        </div>

                        <div className="p-4 bg-[#FEF3C7] rounded-xl border border-[#FDE68A]">
                          <div className="flex items-start gap-3">
                            <Link className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-semibold text-[#111827] mb-1">
                                Need help?
                              </div>
                              <div className="text-xs text-[#6B7280] leading-relaxed">
                                Check your {availableSources.find(s => s.id === selectedSourceType)?.name} documentation for connection details and authentication setup.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dialog Footer */}
              <div className="p-6 border-t border-[#E5E9F0] flex items-center justify-between bg-[#F9FAFB]">
                <Button
                  variant="ghost"
                  onClick={() => {
                    if (selectedSourceType) {
                      setSelectedSourceType(null);
                      resetForm();
                    } else {
                      handleCloseDialog();
                    }
                  }}
                >
                  {selectedSourceType ? (
                    <>
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Back to Sources
                    </>
                  ) : (
                    'Cancel'
                  )}
                </Button>

                {selectedSourceType && (
                  <Button
                    onClick={handleConnect}
                    disabled={!isFormValid() || isConnecting}
                    className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/20"
                  >
                    {isConnecting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Connecting...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Connect Data Source
                      </>
                    )}
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}