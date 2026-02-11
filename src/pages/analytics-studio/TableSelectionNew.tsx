import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight,
  ChevronDown,
  Table2,
  Database,
  Check,
  Eye,
  Hash,
  Calendar,
  Type,
  ToggleLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Search,
  Filter,
  X,
  Pencil,
  Save,
  XCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';

/** For modeling multi-db: which tables belong to which db (used by nlp-query-multi-db) */
export type DatabaseSelectionItem = { db_id: string; table_names: string[] };

interface TableSelectionProps {
  onComplete: (
    selectedTables?: string[],
    metadataTableName?: string,
    dbId?: string,
    databaseSelections?: DatabaseSelectionItem[],
    metadataTableNames?: string[]
  ) => void;
  transformedTables?: string[];
  onBack?: () => void;
  mode?: 'quick' | 'modeling';
  selectedDbId?: string;
  selectedDbIds?: string[];
  selectedDbIdToName?: Record<string, string>;
  selectedDbType?: string | null;
  selectedDatabase?: string;
  sessionId?: string | null;
}

type PreviewColumn = { name: string; type: string; sample: string; description: string; category: string };

const DEFAULT_PREVIEW_COLUMNS: PreviewColumn[] = [];
const DEFAULT_PREVIEW_ROWS: string[][] = [];

export function TableSelection({ 
  onComplete, 
  transformedTables = ['revenue_transactions'], 
  onBack,
  mode = 'quick',
  selectedDbId = '',
  selectedDbIds = [],
  selectedDbIdToName = {},
  selectedDbType = null,
  selectedDatabase = '',
  sessionId,
}: TableSelectionProps) {
  const [expandedSchemas, setExpandedSchemas] = useState<string[]>(['public', 'analytics']);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [selectedTablesWithDb, setSelectedTablesWithDb] = useState<Array<{ dbId: string; tableName: string }>>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tableSearchQuery, setTableSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingColumnIndex, setEditingColumnIndex] = useState<number | null>(null);
  const [editedDescriptions, setEditedDescriptions] = useState<{ [key: number]: string }>({});
  const [saveDescriptionLoading, setSaveDescriptionLoading] = useState(false);

  const [apiTables, setApiTables] = useState<string[]>([]);
  const [apiDatabases, setApiDatabases] = useState<Array<{ db_id: string; tables: string[] }>>([]);
  const [apiTablesLoading, setApiTablesLoading] = useState(false);
  const [extractMetadataLoading, setExtractMetadataLoading] = useState(false);
  const [previewTableName, setPreviewTableName] = useState<string>('');
  const [previewColumns, setPreviewColumns] = useState<PreviewColumn[]>(DEFAULT_PREVIEW_COLUMNS);
  const [previewRows, setPreviewRows] = useState<string[][]>(DEFAULT_PREVIEW_ROWS);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [extractedMetadataTableName, setExtractedMetadataTableName] = useState<string | null>(null);
  const [metadataTableNames, setMetadataTableNames] = useState<string[]>([]);
  /** Second metadata: table list from Confirm extract; used for @ mention on Query page. First metadata name is used for nlp-query-multi-db. */
  const [secondMetadataTableNames, setSecondMetadataTableNames] = useState<string[]>([]);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [hasConfirmedOnce, setHasConfirmedOnce] = useState(false);
  const [tablesLoadError, setTablesLoadError] = useState<string | null>(null);
  const [extractMetadataError, setExtractMetadataError] = useState<string | null>(null);
  /** Per-table metadata from API (columns/row counts) after Confirm - no fallback data */
  const [tableMeta, setTableMeta] = useState<Record<string, { columnCount: number; rowCount: number }>>({});
  /** Per-table preview data (columns + sample rows) for Live Preview - all selected tables */
  const [previewByTable, setPreviewByTable] = useState<Record<string, { columns: PreviewColumn[]; rows: string[][] }>>({});
  /** Which table is currently shown in Live Preview - user can click to switch */
  const [activePreviewTable, setActivePreviewTable] = useState<string>('');

  const isModelingMultiDb = mode === 'modeling' && selectedDbIds.length > 0;
  const effectiveDbId = selectedDbId || (isModelingMultiDb ? selectedDbIds[0] : '');

  const databases = isModelingMultiDb
    ? apiDatabases.map((db) => ({
        name: db.db_id,
        schemas: [{ name: db.db_id, tables: db.tables.map((t) => ({ name: t, rows: '—', columns: 0 })) }],
      }))
    : selectedDbId
      ? [{ name: 'public', schemas: [{ name: 'public', tables: apiTables.map((name) => ({ name, rows: '—', columns: 0 })) }] }]
      : [];

  const tableSearchLower = tableSearchQuery.trim().toLowerCase();
  const databasesFilteredBySearch = tableSearchLower
    ? databases.map((db) => ({
        ...db,
        schemas: db.schemas
          .map((schema) => ({
            ...schema,
            tables: schema.tables.filter((t) => t.name.toLowerCase().includes(tableSearchLower)),
          }))
          .filter((s) => s.tables.length > 0),
      })).filter((db) => db.schemas.length > 0)
    : databases;

  // Select Tables page: API 1 — load tables for selected DB(s). Only this and the extract-metadata effect run on page open.
  useEffect(() => {
    setTablesLoadError(null);
    if (isModelingMultiDb) {
      setApiTablesLoading(true);
      quickInsightsApi
        .getTablesMultiDb(selectedDbIds, sessionId ?? undefined)
        .then((res) => {
          setApiDatabases(res.databases || []);
          if (!res.databases?.length) setTablesLoadError('No tables found for the selected database(s).');
        })
        .catch(() => {
          setApiDatabases([]);
          setTablesLoadError('Could not load tables. Please check your connection and try again.');
          toast.error('Could not load tables. Please check your connection and try again.');
        })
        .finally(() => setApiTablesLoading(false));
    } else if (selectedDbId) {
      setApiTablesLoading(true);
      quickInsightsApi
        .getTables(selectedDbId, sessionId ?? undefined)
        .then((res) => {
          setApiTables(res.tables || []);
          setApiDatabases([]);
          if (!res.tables?.length) setTablesLoadError('No tables found for this database.');
        })
        .catch(() => {
          setApiTables([]);
          setApiDatabases([]);
          setTablesLoadError('Could not load tables. Please check your connection and try again.');
          toast.error('Could not load tables. Please check your connection and try again.');
        })
        .finally(() => setApiTablesLoading(false));
    }
  }, [selectedDbId, selectedDbIds.join(','), isModelingMultiDb, sessionId]);

  // Select Tables page: API 2 — extract metadata. This metadata_table_name is passed to the Query page and used for nlp-query-multi-db only there.
  useEffect(() => {
    setExtractMetadataError(null);
    if (mode === 'modeling' && isModelingMultiDb && selectedDbIds.length > 0 && selectedDbType) {
      setExtractMetadataLoading(true);
      const database_selections = selectedDbIds.map((db_id) => ({ db_id, table_names: [] }));
      quickInsightsApi
        .extractMetadataMultiDb(
          { db_type: selectedDbType, database_selections },
          sessionId ?? undefined
        )
        .then((res) => {
          setExtractedMetadataTableName(res.metadata_table_name ?? null);
          setMetadataTableNames((res.tables ?? []).map((t) => t.table_name));
        })
        .catch(() => {
          setExtractedMetadataTableName(null);
          setMetadataTableNames([]);
          setExtractMetadataError('Could not load metadata. Please try again or go back and reconnect.');
          toast.error('Could not load metadata. Please try again or go back and reconnect.');
        })
        .finally(() => setExtractMetadataLoading(false));
    } else if (selectedDbId && mode === 'quick') {
      setExtractMetadataLoading(true);
      quickInsightsApi
        .extractMetadataByDbId(selectedDbId, sessionId ?? undefined)
        .then((res) => setExtractedMetadataTableName(res.metadata_table_name ?? null))
        .catch(() => {
          setExtractedMetadataTableName(null);
          setExtractMetadataError('Could not load metadata. Please try again or go back and reconnect.');
          toast.error('Could not load metadata. Please try again or go back and reconnect.');
        })
        .finally(() => setExtractMetadataLoading(false));
    }
  }, [selectedDbId, selectedDbIds.join(','), selectedDbType, isModelingMultiDb, mode, sessionId]);

  // For modeling multi-db, expand all db sections when loaded
  useEffect(() => {
    if (isModelingMultiDb && apiDatabases.length > 0) {
      setExpandedSchemas((prev) => {
        const ids = apiDatabases.map((d) => d.db_id);
        return Array.from(new Set([...prev, ...ids]));
      });
    }
  }, [isModelingMultiDb, apiDatabases.length]);

  useEffect(() => {
    if (isModelingMultiDb) {
      setSelectedTables(selectedTablesWithDb.map((e) => e.tableName));
    }
  }, [isModelingMultiDb, selectedTablesWithDb]);

  // Clear preview and per-table meta when user changes selection so they must Confirm again
  useEffect(() => {
    setPreviewTableName('');
    setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
    setPreviewRows(DEFAULT_PREVIEW_ROWS);
    setTableMeta({});
    setPreviewByTable({});
    setActivePreviewTable('');
    setSecondMetadataTableNames([]);
    setHasConfirmedOnce(false);
  }, [isModelingMultiDb ? selectedTablesWithDb.map((e) => `${e.dbId}:${e.tableName}`).join(',') : selectedTables.join(',')]);

  const previewData = (selectedDbId || isModelingMultiDb)
    ? (activePreviewTable && previewByTable[activePreviewTable]
        ? { table: activePreviewTable, columns: previewByTable[activePreviewTable].columns, rows: previewByTable[activePreviewTable].rows }
        : { table: previewTableName, columns: previewColumns, rows: previewRows })
    : { table: '', columns: DEFAULT_PREVIEW_COLUMNS, rows: DEFAULT_PREVIEW_ROWS };

  const toggleSchema = (schema: string) => {
    setExpandedSchemas(prev =>
      prev.includes(schema) ? prev.filter(s => s !== schema) : [...prev, schema]
    );
  };

  const toggleTable = (table: string, dbId?: string) => {
    if (mode === 'quick' || !isModelingMultiDb) {
      setSelectedTables((prev) =>
        prev.includes(table) ? prev.filter((t) => t !== table) : [...prev, table]
      );
      setSelectedTablesWithDb([]);
    } else if (mode === 'modeling' && dbId) {
      setSelectedTablesWithDb((prev) => {
        const exists = prev.some((e) => e.dbId === dbId && e.tableName === table);
        if (exists) return prev.filter((e) => !(e.dbId === dbId && e.tableName === table));
        return [...prev, { dbId, tableName: table }];
      });
    }
  };

  const effectiveSelectedTables = isModelingMultiDb
    ? selectedTablesWithDb.map((e) => e.tableName)
    : selectedTables;

  const handleConfirm = () => {
    const tablesToConfirm = isModelingMultiDb ? selectedTablesWithDb : selectedTables.map((t) => ({ dbId: effectiveDbId, tableName: t }));
    if (tablesToConfirm.length === 0) return;
    if (!isModelingMultiDb && !selectedDbId) return;
    setConfirmLoading(true);
    setPreviewLoading(true);
    const dbGroups = tablesToConfirm.reduce(
      (acc, e) => {
        if (!acc[e.dbId]) acc[e.dbId] = [];
        acc[e.dbId].push(e.tableName);
        return acc;
      },
      {} as Record<string, string[]>
    );

    if (isModelingMultiDb) {
      const dbType = selectedDbType ?? '';
      if (!dbType) {
        setPreviewLoading(false);
        setConfirmLoading(false);
        return;
      }
      const database_selections = Object.entries(dbGroups).map(([db_id, table_names]) => ({ db_id, table_names }));
      const databasesPayload = database_selections.map(({ db_id, table_names }) => ({ db_id, table_names }));

      Promise.all([
        quickInsightsApi.extractMetadataMultiDb({ db_type: dbType, database_selections }, sessionId ?? undefined),
        quickInsightsApi.getMetadataColumnsMultiDb(databasesPayload, sessionId ?? undefined),
        quickInsightsApi.getSampleDataMultiple(databasesPayload, 4, sessionId ?? undefined),
      ])
        .then(([extractRes, columnsRes, sampleRes]) => {
          // First metadata: keep extractedMetadataTableName for nlp-query-multi-db. Second metadata: use this extract's tables for @ list on Query page.
          setSecondMetadataTableNames((extractRes.tables ?? []).map((t) => t.table_name));
          const columnsByTable: Record<string, Array<{ column_name: string; description: string }>> = {};
          (columnsRes ?? []).forEach((item) => {
            columnsByTable[item.table_name] = item.columns ?? [];
          });
          const rowsByTable: Record<string, Record<string, unknown>[]> = {};
          (sampleRes ?? []).forEach((item) => {
            rowsByTable[item.table_name] = Array.isArray(item.rows) ? item.rows : [];
          });

          const meta: Record<string, { columnCount: number; rowCount: number }> = {};
          const byTable: Record<string, { columns: PreviewColumn[]; rows: string[][] }> = {};

          (extractRes.tables ?? []).forEach((t) => {
            const apiCols = columnsByTable[t.table_name] ?? [];
            const extractCols = t.columns ?? [];
            const columns: PreviewColumn[] = extractCols.length > 0
              ? extractCols.map((c) => {
                  const descItem = apiCols.find((ac) => ac.column_name === c.name);
                  return {
                    name: c.name,
                    type: c.data_type ?? 'text',
                    sample: '',
                    description: descItem?.description ?? c.description ?? '',
                    category: 'Metadata',
                  };
                })
              : apiCols.map((c) => ({
                  name: c.column_name,
                  type: 'text',
                  sample: '',
                  description: c.description ?? '',
                  category: 'Metadata',
                }));
            const rawRows = rowsByTable[t.table_name] ?? [];
            const rows: string[][] = rawRows.map((r) => Object.values(r).map((v) => (v != null ? String(v) : '')));
            meta[t.table_name] = { columnCount: columns.length, rowCount: rawRows.length };
            byTable[t.table_name] = { columns, rows };
          });

          setTableMeta(meta);
          setPreviewByTable(byTable);
          setHasConfirmedOnce(true);
          const firstTableName = effectiveSelectedTables[0];
          if (firstTableName) {
            setActivePreviewTable(firstTableName);
            setPreviewTableName(firstTableName);
            const firstData = byTable[firstTableName];
            setPreviewColumns(firstData?.columns ?? []);
            setPreviewRows(firstData?.rows ?? []);
          }
        })
        .catch(() => {
          setTableMeta({});
          setPreviewByTable({});
          setActivePreviewTable('');
          setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
          setPreviewRows(DEFAULT_PREVIEW_ROWS);
          toast.error('Could not load preview. Please try again.');
        })
        .finally(() => {
          setPreviewLoading(false);
          setConfirmLoading(false);
        });
      return;
    }

    const promises = Object.entries(dbGroups).flatMap(([dbId, tableNames]) => [
      quickInsightsApi.getMetadataColumns(dbId, tableNames, sessionId ?? undefined),
      quickInsightsApi.getSampleData({ db_id: dbId, table_names: tableNames, limit: 4 }, sessionId ?? undefined),
    ]);
    Promise.all(promises)
      .then((results) => {
        const colsArrays = results.filter((_, i) => i % 2 === 0);
        const sampleArrays = results.filter((_, i) => i % 2 === 1);
        const colsRes = colsArrays.flat();
        const sampleRes = sampleArrays.flat();
        const columnsArray = Array.isArray(colsRes) ? colsRes : [];
        const sampleArray = Array.isArray(sampleRes) ? sampleRes : [];
        const meta: Record<string, { columnCount: number; rowCount: number }> = {};
        const byTable: Record<string, { columns: PreviewColumn[]; rows: string[][] }> = {};
        columnsArray.forEach((item: { table_name: string; columns?: Array<{ column_name: string; description?: string }> }) => {
          const count = Array.isArray(item.columns) ? item.columns.length : 0;
          meta[item.table_name] = { columnCount: count, rowCount: meta[item.table_name]?.rowCount ?? 0 };
          const colList = item.columns ?? [];
          byTable[item.table_name] = {
            columns: colList.map((c: { column_name: string; description?: string }) => ({
              name: c.column_name,
              type: 'text',
              sample: '',
              description: c.description || '',
              category: 'Metadata',
            })),
            rows: byTable[item.table_name]?.rows ?? [],
          };
        });
        sampleArray.forEach((item: { table_name: string; row_count?: number; rows?: unknown[] }) => {
          const rowCount = typeof item.row_count === 'number' ? item.row_count : (Array.isArray(item.rows) ? item.rows.length : 0);
          if (meta[item.table_name]) meta[item.table_name].rowCount = rowCount;
          else meta[item.table_name] = { columnCount: 0, rowCount };
          const rows: string[][] = Array.isArray(item.rows)
            ? (item.rows as Record<string, unknown>[]).map((r) =>
                Object.values(r).map((v) => (v != null ? String(v) : ''))
              )
            : [];
          if (byTable[item.table_name]) byTable[item.table_name].rows = rows;
          else byTable[item.table_name] = { columns: [], rows };
        });
        setTableMeta(meta);
        setPreviewByTable(byTable);
        setHasConfirmedOnce(true);
        const firstTableName = effectiveSelectedTables[0];
        setActivePreviewTable(firstTableName);
        setPreviewTableName(firstTableName);
        const firstCols = byTable[firstTableName]?.columns ?? [];
        const firstRows = byTable[firstTableName]?.rows ?? [];
        setPreviewColumns(firstCols);
        setPreviewRows(firstRows);
      })
      .catch(() => {
        setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
        setPreviewRows(DEFAULT_PREVIEW_ROWS);
        setTableMeta({});
        setPreviewByTable({});
        setActivePreviewTable('');
        toast.error('Could not load preview. Please try again.');
      })
      .finally(() => {
        setPreviewLoading(false);
        setConfirmLoading(false);
      });
  };

  const handleContinue = () => {
    const tablesToPass = effectiveSelectedTables;
    // First metadata: use only the first extract's name for nlp-query-multi-db. Second metadata: table list for @ (from Confirm when available).
    const metaName = extractedMetadataTableName ?? undefined;
    const tableNamesForMention = secondMetadataTableNames.length > 0 ? secondMetadataTableNames : metadataTableNames;
    if (isModelingMultiDb && selectedTablesWithDb.length > 0) {
      const dbGroups = selectedTablesWithDb.reduce(
        (acc, e) => {
          if (!acc[e.dbId]) acc[e.dbId] = [];
          acc[e.dbId].push(e.tableName);
          return acc;
        },
        {} as Record<string, string[]>
      );
      const databaseSelections = Object.entries(dbGroups).map(([db_id, table_names]) => ({ db_id, table_names }));
      onComplete(tablesToPass, metaName, undefined, databaseSelections, tableNamesForMention.length > 0 ? tableNamesForMention : undefined);
    } else if (selectedDbId) {
      onComplete(tablesToPass, metaName, selectedDbId);
    } else {
      onComplete(tablesToPass, metaName);
    }
  };

  const getTypeIcon = (type: string) => {
    if (type.includes('int')) return Hash;
    if (type.includes('timestamp') || type.includes('date')) return Calendar;
    if (type.includes('bool')) return ToggleLeft;
    return Type;
  };

  const handleSaveColumnDescription = async (col: { name: string; description: string }, columnIndex: number) => {
    if (!activePreviewTable) return;
    const dbId = isModelingMultiDb
      ? (selectedTablesWithDb.find((e) => e.tableName === activePreviewTable)?.dbId ?? selectedDbIds[0] ?? '')
      : effectiveDbId;
    if (!dbId) return;
    const description = editedDescriptions[columnIndex] !== undefined ? editedDescriptions[columnIndex] : col.description;
    setSaveDescriptionLoading(true);
    try {
      await quickInsightsApi.updateColumnDescription(
        { db_id: dbId, table_name: activePreviewTable, columns: [{ column_name: col.name, description }] },
        sessionId ?? undefined
      );
      toast.success('Description saved');
      setEditingColumnIndex(null);
    } catch {
      toast.error('Could not save description. Please try again.');
    } finally {
      setSaveDescriptionLoading(false);
    }
  };

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(previewData.columns.map(col => col.category)))];

  // Filter columns based on search and category
  const filteredColumns = previewData.columns.filter(col => {
    const name = String(col?.name ?? '');
    const description = String(col?.description ?? '');
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = !query || name.toLowerCase().includes(query) || description.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'All' || col.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get column count by category
  const getCategoryCount = (category: string) => {
    if (category === 'All') return previewData.columns.length;
    return previewData.columns.filter(col => col.category === category).length;
  };

  return (
    <div className="h-screen bg-[#FAFBFC] flex overflow-hidden">
      {/* Left Panel - Database Tree */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E5E9F0]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#111827]">PostgreSQL</h2>
              <p className="text-xs text-[#9CA3AF]">
                {isModelingMultiDb
                  ? `${selectedDbIds.length} database${selectedDbIds.length !== 1 ? 's' : ''}`
                  : selectedDatabase || selectedDbId || '—'}
              </p>
            </div>
          </div>
          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-xs">
            <Check className="w-3 h-3 mr-1" />
            Connected
          </Badge>
        </div>

        {/* Schema Tree */}
        <div className="flex-1 overflow-y-auto p-4">
          {databases.length > 0 && (
            <div className="mb-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                <input
                  type="text"
                  placeholder="Search tables..."
                  value={tableSearchQuery}
                  onChange={(e) => setTableSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 text-sm border border-[#E5E9F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF]"
                />
                {tableSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setTableSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280]"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
          {(mode === 'quick' || isModelingMultiDb) && apiTablesLoading && (
            <div className="px-2 py-2 text-xs text-[#6B7280]">Loading tables...</div>
          )}
          {tablesLoadError && !apiTablesLoading && (
            <div className="px-2 py-2 text-xs text-[#DC2626] bg-[#FEF2F2] rounded-lg border border-[#FECACA] mb-2">
              {tablesLoadError}
            </div>
          )}
          {extractMetadataError && !extractMetadataLoading && (
            <div className="px-2 py-2 text-xs text-[#DC2626] bg-[#FEF2F2] rounded-lg border border-[#FECACA] mb-2">
              {extractMetadataError}
            </div>
          )}
          {databasesFilteredBySearch.flatMap((db) =>
            db.schemas.map((schema) => {
              const rawName = selectedDbIdToName[schema.name] ?? schema.name;
              const displayName = rawName.replace(/^Postgresql\s*-\s*/i, '').trim() || rawName;
              return (
            <div key={schema.name} className="mb-2">
              {/* Schema Header */}
              <button
                onClick={() => toggleSchema(schema.name)}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F3F5F9] transition-colors group"
              >
                {expandedSchemas.includes(schema.name) ? (
                  <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                )}
                <Database className="w-4 h-4 text-[#9CA3AF]" />
                <span className="text-sm font-semibold text-[#374151]">{displayName}</span>
                <span className="text-xs text-[#9CA3AF] ml-auto">{schema.tables.length}</span>
              </button>

              {/* Tables */}
              {expandedSchemas.includes(schema.name) && (
                <div className="ml-6 mt-1 space-y-0.5">
                  {schema.tables.map((table) => {
                    const isSelected = isModelingMultiDb
                      ? selectedTablesWithDb.some((e) => e.dbId === schema.name && e.tableName === table.name)
                      : selectedTables.includes(table.name);
                    const isTransformed = transformedTables.includes(table.name);
                    return (
                      <button
                        key={isModelingMultiDb ? `${schema.name}:${table.name}` : table.name}
                        onClick={() => toggleTable(table.name, isModelingMultiDb ? schema.name : undefined)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all group ${
                          isSelected
                            ? 'bg-[#F0F4FF] border border-[#D0DFFF]'
                            : 'hover:bg-[#F3F5F9]'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? 'bg-[#0052FF] border-[#0052FF]'
                            : 'border-[#D1D5DB] bg-white'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <Table2 className={`w-3.5 h-3.5 ${
                          isSelected ? 'text-[#0052FF]' : 'text-[#9CA3AF]'
                        }`} />
                        <span className={`text-xs flex-1 text-left truncate ${
                          isSelected ? 'text-[#0052FF] font-semibold' : 'text-[#6B7280]'
                        }`}>
                          {table.name}
                        </span>
                        {isTransformed && (
                          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px] flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Ready
                          </Badge>
                        )}
                        {!isTransformed && (
                          <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                            {table.rows}
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
            })
          )}
        </div>

        {/* Footer Stats */}
        <div className="p-4 border-t border-[#E5E9F0] bg-[#FAFBFC]">
          <div className="text-xs text-[#9CA3AF] mb-2">Selection Summary</div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Tables selected</span>
            <span className="font-bold text-[#0052FF]">{effectiveSelectedTables.length}</span>
          </div>
        </div>
      </motion.div>

      {/* Center Panel - Selected Tables & Joins */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 overflow-y-auto p-6"
      >
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#111827] mb-2">Select Tables</h1>
          <p className="text-sm text-[#6B7280]">
            {mode === 'quick' 
              ? 'Select one or more tables from the connected database for analysis' 
              : 'Select tables and review AI-suggested relationships'
            }
          </p>
        </div>

        {/* Selected Tables */}
        <Card className="p-5 mb-6 border-[#E5E9F0]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <h3 className="text-sm font-semibold text-[#111827]">{mode === 'quick' ? 'Selected Tables' : 'Selected Tables'}</h3>
              <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] shrink-0">
                {effectiveSelectedTables.length} selected
              </Badge>
            </div>
            {effectiveSelectedTables.length > 0 && (
              <Button
                onClick={handleConfirm}
                disabled={confirmLoading || apiTablesLoading || extractMetadataLoading}
                size="sm"
                className="h-9 px-4 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-md shadow-blue-500/20 disabled:opacity-40 shrink-0"
              >
                {confirmLoading ? (
                  <>
                    <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin mr-1.5" />
                    Confirming…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                    Confirm
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="space-y-2">
            {effectiveSelectedTables.length > 0 ? (
                (isModelingMultiDb ? selectedTablesWithDb : selectedTables.map((t) => ({ dbId: effectiveDbId, tableName: t }))).map(({ dbId, tableName: table }) => (
                <div
                  key={isModelingMultiDb ? `${dbId}:${table}` : table}
                  className="flex items-center gap-3 px-4 py-3 bg-[#FAFBFC] rounded-lg border border-[#E5E9F0]"
                >
                  <Table2 className="w-5 h-5 text-[#0052FF]" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#111827]">
                      {isModelingMultiDb && selectedTablesWithDb.filter((e) => e.tableName === table).length > 1
                        ? `${table} (${(selectedDbIdToName[dbId] ?? dbId).replace(/^Postgresql\s*-\s*/i, '').trim() || (selectedDbIdToName[dbId] ?? dbId)})`
                        : table}
                    </div>
                    <div className="text-xs text-[#9CA3AF]">
                      {tableMeta[table]
                        ? `${tableMeta[table].columnCount} columns • ${tableMeta[table].rowCount} rows`
                        : '— columns • — rows'}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTable(table, isModelingMultiDb ? dbId : undefined)}
                    className="text-xs text-[#EF4444] hover:text-[#DC2626] font-medium"
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Table2 className="w-12 h-12 text-[#E5E9F0] mx-auto mb-3" />
                <p className="text-sm text-[#9CA3AF]">
                  Select tables from the left sidebar to continue
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Action Buttons - Back + Continue to Analysis (same for Quick and Modeling) */}
        <div className="flex items-center justify-between mt-6">
          {onBack ? (
            <Button
              onClick={onBack}
              variant="outline"
              className="h-10"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}
          <div className="ml-auto">
            <Button
              onClick={handleContinue}
              disabled={
                effectiveSelectedTables.length === 0 ||
                !hasConfirmedOnce ||
                !extractedMetadataTableName ||
                apiTablesLoading ||
                extractMetadataLoading ||
                confirmLoading
              }
              className="h-10 px-6 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-40"
            >
              Continue to Analysis
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Column Metadata - Live Preview */}
        {effectiveSelectedTables.length > 0 && (
          <Card className="mt-6 p-6 border-[#E5E9F0]">
            <div className="flex flex-col gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <Eye className="w-5 h-5 text-[#0052FF] shrink-0" />
                <h3 className="text-base font-bold text-[#111827]">Live Preview</h3>
                <div className="ml-auto flex items-center gap-2 shrink-0">
                  <Table2 className="w-4 h-4 text-[#9CA3AF]" />
                  <span className="text-xs font-mono text-[#6B7280]">{previewData.table || 'Select a table'}</span>
                </div>
              </div>
              {/* Selected tables: click to view columns, description & sample data for that table */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider shrink-0">Selected tables</span>
                <div className="flex flex-wrap items-center gap-2">
                  {effectiveSelectedTables.map((tableName) => {
                    const isActive = activePreviewTable === tableName;
                    const hasData = Boolean(previewByTable[tableName]);
                    return (
                      <button
                        key={tableName}
                        type="button"
                        onClick={() => {
                          setActivePreviewTable(tableName);
                          setEditingColumnIndex(null);
                          setSearchQuery('');
                          setSelectedCategory('All');
                        }}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                          isActive
                            ? 'bg-[#0052FF] text-white border-[#0052FF] shadow-md shadow-blue-500/20'
                            : 'bg-white text-[#6B7280] border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        <Table2 className="w-4 h-4 shrink-0" />
                        {tableName}
                        {hasData && (
                          <span className={`text-xs ${isActive ? 'text-white/90' : 'text-[#9CA3AF]'}`}>
                            ({tableMeta[tableName]?.columnCount ?? 0} cols · {tableMeta[tableName]?.rowCount ?? 0} rows)
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column Metadata */}
            <div className="mb-6">
              {!previewData.table && effectiveSelectedTables.length > 0 && (
                <p className="text-sm text-[#9CA3AF] mb-4">Click Confirm above to load column metadata and sample data for all selected tables, then choose a table to view.</p>
              )}
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
                  Column Metadata ({filteredColumns.length} of {previewData.columns.length})
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="mb-4 space-y-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                  <input
                    type="text"
                    placeholder="Search columns by name or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E5E9F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 focus:border-[#0052FF] transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Category Filter Chips */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Filter className="w-4 h-4 text-[#9CA3AF]" />
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedCategory === category
                          ? 'bg-[#0052FF] text-white shadow-md shadow-blue-500/30'
                          : 'bg-white text-[#6B7280] border border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {category}
                      <span className={`ml-1.5 ${
                        selectedCategory === category ? 'text-white/80' : 'text-[#9CA3AF]'
                      }`}>
                        ({getCategoryCount(category)})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column Metadata Table */}
              <div className="overflow-hidden rounded-xl border border-[#E5E9F0]">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-[#F9FAFB] border-b border-[#E5E9F0]">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                          Column Name
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {filteredColumns.length === 0 ? (
                        <tr>
                          <td colSpan={2} className="px-4 py-12 text-center text-sm text-[#9CA3AF]">
                            {searchQuery || selectedCategory !== 'All'
                              ? 'No columns match your search. Try different keywords or clear the filter.'
                              : 'No column metadata available.'}
                          </td>
                        </tr>
                      ) : (
                      filteredColumns.map((col, index) => {
                        const TypeIcon = getTypeIcon(col.type);
                        const isEditing = editingColumnIndex === index;
                        return (
                          <tr 
                            key={index} 
                            className="border-b border-[#E5E9F0] last:border-0 hover:bg-[#F9FAFB] transition-colors group"
                          >
                            <td className="px-4 py-3 whitespace-nowrap align-top">
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-lg bg-[#F9FAFB] border border-[#E5E9F0] flex items-center justify-center flex-shrink-0">
                                  <TypeIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                                </div>
                                <span className="font-mono font-medium text-[#374151]">
                                  {col.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 align-top">
                              <div className="flex items-start gap-2">
                                <div className="flex-1">
                                  {isEditing ? (
                                    <textarea
                                      value={editedDescriptions[index] !== undefined ? editedDescriptions[index] : col.description}
                                      onChange={(e) => setEditedDescriptions({ ...editedDescriptions, [index]: e.target.value })}
                                      rows={3}
                                      className="w-full px-3 py-2 text-xs border border-[#0052FF] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0052FF]/20 resize-none leading-relaxed text-[#374151]"
                                      autoFocus
                                    />
                                  ) : (
                                    <p className="text-xs text-[#6B7280] leading-relaxed">
                                      {editedDescriptions[index] !== undefined ? editedDescriptions[index] : col.description}
                                    </p>
                                  )}
                                  {isEditing && (
                                    <div className="mt-2 flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => handleSaveColumnDescription(col, index)}
                                        disabled={saveDescriptionLoading}
                                        className="h-7 px-3 text-xs rounded-lg bg-[#0052FF] text-white hover:bg-[#0041CC] font-medium transition-colors flex items-center gap-1.5 disabled:opacity-60"
                                      >
                                        {saveDescriptionLoading ? (
                                          <>
                                            <span className="inline-block w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                            Saving…
                                          </>
                                        ) : (
                                          <>
                                            <Check className="w-3.5 h-3.5" />
                                            Save
                                          </>
                                        )}
                                      </button>
                                      <button
                                        onClick={() => {
                                          setEditedDescriptions({ ...editedDescriptions, [index]: col.description });
                                          setEditingColumnIndex(null);
                                        }}
                                        className="h-7 px-3 text-xs rounded-lg bg-white text-[#6B7280] border border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F9FAFB] font-medium transition-colors flex items-center gap-1.5"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                        Cancel
                                      </button>
                                    </div>
                                  )}
                                </div>
                                {!isEditing && (
                                  <button
                                    onClick={() => {
                                      setEditingColumnIndex(index);
                                      if (editedDescriptions[index] === undefined) {
                                        setEditedDescriptions({ ...editedDescriptions, [index]: col.description });
                                      }
                                    }}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 rounded-lg flex items-center justify-center bg-white border border-[#E5E9F0] hover:border-[#0052FF] hover:bg-[#F0F4FF] text-[#6B7280] hover:text-[#0052FF]"
                                    title="Edit description"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Result Count */}
              {searchQuery || selectedCategory !== 'All' ? (
                <div className="mt-3 text-xs text-[#9CA3AF] text-center">
                  Showing {filteredColumns.length} of {previewData.columns.length} columns
                </div>
              ) : null}
            </div>

            {/* Sample Data */}
            <div className="pt-6 border-t border-[#E5E9F0]">
              <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-4">
                Sample Data ({previewData.rows.length} rows)
              </div>
              <div className="overflow-x-auto rounded-xl border border-[#E5E9F0]">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-[#F9FAFB] border-b border-[#E5E9F0]">
                      {previewData.columns.slice(0, 6).map((col, idx) => (
                        <th 
                          key={idx} 
                          className="px-4 py-3 text-left font-semibold text-[#6B7280] font-mono text-xs whitespace-nowrap"
                        >
                          {col.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {previewData.rows.map((row, rowIdx) => (
                      <tr 
                        key={rowIdx} 
                        className="border-b border-[#E5E9F0] last:border-0 hover:bg-[#F9FAFB] transition-colors"
                      >
                        {row.map((value, colIdx) => (
                          <td 
                            key={colIdx} 
                            className="px-4 py-3 text-[#374151] font-mono text-xs whitespace-nowrap"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 text-xs text-[#9CA3AF] text-center">
                Showing {previewData.rows.length} rows
              </div>
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
}