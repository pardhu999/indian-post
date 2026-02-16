import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, 
  Plus,
  CheckCircle2,
  Cloud,
  Server,
  ArrowRight,
  Activity,
  Zap,
  Shield,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  X,
  Lock,
  Upload,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Switch } from '../../components/ui/switch';
import { CreateConnectionRequest } from '../../api/services/database/connections.service';
import { quickInsightsApi, type ConnectDatabaseRequest } from '../../api/analytics/quickInsightsApi';
import { DATABASE_SOURCES, FILE_UPLOAD_SOURCE, getInputClassName } from '../../config/databaseSources';

interface DataSourceManagerProps {
  onSourceSelected: (databaseName?: string, dbId?: string, sessionId?: string | null, dbIds?: string[], dbIdToName?: Record<string, string>, dbType?: string) => void;
  onBack?: () => void;
  mode?: 'quick' | 'modeling';
  sessionId?: string | null;
  onSessionIdReceived?: (sessionId: string) => void;
}

type DataSourceType = (typeof DATABASE_SOURCES)[number]['id'] | 'csv' | null;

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

/** Guard so getDatabases is only triggered once when opening Data Sources (avoids double call from Strict Mode or effect re-run) */
let databasesFetchInFlight = false;

export function DataSourceManager({ onSourceSelected, onBack, mode = 'modeling', sessionId, onSessionIdReceived }: DataSourceManagerProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedSourceType, setSelectedSourceType] = useState<DataSourceType>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [quickSources, setQuickSources] = useState<ConnectedSourceItem[]>([]);
  const [quickLoading, setQuickLoading] = useState(true);
  const [quickError, setQuickError] = useState<string | null>(null);
  const [expandedType, setExpandedType] = useState<string | null>(null);

  /** Group by db type so same database type shows as one card with multiple dbs inside */
  const groupedByType = useMemo(() => {
    const map = new Map<string, ConnectedSourceItem[]>();
    for (const source of quickSources) {
      const key = (source.type || 'other').toLowerCase();
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(source);
    }
    return map;
  }, [quickSources]);

  const connectedSources = quickSources;
  const connectedGroupCount = groupedByType.size;

  const loadConnectedSources = useCallback((sessionIdOverride?: string | null) => {
    const sid = sessionIdOverride ?? sessionId;
    setQuickLoading(true);
    setQuickError(null);
    return quickInsightsApi
      .getDatabases(sid ?? undefined)
      .then((res) => {
        const items: ConnectedSourceItem[] = (res.databases || []).map((db) => ({
          id: db.dbId,
          name: db.displayName ?? db.dbId,
          type: db.dbType ?? '',
          status: db.status ?? '',
          icon: Database,
          color: '#0052FF',
          lastSync: '—',
          tables: '—',
          latency: '—',
          rows: '—',
        }));
        setQuickSources(items);
        const apiSessionId =
          res.session_id ?? (res.databases || []).find((d) => d.session_id)?.session_id;
        if (apiSessionId && onSessionIdReceived) {
          onSessionIdReceived(apiSessionId);
        }
      })
      .catch(() => {
        const msg = 'Could not load databases. Please check your connection and try again.';
        setQuickError(msg);
        setQuickSources([]);
        toast.error(msg);
      })
      .finally(() => setQuickLoading(false));
  }, [sessionId, onSessionIdReceived]);

  useEffect(() => {
    if (databasesFetchInFlight) return;
    databasesFetchInFlight = true;
    loadConnectedSources()?.finally(() => {
      databasesFetchInFlight = false;
    });
  }, [loadConnectedSources]);

  // Form states - dynamic fields per database (no Connection Name)
  const [formFields, setFormFields] = useState<Record<string, string>>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const availableSources = [
    ...DATABASE_SOURCES.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      icon: s.icon,
      color: s.color,
      description: s.description,
      popular: s.popular,
    })),
    {
      id: FILE_UPLOAD_SOURCE.id,
      name: FILE_UPLOAD_SOURCE.name,
      type: FILE_UPLOAD_SOURCE.type,
      icon: FILE_UPLOAD_SOURCE.icon,
      color: FILE_UPLOAD_SOURCE.color,
      description: FILE_UPLOAD_SOURCE.description,
      popular: FILE_UPLOAD_SOURCE.popular,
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
    setFormFields({});
    setUploadedFile(null);
  };

  const setFormField = (key: string, value: string) => {
    setFormFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectSourceType = (type: DataSourceType) => {
    setSelectedSourceType(type);
    resetForm();
    if (type && type !== 'csv') {
      const config = DATABASE_SOURCES.find((s) => s.id === type);
      if (config) {
        const defaults: Record<string, string> = {};
        config.fields.forEach((f) => {
          if (f.defaultValue) defaults[f.key] = f.defaultValue;
          if (f.key === 'port') defaults[f.key] = config.defaultPort;
          if (f.type === 'checkbox' || f.key === 'ssl') defaults[f.key] = 'false';
        });
        setFormFields(defaults);
      }
    }
  };

  const buildConnectionPayload = (): CreateConnectionRequest | null => {
    if (!selectedSourceType || selectedSourceType === 'csv') return null;
    const dbType = selectedSourceType === 'firebase' ? 'firestore' : selectedSourceType;
    const payload: Record<string, unknown> = { db_type: dbType };
    const keyMap: Record<string, string> = {
      host: 'host',
      port: 'port',
      database: 'database',
      username: 'username',
      password: 'password',
      region: 'region',
      access_key_id: 'access_key_id',
      secret_access_key: 'secret_access_key',
      endpoint_url: 'endpoint_url',
      project_id: 'project_id',
      credentials_json: 'credentials_json',
      dataset: 'dataset',
      location: 'location',
      account: 'account',
      warehouse: 'warehouse',
      schema: 'schema',
      role: 'role',
      api_key: 'api_key',
      service_name: 'service_name',
      keyspace: 'keyspace',
      datacenter: 'datacenter',
      file_path: 'file_path',
      cloud_id: 'cloud_id',
      organization: 'org',
      bucket: 'bucket',
      token: 'token',
      collection: 'collection',
      index: 'index',
      connection_string: 'connection_string',
      ssl: 'ssl',
    };
    const getApiKey = (formKey: string): string | undefined => {
      if (selectedSourceType === 'influxdb' && formKey === 'host') return 'uri';
      return keyMap[formKey];
    };
    Object.entries(formFields).forEach(([k, v]) => {
      if (v === undefined || v === null || String(v).trim() === '') return;
      const apiKey = getApiKey(k);
      if (!apiKey) return;
      if (apiKey === 'port') payload[apiKey] = parseInt(String(v), 10) || 0;
      else if (apiKey === 'ssl') payload[apiKey] = v === 'true';
      else payload[apiKey] = v;
    });
    return payload as unknown as CreateConnectionRequest;
  };

  const handleConnect = async () => {
    setIsConnecting(true);
    if (selectedSourceType === 'csv') {
      setTimeout(() => {
        setIsConnecting(false);
        handleCloseDialog();
        toast.success('File uploaded successfully');
      }, 1500);
      return;
    }
    const payload = buildConnectionPayload();
    if (!payload) {
      setIsConnecting(false);
      return;
    }
    try {
      if (mode === 'quick') {
        const response = await quickInsightsApi.connectDatabase(payload as unknown as ConnectDatabaseRequest);
        handleCloseDialog();
        if (response.session_id) {
          if (response.dbId) {
            const displayName = formFields.database
              ? `Postgresql - ${formFields.database}`
              : response.dbId;
            toast.success(response.message ?? 'Database connected successfully');
            onSourceSelected(displayName, response.dbId, response.session_id);
          } else {
            toast.success(response.message ?? 'Database connected successfully');
            setQuickError(null);
            onSessionIdReceived?.(response.session_id);
            loadConnectedSources(response.session_id);
          }
        } else {
          toast.success(response.message ?? 'Database connected successfully');
          loadConnectedSources();
        }
      } else {
        const response = await quickInsightsApi.connectDatabase(payload as unknown as ConnectDatabaseRequest);
        handleCloseDialog();
        if (response.session_id) {
          onSessionIdReceived?.(response.session_id);
          if (response.dbId) {
            const displayName = formFields.database
              ? `Postgresql - ${formFields.database}`
              : response.dbId;
            onSourceSelected(displayName, response.dbId, response.session_id);
          }
          loadConnectedSources(response.session_id);
        } else {
          loadConnectedSources();
        }
        toast.success(response.message ?? 'Database connected successfully');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to connect database');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
  };

  const getSelectedConfig = () =>
    selectedSourceType && selectedSourceType !== 'csv'
      ? DATABASE_SOURCES.find((s) => s.id === selectedSourceType)
      : null;

  const isFormValid = () => {
    if (selectedSourceType === 'csv') return uploadedFile !== null;
    const config = getSelectedConfig();
    if (!config) return false;
    for (const f of config.fields) {
      if (f.required) {
        const v = formFields[f.key] ?? '';
        if (f.key === 'ssl') continue; // SSL is optional
        if (!v.trim()) return false;
      }
    }
    return true;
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
            Connected ({connectedGroupCount})
          </div>
          {!quickLoading && connectedSources.length === 0 && (
            <div className="px-2 py-3 text-xs text-[#6B7280]">
              Connect a database below to get started. You will receive a session and can then select tables.
            </div>
          )}
          {quickLoading && (
            <div className="px-2 py-4 text-xs text-[#6B7280]">Loading databases...</div>
          )}
          {quickError && (
            <div className="px-2 py-2 text-xs text-[#DC2626]">{quickError}</div>
          )}
          {Array.from(groupedByType.entries()).map(([typeKey, sources]) => {
            const first = sources[0];
            const Icon = first.icon;
            const typeLabel = typeKey.charAt(0).toUpperCase() + typeKey.slice(1).toLowerCase();
            const isExpanded = expandedType === typeKey;
            const allConnected = sources.every((s) => s.status === 'connected');
            return (
              <Card
                key={typeKey}
                className={`border-[#E5E9F0] hover:border-[#0052FF] hover:shadow-md transition-all overflow-hidden ${isExpanded ? 'border-[#0052FF]' : ''}`}
              >
                <button
                  onClick={() => {
                    if (mode === 'modeling' && sources.every((s) => s.status === 'connected')) {
                      const dbIds = sources.map((s) => s.id);
                      const dbIdToName = Object.fromEntries(sources.map((s) => [s.id, s.name]));
                      onSourceSelected(typeLabel, undefined, sessionId ?? undefined, dbIds, dbIdToName, typeKey.toLowerCase());
                    } else {
                      setExpandedType((prev) => (prev === typeKey ? null : typeKey));
                    }
                  }}
                  className="w-full group text-left p-4"
                  disabled={quickLoading}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${first.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: first.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-base font-semibold text-[#111827] truncate">
                          {typeLabel}
                        </h3>
                        {allConnected ? (
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-[#0052FF] border-t-transparent animate-spin flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-[#9CA3AF]">
                        {sources.length} database{sources.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-[#9CA3AF] flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-[#9CA3AF] flex-shrink-0" />
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-[#E5E9F0] bg-[#FAFBFC]"
                    >
                      <div className="px-4 pb-4 pt-1 space-y-1">
                        {sources.map((db) => (
                          <button
                            key={db.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSourceSelected(db.name, db.id, sessionId ?? undefined);
                            }}
                            className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F0F4FF] transition-colors flex items-center gap-2"
                          >
                            <Database className="w-4 h-4 text-[#0052FF] flex-shrink-0" />
                            <span className="text-sm text-[#374151] truncate flex-1">{db.name}</span>
                            {db.status === 'connected' && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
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
                  <div className="text-lg font-bold text-[#111827]">{connectedGroupCount}</div>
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

              {/* Dialog Content - single scroll for entire modal body */}
              <div className="flex-1 overflow-y-auto p-6 min-h-0">
                {!selectedSourceType ? (
                  // Source Selection Grid - 21 Databases + CSV (no inner scroll)
                  <div className="space-y-6">
                    {/* Popular Sources */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                        <h3 className="text-sm font-semibold text-[#111827]">Popular Sources</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {availableSources.filter((s) => s.popular).map((source) => {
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

                    {/* Other Databases - non-popular */}
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827] mb-4">Other Databases</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {availableSources
                          .filter((s) => s.id !== 'csv' && !s.popular)
                          .map((source) => {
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
                                    <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-2">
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
                              value={formFields.datasetName ?? ''}
                              onChange={(e) => setFormField('datasetName', e.target.value)}
                              placeholder="e.g., Sales Data Q4"
                              className={getInputClassName()}
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Database Connection Form - Dynamic per DB type */}
                    {selectedSourceType && selectedSourceType !== 'csv' && (() => {
                      const config = getSelectedConfig();
                      if (!config) return null;
                      const isPasswordField = (k: string) => k === 'password' || k === 'secret_access_key' || k === 'token' || k === 'api_key';
                      const isTextarea = (f: { type: string; key: string }) => f.type === 'textarea';
                      const isCheckbox = (f: { type: string; key: string }) => f.type === 'checkbox' || f.key === 'ssl';
                      return (
                        <div className="space-y-4">
                          {config.fields.map((field) => (
                            <div key={field.key}>
                              <label className="block text-sm font-semibold text-[#374151] mb-2">
                                {field.label}
                                {field.required && <span className="text-[#EF4444] ml-1">*</span>}
                              </label>
                              {isCheckbox(field) ? (
                                <div className="flex items-center gap-3 pt-1">
                                  <Switch
                                    checked={formFields[field.key] === 'true'}
                                    onCheckedChange={(checked) => setFormField(field.key, checked ? 'true' : 'false')}
                                  />
                                  <span className="text-sm text-[#6B7280]">
                                    {formFields[field.key] === 'true' ? 'Enabled' : 'Disabled'}
                                  </span>
                                </div>
                              ) : isTextarea(field) ? (
                                <textarea
                                  value={formFields[field.key] ?? ''}
                                  onChange={(e) => setFormField(field.key, e.target.value)}
                                  placeholder={field.placeholder}
                                  rows={4}
                                  className={`${getInputClassName()} resize-none font-mono`}
                                />
                              ) : (
                                <div className="relative">
                                  {isPasswordField(field.key) && (
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                  )}
                                  <input
                                    type={isPasswordField(field.key) ? 'password' : field.type === 'number' ? 'number' : 'text'}
                                    value={formFields[field.key] ?? ''}
                                    onChange={(e) => setFormField(field.key, e.target.value)}
                                    placeholder={field.placeholder}
                                    className={`${getInputClassName()} ${isPasswordField(field.key) ? 'pl-10' : ''}`}
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                          <div className="p-4 bg-[#F0F4FF] rounded-xl border border-[#D0DFFF]">
                            <div className="flex items-start gap-3">
                              <Shield className="w-5 h-5 text-[#0052FF] flex-shrink-0 mt-0.5" />
                              <div>
                                <div className="text-xs font-semibold text-[#111827] mb-1">
                                  Secure Connection
                                </div>
                                <div className="text-xs text-[#6B7280] leading-relaxed">
                                  Your credentials and API keys are encrypted end-to-end and never stored in plain text. We use SSL/TLS for database connections.
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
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