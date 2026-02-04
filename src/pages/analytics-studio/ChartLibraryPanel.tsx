import { 
  BarChart3, 
  LineChart,
  PieChart,
  TrendingUp,
  Table2,
  MapPin,
  Activity,
  Gauge
} from 'lucide-react';

export function ChartLibraryPanel() {
  const chartTypes = [
    { id: 'bar', name: 'Bar Chart', icon: BarChart3, color: '#0052FF' },
    { id: 'line', name: 'Line Chart', icon: LineChart, color: '#10B981' },
    { id: 'pie', name: 'Pie Chart', icon: PieChart, color: '#F59E0B' },
    { id: 'area', name: 'Area Chart', icon: TrendingUp, color: '#8B5CF6' },
    { id: 'table', name: 'Data Table', icon: Table2, color: '#6B7280' },
    { id: 'map', name: 'Map', icon: MapPin, color: '#EF4444' },
    { id: 'scatter', name: 'Scatter Plot', icon: Activity, color: '#06B6D4' },
    { id: 'gauge', name: 'Gauge', icon: Gauge, color: '#F97316' },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-sm font-semibold text-[#111827] mb-1">Chart Library</h3>
        <p className="text-xs text-[#9CA3AF]">Drag and drop to canvas</p>
      </div>

      {/* Chart Types Grid */}
      <div className="grid grid-cols-2 gap-2">
        {chartTypes.map((chart) => {
          const Icon = chart.icon;
          return (
            <button
              key={chart.id}
              className="p-4 rounded-xl bg-white border border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-sm transition-all cursor-move group"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${chart.color}15` }}
              >
                <Icon className="w-5 h-5" style={{ color: chart.color }} />
              </div>
              <div className="text-xs font-medium text-[#374151] text-center">
                {chart.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-px bg-[#E5E9F0]" />

      {/* Templates */}
      <div>
        <h3 className="text-sm font-semibold text-[#111827] mb-3">Templates</h3>
        <div className="space-y-2">
          <button className="w-full p-3 rounded-lg bg-gradient-to-br from-[#F0F4FF] to-[#F9FAFB] border border-[#D0DFFF] hover:shadow-sm transition-all text-left">
            <div className="text-xs font-semibold text-[#111827] mb-1">Executive Dashboard</div>
            <div className="text-[10px] text-[#9CA3AF]">KPIs + Revenue + Regional breakdown</div>
          </button>
          <button className="w-full p-3 rounded-lg bg-white border border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-sm transition-all text-left">
            <div className="text-xs font-semibold text-[#111827] mb-1">Sales Analysis</div>
            <div className="text-[10px] text-[#9CA3AF]">Trends + Conversion + Top products</div>
          </button>
          <button className="w-full p-3 rounded-lg bg-white border border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-sm transition-all text-left">
            <div className="text-xs font-semibold text-[#111827] mb-1">Operations Monitor</div>
            <div className="text-[10px] text-[#9CA3AF]">Performance + Alerts + Real-time</div>
          </button>
        </div>
      </div>
    </div>
  );
}
