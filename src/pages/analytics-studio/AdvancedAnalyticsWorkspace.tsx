import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database,
  ChevronDown,
  History,
  Plus,
  TrendingUp,
  Calendar,
  Filter,
  Calculator,
  BarChart3,
  LineChart,
  PieChart,
  Sparkles,
  Send,
  Settings,
  Download,
  Share2,
  Grid3x3,
  Maximize2,
  Eye,
  GitCompare,
  Layers
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  BarChart,
  Bar,
  LineChart as RechartsLine,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart
} from 'recharts';

export function AdvancedAnalyticsWorkspace() {
  const [selectedDataset, setSelectedDataset] = useState('revenue_analysis_v3');
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [selectedChart, setSelectedChart] = useState<string | null>('chart-1');
  const [nlpQuery, setNlpQuery] = useState('');

  const datasets = [
    {
      id: 'revenue_analysis_v3',
      name: 'Revenue Analysis',
      version: 'v3',
      lastModified: '2 hours ago',
      rows: 456000,
      columns: 12,
      status: 'active'
    },
    {
      id: 'customer_segmentation_v2',
      name: 'Customer Segmentation',
      version: 'v2',
      lastModified: '1 day ago',
      rows: 125000,
      columns: 8,
      status: 'active'
    }
  ];

  const versionHistory = [
    { version: 'v3', date: '2 hours ago', changes: 'Added derived fields', author: 'You' },
    { version: 'v2', date: '1 day ago', changes: 'Renamed columns', author: 'You' },
    { version: 'v1', date: '3 days ago', changes: 'Initial model', author: 'You' }
  ];

  const chartData = [
    { month: 'Jan', revenue: 2400, target: 2200, growth: 9 },
    { month: 'Feb', revenue: 2100, target: 2300, growth: -4 },
    { month: 'Mar', revenue: 2800, target: 2400, growth: 33 },
    { month: 'Apr', revenue: 3100, target: 2600, growth: 11 },
    { month: 'May', revenue: 3400, target: 2800, growth: 10 },
    { month: 'Jun', revenue: 3600, target: 3000, growth: 6 },
  ];

  const trendData = [
    { period: 'Q1 2025', value: 2433 },
    { period: 'Q2 2025', value: 3367 },
    { period: 'Q3 2025', value: 3850 },
    { period: 'Q4 2025', value: 4200 },
    { period: 'Q1 2026', value: 4650 },
  ];

  return (
    <div className="h-screen flex flex-col bg-[#FAFBFC]">
      {/* Top Control Bar */}
      <div className="h-16 bg-white border-b border-[#E5E9F0] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Dataset Selector */}
          <div className="relative">
            <button
              onClick={() => setShowVersionHistory(!showVersionHistory)}
              className="flex items-center gap-3 px-4 py-2 bg-[#F9FAFB] hover:bg-[#F3F5F9] border border-[#E5E9F0] rounded-lg transition-colors"
            >
              <Database className="w-4 h-4 text-[#0052FF]" />
              <div className="text-left">
                <div className="text-sm font-semibold text-[#111827]">
                  {datasets.find(d => d.id === selectedDataset)?.name}
                </div>
                <div className="text-xs text-[#9CA3AF]">
                  {datasets.find(d => d.id === selectedDataset)?.version} • {datasets.find(d => d.id === selectedDataset)?.rows.toLocaleString()} rows
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#6B7280]" />
            </button>

            {/* Version History Dropdown */}
            <AnimatePresence>
              {showVersionHistory && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg border border-[#E5E9F0] shadow-lg z-50"
                >
                  <div className="p-3 border-b border-[#E5E9F0]">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
                      <History className="w-3.5 h-3.5" />
                      Version History
                    </div>
                  </div>
                  <div className="p-2">
                    {versionHistory.map((ver) => (
                      <button
                        key={ver.version}
                        className="w-full flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                          <Badge className="bg-[#0052FF] text-white text-xs">{ver.version}</Badge>
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-xs font-semibold text-[#374151]">{ver.changes}</div>
                          <div className="text-xs text-[#9CA3AF] mt-0.5">
                            {ver.author} • {ver.date}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 pl-4 border-l border-[#E5E9F0]">
            <Button variant="outline" size="sm" className="h-9">
              <Calculator className="w-3.5 h-3.5 mr-2" />
              Custom Metric
            </Button>
            <Button variant="outline" size="sm" className="h-9">
              <GitCompare className="w-3.5 h-3.5 mr-2" />
              Compare
            </Button>
            <Button variant="outline" size="sm" className="h-9">
              <TrendingUp className="w-3.5 h-3.5 mr-2" />
              Trend Analysis
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9">
            <Download className="w-3.5 h-3.5 mr-2" />
            Export
          </Button>
          <Button
            size="sm"
            className="h-9 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30"
          >
            <Share2 className="w-3.5 h-3.5 mr-2" />
            Create Dashboard
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Chart Library & Controls */}
        <motion.div
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
        >
          {/* Chart Type Selector */}
          <div className="p-4 border-b border-[#E5E9F0]">
            <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
              Chart Types
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: BarChart3, label: 'Bar', color: '#0052FF' },
                { icon: LineChart, label: 'Line', color: '#10B981' },
                { icon: PieChart, label: 'Pie', color: '#F59E0B' },
                { icon: AreaChart, label: 'Area', color: '#8B5CF6' },
                { icon: Grid3x3, label: 'Table', color: '#6B7280' },
                { icon: TrendingUp, label: 'Trend', color: '#EF4444' },
              ].map((chart) => (
                <button
                  key={chart.label}
                  className="p-3 rounded-lg border border-[#E5E9F0] hover:border-[#D0DFFF] hover:bg-[#F0F4FF] transition-all group"
                >
                  <chart.icon className="w-5 h-5 mx-auto mb-1.5 text-[#9CA3AF] group-hover:text-[#0052FF]" />
                  <div className="text-xs text-[#6B7280] group-hover:text-[#0052FF] font-medium">
                    {chart.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Controls */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
              Chart Controls
            </div>

            <div className="space-y-4">
              {/* Metrics */}
              <Card className="p-3 border-[#E5E9F0]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#374151]">Metrics</span>
                  <button className="text-[#0052FF] hover:text-[#0041CC]">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-[#F0F4FF] rounded border border-[#D0DFFF]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0052FF]" />
                    <span className="text-xs font-medium text-[#374151]">Revenue</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-[#F9FAFB] rounded border border-[#E5E9F0]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#9CA3AF]" />
                    <span className="text-xs font-medium text-[#6B7280]">Target</span>
                  </div>
                </div>
              </Card>

              {/* Dimensions */}
              <Card className="p-3 border-[#E5E9F0]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#374151]">Dimensions</span>
                  <button className="text-[#0052FF] hover:text-[#0041CC]">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-[#F0F4FF] rounded border border-[#D0DFFF]">
                    <Calendar className="w-3.5 h-3.5 text-[#0052FF]" />
                    <span className="text-xs font-medium text-[#374151]">Month</span>
                  </div>
                </div>
              </Card>

              {/* Filters */}
              <Card className="p-3 border-[#E5E9F0]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#374151]">Filters</span>
                  <button className="text-[#0052FF] hover:text-[#0041CC]">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-xs text-[#9CA3AF] italic">No filters applied</div>
              </Card>

              {/* Time Comparison */}
              <Card className="p-3 border-[#E5E9F0]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#374151]">Compare To</span>
                  <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-[10px]">
                    Optional
                  </Badge>
                </div>
                <select className="w-full px-3 py-2 text-xs bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg focus:outline-none focus:border-[#0052FF]">
                  <option>No comparison</option>
                  <option>Previous period</option>
                  <option>Previous year</option>
                  <option>Custom period</option>
                </select>
              </Card>
            </div>
          </div>

          {/* Custom Metric Builder */}
          <div className="p-4 border-t border-[#E5E9F0] bg-gradient-to-br from-[#F0F4FF] to-[#FAF5FF]">
            <button className="w-full p-3 rounded-lg bg-white border-2 border-dashed border-[#D0DFFF] hover:border-[#0052FF] transition-all group">
              <Calculator className="w-5 h-5 mx-auto mb-2 text-[#9CA3AF] group-hover:text-[#0052FF]" />
              <div className="text-xs font-semibold text-[#374151] group-hover:text-[#0052FF]">
                Build Custom Metric
              </div>
              <div className="text-xs text-[#9CA3AF] mt-1">
                Create calculated fields
              </div>
            </button>
          </div>
        </motion.div>

        {/* Main Canvas */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* NLP Query Bar */}
          <div className="p-4 border-b border-[#E5E9F0] bg-white">
            <div className="max-w-4xl mx-auto flex items-center gap-3 px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg hover:border-[#D0DFFF] focus-within:border-[#0052FF] transition-colors">
              <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
              <input
                type="text"
                value={nlpQuery}
                onChange={(e) => setNlpQuery(e.target.value)}
                placeholder="Ask questions about your curated dataset... (e.g., Show revenue growth trend)"
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
              />
              <Button
                size="sm"
                disabled={!nlpQuery.trim()}
                className="h-8 px-4 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white font-semibold shadow-lg shadow-purple-500/30"
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                Ask
              </Button>
            </div>
          </div>

          {/* Chart Canvas */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Primary Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card
                  className={`overflow-hidden transition-all ${
                    selectedChart === 'chart-1'
                      ? 'ring-2 ring-[#0052FF] shadow-lg'
                      : 'shadow hover:shadow-md'
                  }`}
                  onClick={() => setSelectedChart('chart-1')}
                >
                  <div className="p-5 border-b border-[#E5E9F0] bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
                          <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-[#111827]">
                            Revenue vs Target by Month
                          </h3>
                          <p className="text-xs text-[#9CA3AF]">
                            Jan - Jun 2026 • 6 data points
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Settings className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Maximize2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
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
                          />
                          <Legend iconType="circle" />
                          <Bar dataKey="revenue" fill="#0052FF" radius={[6, 6, 0, 0]} name="Revenue" />
                          <Bar dataKey="target" fill="#D1D5DB" radius={[6, 6, 0, 0]} name="Target" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Trend Analysis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card
                  className={`overflow-hidden transition-all ${
                    selectedChart === 'chart-2'
                      ? 'ring-2 ring-[#0052FF] shadow-lg'
                      : 'shadow hover:shadow-md'
                  }`}
                  onClick={() => setSelectedChart('chart-2')}
                >
                  <div className="p-5 border-b border-[#E5E9F0] bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-[#111827]">
                            Quarterly Growth Trend
                          </h3>
                          <p className="text-xs text-[#9CA3AF]">
                            5 quarters • +91% growth
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Upward Trend
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                          <XAxis
                            dataKey="period"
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
                            stroke="#10B981"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* KPI Grid */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Total Revenue', value: '₹18.8M', change: '+12.5%', trend: 'up' },
                  { label: 'Avg Monthly', value: '₹3.1M', change: '+8.2%', trend: 'up' },
                  { label: 'Target Achievement', value: '115%', change: '+5%', trend: 'up' },
                  { label: 'Growth Rate', value: '91%', change: '+23%', trend: 'up' },
                ].map((kpi, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                  >
                    <Card className="p-4 border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-md transition-all">
                      <div className="text-xs text-[#9CA3AF] font-medium uppercase tracking-wider mb-2">
                        {kpi.label}
                      </div>
                      <div className="text-2xl font-bold text-[#111827] mb-2">
                        {kpi.value}
                      </div>
                      <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-xs">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {kpi.change}
                      </Badge>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
