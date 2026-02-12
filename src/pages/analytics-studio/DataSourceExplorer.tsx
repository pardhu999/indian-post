import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database,
  Table2,
  ChevronRight,
  ChevronDown,
  Search,
  Filter,
  Type,
  Trash2,
  GitBranch,
  Hash,
  Calendar,
  Eye,
  Plus,
  Settings,
  Play,
  Layers
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface DataSourceExplorerProps {
  onTableSelect: (table: string) => void;
}

export function DataSourceExplorer({ onTableSelect }: DataSourceExplorerProps) {
  const [expandedSchemas, setExpandedSchemas] = useState<string[]>(['public']);
  const [selectedTable, setSelectedTable] = useState<string | null>('revenue_transactions');
  const [searchQuery, setSearchQuery] = useState('');

  const databases = [
    {
      name: 'PostgreSQL',
      icon: Database,
      color: '#0052FF',
      schemas: [
        {
          name: 'public',
          tables: [
            { 
              name: 'revenue_transactions', 
              rows: '456K',
              columns: [
                { name: 'transaction_id', type: 'integer', nullable: false },
                { name: 'customer_id', type: 'integer', nullable: false },
                { name: 'amount', type: 'decimal', nullable: false },
                { name: 'transaction_date', type: 'timestamp', nullable: false },
                { name: 'status', type: 'varchar', nullable: true },
                { name: 'payment_method', type: 'varchar', nullable: true },
                { name: 'city', type: 'varchar', nullable: true },
                { name: 'region', type: 'varchar', nullable: true },
              ]
            },
            { name: 'customer_profiles', rows: '125K', columns: [] },
            { name: 'product_catalog', rows: '2.4K', columns: [] },
            { name: 'orders', rows: '892K', columns: [] },
          ]
        },
        {
          name: 'analytics',
          tables: [
            { name: 'daily_metrics', rows: '1.2K', columns: [] },
            { name: 'user_sessions', rows: '3.4M', columns: [] },
          ]
        }
      ]
    }
  ];

  const toggleSchema = (schema: string) => {
    setExpandedSchemas(prev =>
      prev.includes(schema) ? prev.filter(s => s !== schema) : [...prev, schema]
    );
  };

  const handleTableSelect = (table: string) => {
    setSelectedTable(table);
    onTableSelect(table);
  };

  const getTypeIcon = (type: string) => {
    if (type.includes('int')) return Hash;
    if (type.includes('timestamp') || type.includes('date')) return Calendar;
    return Type;
  };

  const selectedTableData = databases[0].schemas
    .flatMap(s => s.tables)
    .find(t => t.name === selectedTable);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-[#E5E9F0]">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
            <Database className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#111827]">Data Sources</h3>
            <p className="text-xs text-[#9CA3AF]">PostgreSQL</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tables..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg focus:outline-none focus:border-[#0052FF] transition-colors"
          />
        </div>
      </div>

      {/* Schema Tree */}
      <div className="flex-1 overflow-y-auto p-4">
        {databases[0].schemas.map((schema) => (
          <div key={schema.name} className="mb-2">
            {/* Schema Header */}
            <button
              onClick={() => toggleSchema(schema.name)}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F3F5F9] transition-colors"
            >
              {expandedSchemas.includes(schema.name) ? (
                <ChevronDown className="w-4 h-4 text-[#6B7280]" />
              ) : (
                <ChevronRight className="w-4 h-4 text-[#6B7280]" />
              )}
              <Layers className="w-3.5 h-3.5 text-[#9CA3AF]" />
              <span className="text-xs font-semibold text-[#374151]">{schema.name}</span>
              <span className="text-xs text-[#9CA3AF] ml-auto">{schema.tables.length}</span>
            </button>

            {/* Tables */}
            {expandedSchemas.includes(schema.name) && (
              <div className="ml-6 mt-1 space-y-0.5">
                {schema.tables.map((table) => {
                  const isSelected = selectedTable === table.name;
                  return (
                    <button
                      key={table.name}
                      onClick={() => handleTableSelect(table.name)}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all group ${
                        isSelected
                          ? 'bg-[#F0F4FF] border border-[#D0DFFF]'
                          : 'hover:bg-[#F3F5F9]'
                      }`}
                    >
                      <Table2 className={`w-3.5 h-3.5 ${
                        isSelected ? 'text-[#0052FF]' : 'text-[#9CA3AF]'
                      }`} />
                      <span className={`text-xs flex-1 text-left truncate ${
                        isSelected ? 'text-[#0052FF] font-semibold' : 'text-[#6B7280]'
                      }`}>
                        {table.name}
                      </span>
                      <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                        {table.rows}
                      </Badge>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Column Schema Preview */}
      {selectedTableData && selectedTableData.columns.length > 0 && (
        <div className="border-t border-[#E5E9F0] p-4 bg-[#FAFBFC]">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <h4 className="text-xs font-semibold text-[#374151]">Schema Preview</h4>
          </div>
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {selectedTableData.columns.map((col, index) => {
              const TypeIcon = getTypeIcon(col.type);
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 px-2 py-1.5 bg-white rounded border border-[#E5E9F0]"
                >
                  <TypeIcon className="w-3 h-3 text-[#6B7280]" />
                  <span className="text-xs font-mono text-[#374151] flex-1 truncate">
                    {col.name}
                  </span>
                  <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                    {col.type}
                  </Badge>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
