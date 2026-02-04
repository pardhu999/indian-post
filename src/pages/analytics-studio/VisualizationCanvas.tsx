import { 
  TrendingUp, 
  TrendingDown,
  MoreVertical,
  Maximize2,
  Download,
  Settings,
  ArrowUpRight
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { StudioView } from '../../pages/analytics-studio/AnalyticsStudio';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface VisualizationCanvasProps {
  activeView: StudioView;
}

export function VisualizationCanvas({ activeView }: VisualizationCanvasProps) {
  // Sample KPI data
  const kpis = [
    {
      label: 'Total Revenue',
      value: '₹24.8M',
      change: '+12.5%',
      trend: 'up',
      color: '#0052FF'
    },
    {
      label: 'Active Customers',
      value: '45.2K',
      change: '+8.3%',
      trend: 'up',
      color: '#10B981'
    },
    {
      label: 'Avg Order Value',
      value: '₹548',
      change: '-2.1%',
      trend: 'down',
      color: '#F59E0B'
    },
    {
      label: 'Conversion Rate',
      value: '3.42%',
      change: '+0.8%',
      trend: 'up',
      color: '#8B5CF6'
    },
  ];

  // Sample chart data
  const revenueData = [
    { month: 'Jan', revenue: 2400, target: 2200 },
    { month: 'Feb', revenue: 1398, target: 2100 },
    { month: 'Mar', revenue: 9800, target: 2500 },
    { month: 'Apr', revenue: 3908, target: 2400 },
    { month: 'May', revenue: 4800, target: 2800 },
    { month: 'Jun', revenue: 3800, target: 2600 },
  ];

  const categoryData = [
    { name: 'Speed Post', value: 4000, color: '#0052FF' },
    { name: 'Parcel', value: 3000, color: '#10B981' },
    { name: 'Registered', value: 2000, color: '#F59E0B' },
    { name: 'Money Order', value: 2780, color: '#8B5CF6' },
    { name: 'Others', value: 1890, color: '#6B7280' },
  ];

  const performanceData = [
    { region: 'North', value: 85, target: 80 },
    { region: 'South', value: 92, target: 85 },
    { region: 'East', value: 78, target: 75 },
    { region: 'West', value: 88, target: 82 },
    { region: 'Central', value: 82, target: 80 },
  ];

  const trendData = [
    { day: 'Mon', value: 4000 },
    { day: 'Tue', value: 3000 },
    { day: 'Wed', value: 5000 },
    { day: 'Thu', value: 2780 },
    { day: 'Fri', value: 1890 },
    { day: 'Sat', value: 2390 },
    { day: 'Sun', value: 3490 },
  ];

  return (
    <div className="p-6 bg-[#FAFBFC]">
      {/* 12-Column Grid System */}
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* KPI Cards Row */}
        <div className="grid grid-cols-12 gap-4">
          {kpis.map((kpi, index) => (
            <Card 
              key={index}
              className="col-span-12 sm:col-span-6 lg:col-span-3 p-5 bg-white border-[#E5E9F0] hover:shadow-lg hover:shadow-black/5 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wider mb-1">
                    {kpi.label}
                  </div>
                  <div className="text-2xl font-bold text-[#111827]">
                    {kpi.value}
                  </div>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
                  kpi.trend === 'up' 
                    ? 'bg-[#D1FAE5] text-[#065F46]' 
                    : 'bg-[#FEE2E2] text-[#991B1B]'
                }`}>
                  {kpi.trend === 'up' ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span className="text-xs font-semibold">{kpi.change}</span>
                </div>
              </div>
              
              {/* Mini Progress Bar */}
              <div className="h-1 bg-[#F3F5F9] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all"
                  style={{ 
                    width: '65%',
                    backgroundColor: kpi.color 
                  }}
                />
              </div>

              {/* Hover Action */}
              <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-xs font-medium text-[#0052FF] flex items-center gap-1">
                  View details
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-12 gap-4">
          {/* Revenue Performance - 8 columns */}
          <Card className="col-span-12 lg:col-span-8 p-6 bg-white border-[#E5E9F0]">
            {/* Chart Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-[#111827] mb-1">
                  Revenue Performance
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Monthly revenue vs target • Last 6 months
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                  <Maximize2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Chart */}
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    axisLine={{ stroke: '#E5E9F0' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E9F0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    cursor={{ fill: '#F3F5F9' }}
                  />
                  <Legend 
                    iconType="circle"
                    wrapperStyle={{ paddingTop: '20px' }}
                  />
                  <Bar dataKey="revenue" fill="#0052FF" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" fill="#E5E9F0" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Category Distribution - 4 columns */}
          <Card className="col-span-12 lg:col-span-4 p-6 bg-white border-[#E5E9F0]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-[#111827] mb-1">
                  Service Categories
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Distribution by type
                </p>
              </div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>

            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="space-y-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-xs text-[#6B7280]">{cat.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#111827]">
                    {((cat.value / categoryData.reduce((a, b) => a + b.value, 0)) * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-12 gap-4">
          {/* Regional Performance - 6 columns */}
          <Card className="col-span-12 lg:col-span-6 p-6 bg-white border-[#E5E9F0]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-[#111827] mb-1">
                  Regional Performance
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Performance vs target by region
                </p>
              </div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {performanceData.map((region) => (
                <div key={region.region}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#6B7280]">{region.region}</span>
                    <div className="flex items-center gap-2">
                      <Badge className={`text-xs ${
                        region.value >= region.target
                          ? 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]'
                          : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
                      }`}>
                        {region.value}%
                      </Badge>
                      <span className="text-xs text-[#9CA3AF]">/ {region.target}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-[#F3F5F9] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#0052FF] to-[#0041CC] rounded-full transition-all"
                      style={{ width: `${region.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Weekly Trend - 6 columns */}
          <Card className="col-span-12 lg:col-span-6 p-6 bg-white border-[#E5E9F0]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-[#111827] mb-1">
                  Weekly Trend
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  Daily performance • Last 7 days
                </p>
              </div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:bg-[#F3F5F9]">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0052FF" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0052FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    axisLine={{ stroke: '#E5E9F0' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E9F0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#0052FF" 
                    strokeWidth={2}
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
