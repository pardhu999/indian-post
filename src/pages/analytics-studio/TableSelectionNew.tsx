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
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';

interface TableSelectionProps {
  onComplete: (selectedTables?: string[], metadataTableName?: string, dbId?: string) => void;
  transformedTables?: string[];
  onBack?: () => void;
  mode?: 'quick' | 'modeling';
  selectedDbId?: string;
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
  sessionId,
}: TableSelectionProps) {
  const [expandedSchemas, setExpandedSchemas] = useState<string[]>(['public', 'analytics']);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingColumnIndex, setEditingColumnIndex] = useState<number | null>(null);
  const [editedDescriptions, setEditedDescriptions] = useState<{ [key: number]: string }>({});

  const [apiTables, setApiTables] = useState<string[]>([]);
  const [apiTablesLoading, setApiTablesLoading] = useState(false);
  const [previewTableName, setPreviewTableName] = useState<string>('');
  const [previewColumns, setPreviewColumns] = useState<PreviewColumn[]>(DEFAULT_PREVIEW_COLUMNS);
  const [previewRows, setPreviewRows] = useState<string[][]>(DEFAULT_PREVIEW_ROWS);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [extractedMetadataTableName, setExtractedMetadataTableName] = useState<string | null>(null);

  const databases = mode === 'quick' && selectedDbId
    ? [{ name: 'public', schemas: [{ name: 'public', tables: apiTables.map((name) => ({ name, rows: '—', columns: 0 })) }] }]
    : [];

  useEffect(() => {
    if (mode !== 'quick' || !selectedDbId) return;
    setApiTablesLoading(true);
    quickInsightsApi.getTables(selectedDbId, sessionId ?? undefined)
      .then((res) => setApiTables(res.tables || []))
      .catch(() => setApiTables([]))
      .finally(() => setApiTablesLoading(false));
  }, [mode, selectedDbId, sessionId]);

  useEffect(() => {
    if (mode !== 'quick' || !selectedDbId) return;
    setExtractedMetadataTableName(null);
    quickInsightsApi
      .extractMetadataByDbId(selectedDbId, sessionId ?? undefined)
      .then((res) => setExtractedMetadataTableName(res.metadata_table_name ?? null))
      .catch(() => setExtractedMetadataTableName(null));
  }, [mode, selectedDbId, sessionId]);

  useEffect(() => {
    if (mode !== 'quick' || !selectedDbId || selectedTables.length === 0) {
      setPreviewTableName('');
      setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
      setPreviewRows(DEFAULT_PREVIEW_ROWS);
      return;
    }
    const tableForPreview = selectedTables[0];
    setPreviewTableName(tableForPreview);
    setPreviewLoading(true);
    Promise.all([
      quickInsightsApi.getMetadataColumns(selectedDbId, tableForPreview, sessionId ?? undefined),
      quickInsightsApi.getSampleData({ db_id: selectedDbId, table_names: tableForPreview, limit: 4 }, sessionId ?? undefined),
    ])
      .then(([colsRes, sampleRes]) => {
        const first = Array.isArray(colsRes) ? colsRes[0] : colsRes;
        const colList = first?.columns ?? [];
        setPreviewColumns(
          colList.map((c: { column_name: string; description?: string }) => ({
            name: c.column_name,
            type: 'text',
            sample: '',
            description: c.description || '',
            category: 'Metadata',
          }))
        );
        const sample = Array.isArray(sampleRes) ? sampleRes[0] : null;
        const rows: string[][] = (sample?.rows || []).map((r: Record<string, unknown>) =>
          Object.values(r).map((v) => (v != null ? String(v) : ''))
        );
        setPreviewRows(rows);
      })
      .catch(() => {
        setPreviewColumns(DEFAULT_PREVIEW_COLUMNS);
        setPreviewRows(DEFAULT_PREVIEW_ROWS);
      })
      .finally(() => setPreviewLoading(false));
  }, [mode, selectedDbId, sessionId, selectedTables.length > 0 ? selectedTables[0] : '']);

  const previewData = mode === 'quick' && selectedDbId
    ? { table: previewTableName, columns: previewColumns, rows: previewRows }
    : { table: '', columns: DEFAULT_PREVIEW_COLUMNS, rows: DEFAULT_PREVIEW_ROWS };

  const toggleSchema = (schema: string) => {
    setExpandedSchemas(prev =>
      prev.includes(schema) ? prev.filter(s => s !== schema) : [...prev, schema]
    );
  };

  const toggleTable = (table: string) => {
    // For Quick Insights mode - allow multi-select
    if (mode === 'quick') {
      setSelectedTables(prev => {
        if (prev.includes(table)) {
          return prev.filter(t => t !== table);
        } else {
          return [...prev, table];
        }
      });
    } else if (mode === 'modeling') {
      setSelectedTables(prev => {
        if (prev.includes(table)) {
          return prev.filter(t => t !== table);
        } else {
          return [...prev, table];
        }
      });
    }
  };

  const handleContinue = () => {
    if (mode === 'quick' && selectedDbId) {
      onComplete(selectedTables, extractedMetadataTableName ?? undefined, selectedDbId);
    } else {
      onComplete(selectedTables);
    }
  };

  const getTypeIcon = (type: string) => {
    if (type.includes('int')) return Hash;
    if (type.includes('timestamp') || type.includes('date')) return Calendar;
    if (type.includes('bool')) return ToggleLeft;
    return Type;
  };

  // Get unique categories
  const categories = ['All', ...Array.from(new Set(previewData.columns.map(col => col.category)))];

  // Filter columns based on search and category
  const filteredColumns = previewData.columns.filter(col => {
    const matchesSearch = col.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          col.description.toLowerCase().includes(searchQuery.toLowerCase());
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
              <p className="text-xs text-[#9CA3AF]">prod-db-01</p>
            </div>
          </div>
          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-xs">
            <Check className="w-3 h-3 mr-1" />
            Connected
          </Badge>
        </div>

        {/* Schema Tree */}
        <div className="flex-1 overflow-y-auto p-4">
          {mode === 'quick' && apiTablesLoading && (
            <div className="px-2 py-2 text-xs text-[#6B7280]">Loading tables...</div>
          )}
          {databases[0]?.schemas?.map((schema) => (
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
                <span className="text-sm font-semibold text-[#374151]">{schema.name}</span>
                <span className="text-xs text-[#9CA3AF] ml-auto">{schema.tables.length}</span>
              </button>

              {/* Tables */}
              {expandedSchemas.includes(schema.name) && (
                <div className="ml-6 mt-1 space-y-0.5">
                  {schema.tables.map((table) => {
                    const isSelected = selectedTables.includes(table.name);
                    const isTransformed = transformedTables.includes(table.name);
                    return (
                      <button
                        key={table.name}
                        onClick={() => toggleTable(table.name)}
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
          ))}
        </div>

        {/* Footer Stats */}
        <div className="p-4 border-t border-[#E5E9F0] bg-[#FAFBFC]">
          <div className="text-xs text-[#9CA3AF] mb-2">Selection Summary</div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Tables selected</span>
            <span className="font-bold text-[#0052FF]">{selectedTables.length}</span>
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
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#111827]">{mode === 'quick' ? 'Selected Tables' : 'Selected Tables'}</h3>
            <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
              {selectedTables.length} selected
            </Badge>
          </div>

          <div className="space-y-2">
            {selectedTables.length > 0 ? (
              selectedTables.map(table => (
                <div
                  key={table}
                  className="flex items-center gap-3 px-4 py-3 bg-[#FAFBFC] rounded-lg border border-[#E5E9F0]"
                >
                  <Table2 className="w-5 h-5 text-[#0052FF]" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#111827]">{table}</div>
                    <div className="text-xs text-[#9CA3AF]">
                      {databases[0]?.schemas
                        ?.flatMap(s => s.tables)
                        ?.find(t => t.name === table)?.columns} columns •
                      {databases[0]?.schemas
                        ?.flatMap(s => s.tables)
                        ?.find(t => t.name === table)?.rows} rows
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTable(table)}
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

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6">
          {onBack && (
            <Button
              onClick={onBack}
              variant="outline"
              className="h-10"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          <div className="ml-auto flex items-center gap-3">
            <Button
              onClick={handleContinue}
              disabled={
                selectedTables.length === 0 ||
                (mode === 'quick' && !extractedMetadataTableName)
              }
              className="h-10 px-6 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-40"
            >
              Continue to Analysis
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Column Metadata - Live Preview */}
        {selectedTables.length > 0 && (
          <Card className="mt-6 p-6 border-[#E5E9F0]">
            <div className="flex items-center gap-2.5 mb-5">
              <Eye className="w-5 h-5 text-[#0052FF]" />
              <h3 className="text-base font-bold text-[#111827]">Live Preview</h3>
              <div className="ml-auto flex items-center gap-2">
                <Table2 className="w-4 h-4 text-[#9CA3AF]" />
                <span className="text-xs font-mono text-[#6B7280]">{previewData.table}</span>
              </div>
            </div>

            {/* Column Metadata */}
            <div className="mb-6">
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
                      {filteredColumns.map((col, index) => {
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
                                        onClick={() => {
                                          setEditingColumnIndex(null);
                                        }}
                                        className="h-7 px-3 text-xs rounded-lg bg-[#0052FF] text-white hover:bg-[#0041CC] font-medium transition-colors flex items-center gap-1.5"
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                        Save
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
                      })}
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
            <div>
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