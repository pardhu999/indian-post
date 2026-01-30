import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Plus,
  Settings,
  Download,
  Share2,
  Star,
  Calendar,
  Filter,
  RefreshCw,
  MoreVertical,
  Maximize2,
  Trash2,
  Edit3,
  Grid3x3,
  ChevronDown,
  TrendingUp,
  Users,
  DollarSign,
  Package,
  CheckCircle2,
  Clock,
  Sparkles,
  Pin,
  Eye,
  Copy,
  ExternalLink,
  X,
  ArrowLeft
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface Dashboard {
  id: string;
  name: string;
  description: string;
  starred: boolean;
  widgetCount: number;
  lastUpdated: string;
  createdAt: string;
}

interface Widget {
  id: string;
  dashboardId: string;
  type: 'chart' | 'kpi' | 'table';
  title: string;
  size: 'small' | 'medium' | 'large';
  chartType?: 'bar' | 'line' | 'pie' | 'area';
  data?: any;
  position: { x: number; y: number };
  pinnedAt: string;
  refreshInterval?: number;
}

interface PinnedDashboardProps {
  onNavigate?: (page: string, params?: any) => void;
}

export function PinnedDashboard({ onNavigate }: PinnedDashboardProps = {}) {
  const [selectedDashboard, setSelectedDashboard] = useState<string>('1');
  const [isEditMode, setIsEditMode] = useState(false);
  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  const dashboards: Dashboard[] = [
    {
      id: '1',
      name: 'Executive Overview',
      description: 'High-level metrics and KPIs',
      starred: true,
      widgetCount: 8,
      lastUpdated: '2 mins ago',
      createdAt: '2026-01-15'
    },
    {
      id: '2',
      name: 'Revenue Analytics',
      description: 'Revenue trends and forecasts',
      starred: false,
      widgetCount: 6,
      lastUpdated: '15 mins ago',
      createdAt: '2026-01-20'
    },
    {
      id: '3',
      name: 'Customer Insights',
      description: 'Customer behavior analysis',
      starred: true,
      widgetCount: 10,
      lastUpdated: '1 hour ago',
      createdAt: '2026-01-10'
    },
    {
      id: '4',
      name: 'Regional Performance',
      description: 'Geographic performance metrics',
      starred: false,
      widgetCount: 5,
      lastUpdated: '3 hours ago',
      createdAt: '2026-01-25'
    },
  ];

  const widgets: Widget[] = [
    {
      id: 'w1',
      dashboardId: '1',
      type: 'chart',
      title: 'Revenue by Region (6 Months)',
      size: 'large',
      chartType: 'bar',
      position: { x: 0, y: 0 },
      pinnedAt: '2026-01-29 10:30',
      data: [
        { month: 'Aug', North: 2400, South: 2100, East: 1800, West: 2200 },
        { month: 'Sep', North: 2200, South: 2400, East: 1900, West: 2300 },
        { month: 'Oct', North: 2100, South: 2800, East: 2100, West: 2400 },
        { month: 'Nov', North: 2000, South: 3100, East: 2200, West: 2500 },
        { month: 'Dec', North: 1950, South: 3400, East: 2300, West: 2600 },
        { month: 'Jan', North: 1900, South: 3600, East: 2400, West: 2700 },
      ]
    },
    {
      id: 'w2',
      dashboardId: '1',
      type: 'kpi',
      title: 'Total Revenue',
      size: 'small',
      position: { x: 0, y: 1 },
      pinnedAt: '2026-01-29 10:32',
      data: { value: '₹48.2M', change: '+12.5%', trend: 'up' }
    },
    {
      id: 'w3',
      dashboardId: '1',
      type: 'kpi',
      title: 'Active Customers',
      size: 'small',
      position: { x: 1, y: 1 },
      pinnedAt: '2026-01-29 10:35',
      data: { value: '125,432', change: '+8.2%', trend: 'up' }
    },
    {
      id: 'w4',
      dashboardId: '1',
      type: 'kpi',
      title: 'Conversion Rate',
      size: 'small',
      position: { x: 2, y: 1 },
      pinnedAt: '2026-01-29 10:38',
      data: { value: '3.8%', change: '+0.4%', trend: 'up' }
    },
    {
      id: 'w5',
      dashboardId: '1',
      type: 'chart',
      title: 'Customer Growth Trend',
      size: 'medium',
      chartType: 'area',
      position: { x: 0, y: 2 },
      pinnedAt: '2026-01-29 11:15',
      data: [
        { month: 'Aug', customers: 108000 },
        { month: 'Sep', customers: 112000 },
        { month: 'Oct', customers: 115000 },
        { month: 'Nov', customers: 118500 },
        { month: 'Dec', customers: 122000 },
        { month: 'Jan', customers: 125432 },
      ]
    },
    {
      id: 'w6',
      dashboardId: '1',
      type: 'chart',
      title: 'Sales by Category',
      size: 'medium',
      chartType: 'pie',
      position: { x: 1, y: 2 },
      pinnedAt: '2026-01-29 11:20',
      data: [
        { name: 'Postal Services', value: 35, color: '#0052FF' },
        { name: 'Banking', value: 28, color: '#10B981' },
        { name: 'Insurance', value: 22, color: '#F59E0B' },
        { name: 'E-commerce', value: 15, color: '#8B5CF6' },
      ]
    },
    {
      id: 'w7',
      dashboardId: '1',
      type: 'kpi',
      title: 'Orders Processed',
      size: 'small',
      position: { x: 0, y: 3 },
      pinnedAt: '2026-01-29 12:05',
      data: { value: '892K', change: '+15.3%', trend: 'up' }
    },
    {
      id: 'w8',
      dashboardId: '1',
      type: 'chart',
      title: 'Daily Transactions',
      size: 'medium',
      chartType: 'line',
      position: { x: 1, y: 3 },
      pinnedAt: '2026-01-29 12:10',
      data: [
        { day: 'Mon', value: 12400 },
        { day: 'Tue', value: 13200 },
        { day: 'Wed', value: 14100 },
        { day: 'Thu', value: 13800 },
        { day: 'Fri', value: 15200 },
        { day: 'Sat', value: 11800 },
        { day: 'Sun', value: 10500 },
      ]
    }
  ];

  const currentDashboard = dashboards.find(d => d.id === selectedDashboard);
  const currentWidgets = widgets.filter(w => w.dashboardId === selectedDashboard);

  const handleToggleStar = (dashboardId: string) => {
    // Toggle star logic
    console.log('Toggle star for dashboard:', dashboardId);
  };

  const handleRefreshDashboard = () => {
    console.log('Refreshing dashboard...');
  };

  const handleExportDashboard = () => {
    console.log('Exporting dashboard...');
  };

  const handleRemoveWidget = (widgetId: string) => {
    console.log('Removing widget:', widgetId);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#FAFBFC] via-[#F9FAFB] to-[#FAFBFC] flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-[#E5E9F0] shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              {/* Back to Analytics Studio Button */}
              {onNavigate && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate('analytics')}
                  className="text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Analytics Studio
                </Button>
              )}

              {/* Dashboard Selector */}
              <div className="relative">
                <button
                  onClick={() => setDashboardMenuOpen(!dashboardMenuOpen)}
                  className="flex items-center gap-3 px-4 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F5F9] rounded-xl border border-[#E5E9F0] transition-colors min-w-[280px]"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
                    <LayoutDashboard className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#111827]">
                        {currentDashboard?.name}
                      </span>
                      {currentDashboard?.starred && (
                        <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                      )}
                    </div>
                    <span className="text-xs text-[#9CA3AF]">
                      {currentDashboard?.widgetCount} widgets
                    </span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                </button>

                {/* Dashboard Dropdown */}
                <AnimatePresence>
                  {dashboardMenuOpen && (
                    <>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-30"
                        onClick={() => setDashboardMenuOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-[#E5E9F0] z-40 overflow-hidden"
                      >
                        {/* Header */}
                        <div className="p-3 border-b border-[#E5E9F0] bg-[#F9FAFB]">
                          <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
                            Your Dashboards
                          </div>
                        </div>

                        {/* Dashboard List */}
                        <div className="max-h-[400px] overflow-y-auto">
                          {dashboards.map((dashboard) => (
                            <button
                              key={dashboard.id}
                              onClick={() => {
                                setSelectedDashboard(dashboard.id);
                                setDashboardMenuOpen(false);
                              }}
                              className={`w-full p-3 flex items-start gap-3 transition-colors ${
                                dashboard.id === selectedDashboard
                                  ? 'bg-[#F0F4FF] border-l-2 border-[#0052FF]'
                                  : 'hover:bg-[#F9FAFB]'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                dashboard.id === selectedDashboard
                                  ? 'bg-[#0052FF]'
                                  : 'bg-[#F3F5F9]'
                              }`}>
                                <LayoutDashboard className={`w-5 h-5 ${
                                  dashboard.id === selectedDashboard ? 'text-white' : 'text-[#6B7280]'
                                }`} />
                              </div>
                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-sm font-semibold text-[#111827]">
                                    {dashboard.name}
                                  </span>
                                  {dashboard.starred && (
                                    <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                                  )}
                                </div>
                                <div className="text-xs text-[#6B7280] mb-1">
                                  {dashboard.description}
                                </div>
                                <div className="flex items-center gap-3 text-[10px] text-[#9CA3AF]">
                                  <span>{dashboard.widgetCount} widgets</span>
                                  <span>•</span>
                                  <span>Updated {dashboard.lastUpdated}</span>
                                </div>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleStar(dashboard.id);
                                }}
                                className="p-1 rounded hover:bg-white transition-colors"
                              >
                                <Star className={`w-4 h-4 ${
                                  dashboard.starred 
                                    ? 'text-[#F59E0B] fill-[#F59E0B]' 
                                    : 'text-[#D1D5DB]'
                                }`} />
                              </button>
                            </button>
                          ))}
                        </div>

                        {/* Footer */}
                        <div className="p-3 border-t border-[#E5E9F0] bg-[#F9FAFB]">
                          <Button
                            variant="ghost"
                            className="w-full h-9 text-xs text-[#0052FF] hover:bg-[#F0F4FF]"
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Create New Dashboard
                          </Button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Filters Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={showFilters ? 'bg-[#F0F4FF] border-[#0052FF] text-[#0052FF]' : ''}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {showFilters && <Badge className="ml-2 bg-[#0052FF] text-white">2</Badge>}
              </Button>

              {/* Date Range */}
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Last 30 Days
                <ChevronDown className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Auto Refresh */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={autoRefresh ? 'bg-[#D1FAE5] border-[#10B981] text-[#065F46]' : ''}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                Auto-refresh {autoRefresh ? 'ON' : 'OFF'}
              </Button>

              {/* Edit Mode */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditMode(!isEditMode)}
                className={isEditMode ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]' : ''}
              >
                {isEditMode ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Done Editing
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Layout
                  </>
                )}
              </Button>

              {/* More Actions */}
              <Button variant="outline" size="sm" onClick={handleRefreshDashboard}>
                <RefreshCw className="w-4 h-4" />
              </Button>

              <Button variant="outline" size="sm" onClick={handleExportDashboard}>
                <Download className="w-4 h-4" />
              </Button>

              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>

              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Active Filters Bar */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 overflow-hidden"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-[#6B7280] font-medium">Active Filters:</span>
                  <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                    Region: South
                    <button className="ml-2 hover:text-[#EF4444]">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                  <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                    Category: Banking
                    <button className="ml-2 hover:text-[#EF4444]">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-[#EF4444]">
                    Clear All
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {currentWidgets.length > 0 ? (
          <div className="grid grid-cols-3 gap-6 max-w-[1600px] mx-auto">
            {currentWidgets.map((widget, index) => (
              <motion.div
                key={widget.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${
                  widget.size === 'large' ? 'col-span-3' :
                  widget.size === 'medium' ? 'col-span-2' :
                  'col-span-1'
                }`}
              >
                <WidgetCard
                  widget={widget}
                  isEditMode={isEditMode}
                  onRemove={handleRemoveWidget}
                  isSelected={selectedWidget === widget.id}
                  onSelect={setSelectedWidget}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center h-full"
          >
            <Card className="p-12 text-center max-w-md border-[#E5E9F0]">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F3F5F9] to-[#E5E9F0] flex items-center justify-center mx-auto mb-6">
                <Pin className="w-10 h-10 text-[#9CA3AF]" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">
                No Pinned Widgets Yet
              </h3>
              <p className="text-sm text-[#6B7280] mb-6">
                Start pinning charts and insights from the Analytics Studio to build your dashboard
              </p>
              <Button 
                onClick={() => onNavigate && onNavigate('analytics')}
                className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Go to Analytics Studio
              </Button>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Edit Mode Overlay */}
      <AnimatePresence>
        {isEditMode && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <Card className="px-6 py-4 border-[#E5E9F0] shadow-2xl bg-white/95 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Grid3x3 className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-sm font-semibold text-[#111827]">
                    Edit Mode Active
                  </span>
                </div>
                <div className="w-px h-6 bg-[#E5E9F0]" />
                <span className="text-xs text-[#6B7280]">
                  Drag widgets to rearrange • Click to select
                </span>
                <Button
                  onClick={() => setIsEditMode(false)}
                  size="sm"
                  className="bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Done
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Widget Card Component
function WidgetCard({
  widget,
  isEditMode,
  onRemove,
  isSelected,
  onSelect
}: {
  widget: Widget;
  isEditMode: boolean;
  onRemove: (id: string) => void;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
}) {
  const [showActions, setShowActions] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  if (widget.type === 'kpi') {
    return (
      <Card
        className={`p-5 bg-white border-[#E5E9F0] hover:shadow-xl transition-all cursor-pointer ${
          isEditMode && isSelected ? 'ring-2 ring-[#0052FF] shadow-xl' : ''
        } ${isEditMode ? 'hover:ring-2 hover:ring-[#D0DFFF]' : ''}`}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
        onClick={() => isEditMode && onSelect(widget.id)}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="text-xs text-[#9CA3AF] font-medium uppercase tracking-wider">
                {widget.title}
              </div>
              <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                <Clock className="w-2.5 h-2.5 mr-1" />
                {widget.pinnedAt}
              </Badge>
            </div>
            <div className="text-4xl font-bold text-[#111827] mb-3">
              {widget.data.value}
            </div>
            <Badge className={`${
              widget.data.trend === 'up'
                ? 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]'
                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
            }`}>
              <TrendingUp className="w-3 h-3 mr-1" />
              {widget.data.change}
            </Badge>
          </div>

          <AnimatePresence>
            {(showActions || isEditMode) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-1"
              >
                <WidgetActions widget={widget} onRemove={onRemove} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    );
  }

  if (widget.type === 'chart') {
    return (
      <Card
        className={`p-5 bg-white border-[#E5E9F0] hover:shadow-xl transition-all cursor-pointer ${
          isEditMode && isSelected ? 'ring-2 ring-[#0052FF] shadow-xl' : ''
        } ${isEditMode ? 'hover:ring-2 hover:ring-[#D0DFFF]' : ''}`}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
        onClick={() => isEditMode && onSelect(widget.id)}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-[#111827] mb-1">{widget.title}</h3>
            <Badge className="bg-[#F3F5F9] text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
              <Clock className="w-2.5 h-2.5 mr-1" />
              Pinned {widget.pinnedAt}
            </Badge>
          </div>

          <AnimatePresence>
            {(showActions || isEditMode) && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center gap-1"
              >
                <WidgetActions widget={widget} onRemove={onRemove} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {widget.chartType === 'bar' ? (
              <BarChart data={widget.data}>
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
                <Legend iconType="circle" />
                <Bar dataKey="North" fill="#0052FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="South" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="East" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="West" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : widget.chartType === 'line' ? (
              <LineChart data={widget.data}>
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
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#0052FF"
                  strokeWidth={2}
                  dot={{ fill: '#0052FF', r: 4 }}
                />
              </LineChart>
            ) : widget.chartType === 'area' ? (
              <AreaChart data={widget.data}>
                <defs>
                  <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0052FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="customers"
                  stroke="#0052FF"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorCustomers)"
                />
              </AreaChart>
            ) : (
              <PieChart>
                <Pie
                  data={widget.data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {widget.data.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </Card>
    );
  }

  return null;
}

// Widget Actions Component
function WidgetActions({
  widget,
  onRemove
}: {
  widget: Widget;
  onRemove: (id: string) => void;
}) {
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Refresh data"
        onClick={(e) => {
          e.stopPropagation();
          console.log('Refresh widget:', widget.id);
        }}
      >
        <RefreshCw className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Expand"
        onClick={(e) => {
          e.stopPropagation();
          console.log('Expand widget:', widget.id);
        }}
      >
        <Maximize2 className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="View source"
        onClick={(e) => {
          e.stopPropagation();
          console.log('View source:', widget.id);
        }}
      >
        <ExternalLink className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#EF4444] hover:bg-[#FEE2E2]"
        title="Remove from dashboard"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(widget.id);
        }}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </Button>
    </>
  );
}