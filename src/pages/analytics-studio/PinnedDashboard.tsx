import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getDashboards, getPinnedWidgets, getWidgetsByDashboard, deleteWidget, deleteDashboard } from './analyticsPinnedStore';
import {
  LayoutDashboard,
  Plus,
  Settings,
  Download,
  Share2,
  Calendar,
  Filter,
  RefreshCw,
  Maximize2,
  Trash2,
  Edit3,
  Grid3x3,
  ChevronDown,
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
  Pin,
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
  ScatterChart,
  Scatter,
  ZAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

/** Match QuickInsightsWorkspace colors so pinned charts look the same */
const CHART_BAR_COLORS = ['#0052FF', '#10B981', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899', '#6366F1', '#EAB308'];

interface Widget {
  id: string;
  dashboardId: string;
  type: 'chart' | 'kpi' | 'table';
  title: string;
  size?: 'small' | 'medium' | 'large';
  chartType?: string;
  xKey?: string;
  yKey?: string;
  data?: Record<string, unknown> | Record<string, unknown>[];
  position?: { x: number; y: number };
  pinnedAt: string;
}

interface PinnedDashboardProps {
  onNavigate?: (page: string, params?: any) => void;
  onBack?: () => void;
}

export function PinnedDashboard({ onNavigate, onBack }: PinnedDashboardProps = {}) {
  const [dashboards, setDashboards] = useState<ReturnType<typeof getDashboards>>([]);
  const [, setWidgets] = useState<Widget[]>([]);
  const [selectedDashboard, setSelectedDashboard] = useState<string>('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [dashboardMenuOpen, setDashboardMenuOpen] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // All data from store only (localStorage) — no fallback or hardcoded dashboards/widgets
  const loadFromStore = () => {
    const d = getDashboards();
    const w: Widget[] = getPinnedWidgets().map((x) => ({
      ...x,
      data: x.data as Widget['data'],
      size: 'medium' as const,
      position: { x: 0, y: 0 },
    }));
    setDashboards(d);
    setWidgets(w);
    if (d.length > 0)
      setSelectedDashboard((prev) => (prev && d.some((x) => x.id === prev) ? prev : d[0].id));
  };

  useEffect(() => {
    loadFromStore();
  }, []);

  // Reload again after a tick so we pick up widgets just pinned from Query page (localStorage race)
  useEffect(() => {
    const t = setTimeout(() => loadFromStore(), 100);
    return () => clearTimeout(t);
  }, []);

  // Reload when user returns to this tab (e.g. pinned from Query in another tab) so all pinned widgets show
  useEffect(() => {
    const onVisible = () => loadFromStore();
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const currentDashboard = dashboards.find((d) => d.id === selectedDashboard);
  const currentWidgetsRaw = selectedDashboard ? getWidgetsByDashboard(selectedDashboard) : [];
  const currentWidgets = currentWidgetsRaw.map((x) => ({
    ...x,
    data: x.data as Widget['data'],
    size: (x as { size?: 'small' | 'medium' | 'large' }).size ?? 'small',
    position: { x: 0, y: 0 },
  }));
  const hasAnyWidgets = getPinnedWidgets().length > 0;

  // If selected dashboard says it has widgets but we got none, refresh from store (e.g. stale read)
  const [refreshedOnce, setRefreshedOnce] = useState(false);
  useEffect(() => {
    if (refreshedOnce || !currentDashboard || currentDashboard.widgetCount === 0 || currentWidgets.length > 0) return;
    loadFromStore();
    setRefreshedOnce(true);
  }, [currentDashboard?.widgetCount, currentWidgets.length, refreshedOnce]);

  // When dashboard widget count doesn't match displayed list, reload so all pinned cards show
  const countMismatch = Boolean(
    currentDashboard && currentDashboard.widgetCount > 0 && currentWidgets.length !== currentDashboard.widgetCount
  );
  useEffect(() => {
    if (countMismatch) loadFromStore();
  }, [countMismatch]);

  const handleRefreshDashboard = () => {
    loadFromStore();
  };

  useEffect(() => {
    if (selectedDashboard) loadFromStore();
  }, [selectedDashboard]);

  const handleDeleteDashboard = (e: React.MouseEvent, dashboardId: string, dashboardName: string) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${dashboardName}" and all its widgets?`)) return;
    deleteDashboard(dashboardId);
    loadFromStore();
    const remaining = getDashboards();
    if (selectedDashboard === dashboardId) {
      setSelectedDashboard(remaining.length > 0 ? remaining[0].id : '');
    }
    setDashboardMenuOpen(false);
  };

  const handleExportDashboard = () => {
    // Export dashboard: trigger download or share
  };

  const refreshFromStore = () => {
    setDashboards(getDashboards());
    setWidgets(getPinnedWidgets().map((x) => ({
      ...x,
      data: x.data as Widget['data'],
      size: 'medium' as const,
      position: { x: 0, y: 0 },
    })));
  };

  const handleRemoveWidget = (widgetId: string) => {
    deleteWidget(widgetId);
    refreshFromStore();
  };

  return (
    <div className="h-screen bg-linear-to-br from-[#FAFBFC] via-[#F9FAFB] to-[#FAFBFC] flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-[#E5E9F0] shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              {/* Back to Analytics Studio Button */}
              {(onBack || onNavigate) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => (onBack ? onBack() : onNavigate?.('analytics'))}
                  className="text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Analytics Studio
                </Button>
              )}

              {/* Dashboard Selector */}
              <div className="relative">
                <button
                  onClick={() => {
                    loadFromStore();
                    setDashboardMenuOpen(!dashboardMenuOpen);
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F5F9] rounded-xl border border-[#E5E9F0] transition-colors min-w-[280px]"
                >
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
                    <LayoutDashboard className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <span className="text-sm font-bold text-[#111827] block">
                      {currentDashboard?.name ?? 'Select a dashboard'}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">
                      {currentDashboard ? `${currentDashboard.widgetCount} widget${currentDashboard.widgetCount !== 1 ? 's' : ''}` : 'No dashboards yet'}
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
                            <div
                              key={dashboard.id}
                              onClick={() => {
                                setSelectedDashboard(dashboard.id);
                                setDashboardMenuOpen(false);
                              }}
                              className={`w-full p-3 flex items-start gap-3 transition-colors cursor-pointer ${
                                dashboard.id === selectedDashboard
                                  ? 'bg-[#F0F4FF] border-l-2 border-[#0052FF]'
                                  : 'hover:bg-[#F9FAFB]'
                              }`}
                            >
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                dashboard.id === selectedDashboard
                                  ? 'bg-[#0052FF]'
                                  : 'bg-[#F3F5F9]'
                              }`}>
                                <LayoutDashboard className={`w-5 h-5 ${
                                  dashboard.id === selectedDashboard ? 'text-white' : 'text-[#6B7280]'
                                }`} />
                              </div>
                              <div className="flex-1 text-left min-w-0">
                                <span className="text-sm font-semibold text-[#111827] block">
                                  {dashboard.name}
                                </span>
                                <span className="text-xs text-[#6B7280]">
                                  {dashboard.widgetCount} widget{dashboard.widgetCount !== 1 ? 's' : ''}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => handleDeleteDashboard(e, dashboard.id, dashboard.name)}
                                className="p-1.5 rounded-lg text-[#6B7280] hover:bg-[#FEE2E2] hover:text-[#DC2626] shrink-0"
                                title="Delete dashboard"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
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

      {/* Main Dashboard Grid — only store data, no hardcoded widgets; min-h-0 so flex child scrolls and shows all cards */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-6">
        {hasAnyWidgets && currentWidgets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 w-full max-w-[1800px] mx-auto pb-6">
            {currentWidgets.map((widget, index) => {
              const size = (widget.size ?? 'small') as 'small' | 'medium' | 'large';
              return (
              <motion.div
                key={`${widget.id}-${index}`}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${
                  size === 'large' ? 'sm:col-span-2' :
                  size === 'medium' ? 'sm:col-span-2' :
                  'sm:col-span-1'
                }`}
              >
                <WidgetCard
                  widget={widget}
                  isEditMode={isEditMode}
                  onRemove={handleRemoveWidget}
                  onRefresh={loadFromStore}
                  isSelected={selectedWidget === widget.id}
                  onSelect={setSelectedWidget}
                />
              </motion.div>
              );
            })}
          </div>
        ) : (
          /* Empty state only when store has no pinned widgets — no fallback content */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center h-full"
          >
            <Card className="p-12 text-center max-w-md border-[#E5E9F0]">
              <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-[#F3F5F9] to-[#E5E9F0] flex items-center justify-center mx-auto mb-6">
                <Pin className="w-10 h-10 text-[#9CA3AF]" />
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">
                {hasAnyWidgets ? 'No widgets in this dashboard' : 'No Pinned Widgets Yet'}
              </h3>
              <p className="text-sm text-[#6B7280] mb-6">
                {hasAnyWidgets ? 'Select another dashboard or pin analytics from the Query page.' : 'Start pinning charts and insights from the Analytics Studio to build your dashboard'}
              </p>
              <Button 
                onClick={() => (onBack ? onBack() : onNavigate?.('analytics'))}
                className="bg-linear-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white"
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
                  className="bg-linear-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white"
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
  onRefresh,
  isSelected,
  onSelect
}: {
  widget: Widget;
  isEditMode: boolean;
  onRemove: (id: string) => void;
  onRefresh?: () => void;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
}) {
  const [showActions, setShowActions] = useState(false);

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
              {String((widget.data as Record<string, unknown>)?.value ?? '—')}
            </div>
            <Badge className={`${
              (widget.data as Record<string, unknown>)?.trend === 'up'
                ? 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]'
                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
            }`}>
              <TrendingUp className="w-3 h-3 mr-1" />
              {String((widget.data as Record<string, unknown>)?.change ?? '—')}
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
                <WidgetActions widget={widget} onRemove={onRemove} onRefresh={onRefresh} />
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
                <WidgetActions widget={widget} onRemove={onRemove} onRefresh={onRefresh} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {(() => {
              const chartData = Array.isArray(widget.data) ? widget.data : [];
              const firstRow = chartData[0] as Record<string, unknown> | undefined;
              const keys = firstRow ? Object.keys(firstRow) : [];
              const xKey = widget.xKey ?? keys[0] ?? '';
              const yKey = widget.yKey ?? (keys.length > 1 ? keys[1] : keys[0]) ?? '';
              const dataKeys = firstRow ? Object.keys(firstRow).filter((k) => k !== xKey) : [yKey];
              const kind = widget.chartType || 'bar';
              const axisProps = { tick: { fill: '#9CA3AF', fontSize: 12 }, axisLine: { stroke: '#E5E9F0' }, tickLine: false };
              const yAxisProps = { ...axisProps, axisLine: false };
              const tooltipProps = {
                contentStyle: {
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E9F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                },
                cursor: { fill: '#F3F5F9' as const }
              };
              if (!xKey || chartData.length === 0) {
                return <div className="h-full w-full" />;
              }

              if (kind === 'horizontal_bar') {
                return (
                  <BarChart data={chartData} layout="vertical" margin={{ left: 40 }} barCategoryGap="20%" barGap={8} barSize={24}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" horizontal={false} />
                    <XAxis type="number" {...axisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                    <YAxis type="category" dataKey={xKey} width={80} {...axisProps} />
                    <Tooltip {...tooltipProps} />
                    <Legend iconType="circle" />
                    {dataKeys.map((dk, i) => (
                      <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} radius={[0, 4, 4, 0]}>
                        {dataKeys.length === 1 && chartData.length
                          ? chartData.map((_, idx) => <Cell key={idx} fill={CHART_BAR_COLORS[idx % CHART_BAR_COLORS.length]} />)
                          : null}
                      </Bar>
                    ))}
                  </BarChart>
                );
              }
              if (kind === 'stacked_bar') {
                return (
                  <BarChart data={chartData} barCategoryGap="20%" barGap={4} barSize={32}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                    <XAxis dataKey={xKey} {...axisProps} />
                    <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                    <Tooltip {...tooltipProps} />
                    <Legend iconType="circle" />
                    {dataKeys.map((dk, i) => (
                      <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} stackId="stack" fill={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} radius={[0, 0, 0, 0]} />
                    ))}
                  </BarChart>
                );
              }
              if (kind === 'bar' || kind === 'grouped_bar' || kind === 'histogram') {
                return (
                  <BarChart data={chartData} barCategoryGap="20%" barGap={8} barSize={32}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                    <XAxis dataKey={xKey} {...axisProps} />
                    <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                    <Tooltip {...tooltipProps} />
                    <Legend iconType="circle" />
                    {dataKeys.map((dk, i) => (
                      <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} radius={[4, 4, 0, 0]}>
                        {dataKeys.length === 1 && chartData.length
                          ? chartData.map((_, idx) => <Cell key={idx} fill={CHART_BAR_COLORS[idx % CHART_BAR_COLORS.length]} />)
                          : null}
                      </Bar>
                    ))}
                  </BarChart>
                );
              }
              if (kind === 'line') {
                return (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                    <XAxis dataKey={xKey} {...axisProps} />
                    <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                    <Tooltip {...tooltipProps} />
                    <Legend iconType="circle" />
                    {dataKeys.map((dk, i) => (
                      <Line key={dk} type="monotone" dataKey={dk} name={dk === 'count' ? 'Count' : dk} stroke={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} strokeWidth={2} dot={{ fill: CHART_BAR_COLORS[i % CHART_BAR_COLORS.length], r: 4 }} />
                    ))}
                  </LineChart>
                );
              }
              if (kind === 'area') {
                return (
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                    <XAxis dataKey={xKey} {...axisProps} />
                    <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                    <Tooltip {...tooltipProps} />
                    <Legend iconType="circle" />
                    {dataKeys.map((dk, i) => (
                      <Area key={dk} type="monotone" dataKey={dk} name={dk === 'count' ? 'Count' : dk} stroke={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} fill={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} fillOpacity={0.4} />
                    ))}
                  </AreaChart>
                );
              }
              if (kind === 'pie' || kind === 'donut') {
                const pieData = chartData.map((row: Record<string, unknown>) => ({
                  name: String(row[xKey] ?? ''),
                  value: Number(row[yKey]) || 0
                }));
                return (
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={kind === 'donut' ? 50 : 0}
                      outerRadius={80}
                      paddingAngle={2}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      dataKey="value"
                    >
                      {pieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_BAR_COLORS[index % CHART_BAR_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconType="circle" />
                  </PieChart>
                );
              }
              if (kind === 'scatter' || kind === 'bubble') {
                const thirdKey = firstRow && keys.length > 2 ? keys.find((k) => k !== xKey && k !== yKey) ?? null : null;
                return (
                  <ScatterChart margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" />
                    <XAxis dataKey={xKey} name={xKey} {...axisProps} />
                    <YAxis dataKey={yKey} name={yKey} {...yAxisProps} />
                    {kind === 'bubble' && thirdKey && <ZAxis dataKey={thirdKey} range={[50, 400]} name={thirdKey} />}
                    <Tooltip {...tooltipProps} cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Result" data={chartData} fill={CHART_BAR_COLORS[0]} fillOpacity={0.7}>
                      {kind === 'bubble' && chartData.map((_, idx) => <Cell key={idx} fill={CHART_BAR_COLORS[idx % CHART_BAR_COLORS.length]} />)}
                    </Scatter>
                  </ScatterChart>
                );
              }
              return (
                <BarChart data={chartData} barCategoryGap="20%" barGap={8} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                  <XAxis dataKey={xKey} {...axisProps} />
                  <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
                  <Tooltip {...tooltipProps} />
                  <Legend iconType="circle" />
                  {dataKeys.map((dk, i) => (
                    <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={CHART_BAR_COLORS[i % CHART_BAR_COLORS.length]} radius={[4, 4, 0, 0]}>
                      {dataKeys.length === 1 && chartData.length
                        ? chartData.map((_, idx) => <Cell key={idx} fill={CHART_BAR_COLORS[idx % CHART_BAR_COLORS.length]} />)
                        : null}
                    </Bar>
                  ))}
                </BarChart>
              );
            })()}
          </ResponsiveContainer>
        </div>
      </Card>
    );
  }

  if (widget.type === 'table') {
    const tableData = Array.isArray(widget.data) ? widget.data : [];
    const keys = tableData.length > 0 && typeof tableData[0] === 'object' && tableData[0] !== null
      ? Object.keys(tableData[0] as object)
      : [];
    return (
      <Card
        className={`p-5 bg-white border-[#E5E9F0] hover:shadow-xl transition-all cursor-pointer ${
          isEditMode && isSelected ? 'ring-2 ring-[#0052FF] shadow-xl' : ''
        } ${isEditMode ? 'hover:ring-2 hover:ring-[#D0DFFF]' : ''}`}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
        onClick={() => isEditMode && onSelect(widget.id)}
      >
        <div className="flex items-center justify-between mb-3">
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
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-1"
              >
                <WidgetActions widget={widget} onRemove={onRemove} onRefresh={onRefresh} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {tableData.length > 0 && keys.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-[#E5E9F0] bg-[#FAFBFC]" style={{ maxHeight: 'min(16rem, 40vh)' }}>
            <table className="w-full text-sm border-collapse">
              <thead className="sticky top-0 z-10 bg-[#F9FAFB]">
                <tr className="border-b border-[#E5E9F0]">
                  {keys.map((k) => (
                    <th key={k} className="px-3 py-2 text-left font-semibold text-[#6B7280] whitespace-nowrap">{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(tableData as Record<string, unknown>[]).map((row, i) => (
                  <tr key={i} className="border-b border-[#F3F5F9] hover:bg-white">
                    {keys.map((k) => (
                      <td key={k} className="px-3 py-2 text-[#374151]">{String(row[k] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-lg border border-[#E5E9F0] bg-[#F9FAFB] py-8 px-4 text-center">
            <p className="text-sm text-[#6B7280]">No data — empty result was pinned.</p>
          </div>
        )}
      </Card>
    );
  }

  return null;
}

// Widget Actions Component
function WidgetActions({
  widget,
  onRemove,
  onRefresh
}: {
  widget: Widget;
  onRemove: (id: string) => void;
  onRefresh?: () => void;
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
          onRefresh?.();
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