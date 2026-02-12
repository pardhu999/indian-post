import { 
  Database, 
  Circle,
  ChevronRight,
  Table2,
  Activity
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function DataSourcePanel() {
  const dataSources = [
    {
      name: 'PostgreSQL',
      type: 'Main Database',
      status: 'connected',
      latency: '12ms',
      tables: 47,
      color: '#0052FF'
    },
    {
      name: 'MongoDB',
      type: 'Analytics',
      status: 'connected',
      latency: '8ms',
      tables: 23,
      color: '#10B981'
    },
    {
      name: 'Snowflake',
      type: 'Data Warehouse',
      status: 'connected',
      latency: '45ms',
      tables: 156,
      color: '#8B5CF6'
    },
  ];

  const recentTables = [
    { name: 'revenue_transactions', source: 'PostgreSQL', rows: '456K' },
    { name: 'customer_profiles', source: 'PostgreSQL', rows: '125K' },
    { name: 'delivery_tracking', source: 'MongoDB', rows: '892K' },
    { name: 'analytics_events', source: 'Snowflake', rows: '2.4M' },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-sm font-semibold text-[#111827] mb-1">Data Sources</h3>
        <p className="text-xs text-[#9CA3AF]">Connected databases and warehouses</p>
      </div>

      {/* Data Sources */}
      <div className="space-y-2">
        {dataSources.map((source) => (
          <Card 
            key={source.name}
            className="p-3 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${source.color}15` }}
                >
                  <Database className="w-4 h-4" style={{ color: source.color }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#111827]">{source.name}</div>
                  <div className="text-xs text-[#9CA3AF]">{source.type}</div>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            </div>

            <div className="flex items-center justify-between text-xs">
              <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                {source.latency}
              </Badge>
              <span className="text-[#9CA3AF]">{source.tables} tables</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-[#E5E9F0]" />

      {/* Recent Tables */}
      <div>
        <h3 className="text-sm font-semibold text-[#111827] mb-3">Recent Tables</h3>
        <div className="space-y-1">
          {recentTables.map((table) => (
            <button
              key={table.name}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F3F5F9] transition-colors group"
            >
              <Table2 className="w-4 h-4 text-[#9CA3AF]" />
              <div className="flex-1 text-left">
                <div className="text-xs font-medium text-[#374151]">{table.name}</div>
                <div className="text-[10px] text-[#9CA3AF]">{table.source} • {table.rows} rows</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#E5E9F0]" />

      {/* System Status */}
      <Card className="p-3 bg-gradient-to-br from-[#F0F4FF] to-[#F9FAFB] border-[#D0DFFF]">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-[#10B981]" />
          <span className="text-xs font-semibold text-[#111827]">System Health</span>
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B7280]">Query Performance</span>
            <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]">Excellent</Badge>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#6B7280]">Data Freshness</span>
            <span className="text-[#374151] font-medium">2 mins ago</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
