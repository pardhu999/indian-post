import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layout,
  Plus,
  Save,
  Share2,
  Download,
  Settings,
  Eye,
  Copy,
  Trash2,
  Type,
  BarChart3,
  TrendingUp,
  Grid3x3,
  Maximize2,
  Minimize2,
  GripVertical,
  FileText,
  Presentation,
  Link2,
  Users,
  Lock,
  Globe
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface DashboardWidget {
  id: string;
  type: 'chart' | 'kpi' | 'text';
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  data?: any;
}

export function DashboardBuilder() {
  const [widgets, setWidgets] = useState<DashboardWidget[]>([
    {
      id: 'widget-1',
      type: 'chart',
      title: 'Revenue Trend',
      position: { x: 0, y: 0 },
      size: { width: 2, height: 2 },
      data: [
        { month: 'Jan', value: 2400 },
        { month: 'Feb', value: 2100 },
        { month: 'Mar', value: 2800 },
        { month: 'Apr', value: 3100 },
      ]
    },
    {
      id: 'widget-2',
      type: 'kpi',
      title: 'Total Revenue',
      position: { x: 2, y: 0 },
      size: { width: 1, height: 1 },
      data: { value: '₹18.8M', change: '+12.5%' }
    },
    {
      id: 'widget-3',
      type: 'kpi',
      title: 'Growth Rate',
      position: { x: 2, y: 1 },
      size: { width: 1, height: 1 },
      data: { value: '91%', change: '+23%' }
    },
    {
      id: 'widget-4',
      type: 'text',
      title: 'Executive Summary',
      position: { x: 0, y: 2 },
      size: { width: 3, height: 1 },
      data: { content: 'Q2 2026 shows strong performance across all metrics with revenue exceeding targets by 15%.' }
    }
  ]);

  const [selectedWidget, setSelectedWidget] = useState<string | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');

  const dashboardViews = [
    { id: 'view-1', name: 'Executive Overview', widgets: 4, lastEdited: '2 hours ago' },
    { id: 'view-2', name: 'Sales Performance', widgets: 6, lastEdited: '1 day ago' },
    { id: 'view-3', name: 'Regional Analysis', widgets: 5, lastEdited: '3 days ago' },
  ];

  const addWidget = (type: DashboardWidget['type']) => {
    const newWidget: DashboardWidget = {
      id: `widget-${Date.now()}`,
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      position: { x: 0, y: widgets.length },
      size: type === 'kpi' ? { width: 1, height: 1 } : { width: 2, height: 2 },
      data: type === 'kpi' ? { value: '0', change: '0%' } : undefined
    };
    setWidgets([...widgets, newWidget]);
  };

  const deleteWidget = (id: string) => {
    setWidgets(widgets.filter(w => w.id !== id));
    setSelectedWidget(null);
  };

  const resizeWidget = (id: string, newSize: { width: number; height: number }) => {
    setWidgets(widgets.map(w => w.id === id ? { ...w, size: newSize } : w));
  };

  return (
    <div className="h-screen flex flex-col bg-[#FAFBFC]">
      {/* Top Header Bar */}
      <div className="h-16 bg-white border-b border-[#E5E9F0] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#111827]">Dashboard Builder</h1>
              <p className="text-xs text-[#9CA3AF]">Executive Overview</p>
            </div>
          </div>

          <div className="flex items-center gap-2 pl-4 border-l border-[#E5E9F0]">
            <Button
              variant={viewMode === 'edit' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('edit')}
              className="h-8"
            >
              <Settings className="w-3.5 h-3.5 mr-1.5" />
              Edit
            </Button>
            <Button
              variant={viewMode === 'preview' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('preview')}
              className="h-8"
            >
              <Eye className="w-3.5 h-3.5 mr-1.5" />
              Preview
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9">
            <Save className="w-3.5 h-3.5 mr-2" />
            Save
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowExportModal(true)}
            className="h-9"
          >
            <Download className="w-3.5 h-3.5 mr-2" />
            Export
          </Button>
          <Button
            onClick={() => setShowShareModal(true)}
            size="sm"
            className="h-9 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30"
          >
            <Share2 className="w-3.5 h-3.5 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Widget Library */}
        {viewMode === 'edit' && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
          >
            {/* Add Widget Section */}
            <div className="p-4 border-b border-[#E5E9F0]">
              <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                Add Widgets
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => addWidget('chart')}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-[#E5E9F0] hover:border-[#0052FF] hover:bg-[#F0F4FF] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F0F4FF] group-hover:bg-[#0052FF] flex items-center justify-center transition-colors">
                    <BarChart3 className="w-5 h-5 text-[#0052FF] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-xs font-semibold text-[#374151]">Chart Widget</div>
                    <div className="text-xs text-[#9CA3AF]">Add visualization</div>
                  </div>
                  <Plus className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#0052FF]" />
                </button>

                <button
                  onClick={() => addWidget('kpi')}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-[#E5E9F0] hover:border-[#10B981] hover:bg-[#F0FDF4] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] group-hover:bg-[#10B981] flex items-center justify-center transition-colors">
                    <TrendingUp className="w-5 h-5 text-[#10B981] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-xs font-semibold text-[#374151]">KPI Widget</div>
                    <div className="text-xs text-[#9CA3AF]">Add metric card</div>
                  </div>
                  <Plus className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#10B981]" />
                </button>

                <button
                  onClick={() => addWidget('text')}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-[#E5E9F0] hover:border-[#8B5CF6] hover:bg-[#FAF5FF] transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F3E8FF] group-hover:bg-[#8B5CF6] flex items-center justify-center transition-colors">
                    <Type className="w-5 h-5 text-[#8B5CF6] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-xs font-semibold text-[#374151]">Text Widget</div>
                    <div className="text-xs text-[#9CA3AF]">Add annotation</div>
                  </div>
                  <Plus className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#8B5CF6]" />
                </button>
              </div>
            </div>

            {/* Dashboard Views */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                Saved Dashboards
              </div>
              <div className="space-y-2">
                {dashboardViews.map((view) => (
                  <button
                    key={view.id}
                    className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-[#F3F5F9] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                      <Layout className="w-5 h-5 text-[#0052FF]" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-xs font-semibold text-[#374151] mb-1 truncate">
                        {view.name}
                      </div>
                      <div className="text-xs text-[#9CA3AF]">
                        {view.widgets} widgets • {view.lastEdited}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Layout Settings */}
            <div className="p-4 border-t border-[#E5E9F0] bg-[#FAFBFC]">
              <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                Layout Options
              </div>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-[#E5E9F0] hover:border-[#D0DFFF] transition-colors">
                  <Grid3x3 className="w-4 h-4 text-[#6B7280]" />
                  <span className="text-xs text-[#374151]">Grid: 3 columns</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Dashboard Canvas */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Grid Container */}
            <div className="grid grid-cols-3 gap-4 auto-rows-[200px]">
              {widgets.map((widget) => (
                <motion.div
                  key={widget.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    gridColumn: `span ${widget.size.width}`,
                    gridRow: `span ${widget.size.height}`
                  }}
                >
                  <Card
                    onClick={() => viewMode === 'edit' && setSelectedWidget(widget.id)}
                    className={`h-full flex flex-col overflow-hidden transition-all cursor-pointer ${
                      selectedWidget === widget.id && viewMode === 'edit'
                        ? 'ring-2 ring-[#0052FF] shadow-lg'
                        : 'shadow hover:shadow-md'
                    }`}
                  >
                    {/* Widget Header */}
                    <div className="p-4 border-b border-[#E5E9F0] bg-white flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        {viewMode === 'edit' && (
                          <GripVertical className="w-4 h-4 text-[#D1D5DB] cursor-grab flex-shrink-0" />
                        )}
                        <h3 className="text-sm font-semibold text-[#111827] truncate">
                          {widget.title}
                        </h3>
                      </div>

                      {viewMode === 'edit' && selectedWidget === widget.id && (
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              resizeWidget(
                                widget.id,
                                {
                                  width: widget.size.width === 1 ? 2 : 1,
                                  height: widget.size.height
                                }
                              );
                            }}
                            className="h-7 w-7 p-0"
                          >
                            {widget.size.width === 1 ? (
                              <Maximize2 className="w-3.5 h-3.5" />
                            ) : (
                              <Minimize2 className="w-3.5 h-3.5" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteWidget(widget.id);
                            }}
                            className="h-7 w-7 p-0 text-[#EF4444] hover:text-[#DC2626] hover:bg-[#FEE2E2]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Widget Content */}
                    <div className="flex-1 p-4 overflow-hidden">
                      {widget.type === 'chart' && (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={widget.data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
                            <XAxis
                              dataKey="month"
                              tick={{ fill: '#9CA3AF', fontSize: 11 }}
                              axisLine={{ stroke: '#E5E9F0' }}
                              tickLine={false}
                            />
                            <YAxis
                              tick={{ fill: '#9CA3AF', fontSize: 11 }}
                              axisLine={false}
                              tickLine={false}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #E5E9F0',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                fontSize: '12px'
                              }}
                            />
                            <Bar dataKey="value" fill="#0052FF" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      )}

                      {widget.type === 'kpi' && (
                        <div className="flex flex-col justify-center h-full">
                          <div className="text-4xl font-bold text-[#111827] mb-3">
                            {widget.data.value}
                          </div>
                          <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] w-fit">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            {widget.data.change}
                          </Badge>
                        </div>
                      )}

                      {widget.type === 'text' && (
                        <div className="text-sm text-[#374151] leading-relaxed">
                          {widget.data.content}
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Empty State */}
            {widgets.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F3F5F9] to-[#E5E9F0] flex items-center justify-center mb-6">
                  <Layout className="w-10 h-10 text-[#9CA3AF]" />
                </div>
                <h3 className="text-lg font-semibold text-[#111827] mb-2">
                  Start Building Your Dashboard
                </h3>
                <p className="text-sm text-[#6B7280] mb-6">
                  Add widgets from the sidebar to create your custom dashboard
                </p>
                <Button
                  onClick={() => addWidget('chart')}
                  className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Widget
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4"
            >
              <div className="p-6 border-b border-[#E5E9F0]">
                <h2 className="text-lg font-bold text-[#111827] mb-1">Share Dashboard</h2>
                <p className="text-sm text-[#6B7280]">Choose how to share this dashboard</p>
              </div>

              <div className="p-6 space-y-4">
                {/* Share Link */}
                <div className="p-4 rounded-lg border border-[#E5E9F0] hover:border-[#D0DFFF] transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F0F4FF] flex items-center justify-center">
                      <Link2 className="w-5 h-5 text-[#0052FF]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-[#111827]">Share Link</h3>
                      <p className="text-xs text-[#9CA3AF]">Anyone with the link can view</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value="https://analytics.indiapost.gov.in/dash/abc123"
                      readOnly
                      className="flex-1 px-3 py-2 text-xs bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg"
                    />
                    <Button size="sm" className="h-9">
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                      Copy
                    </Button>
                  </div>
                </div>

                {/* Invite Users */}
                <div className="p-4 rounded-lg border border-[#E5E9F0]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] flex items-center justify-center">
                      <Users className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-[#111827]">Invite Team Members</h3>
                      <p className="text-xs text-[#9CA3AF]">Add email addresses to share</p>
                    </div>
                  </div>
                  <input
                    type="email"
                    placeholder="Enter email addresses..."
                    className="w-full px-3 py-2 text-xs bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg focus:outline-none focus:border-[#0052FF]"
                  />
                </div>

                {/* Access Control */}
                <div className="p-4 rounded-lg border border-[#E5E9F0]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
                      <Lock className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-[#111827]">Access Level</h3>
                      <p className="text-xs text-[#9CA3AF]">Control viewing permissions</p>
                    </div>
                  </div>
                  <select className="w-full px-3 py-2 text-xs bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg focus:outline-none focus:border-[#0052FF]">
                    <option>View only</option>
                    <option>Can edit</option>
                    <option>Can manage</option>
                  </select>
                </div>
              </div>

              <div className="p-6 border-t border-[#E5E9F0] flex items-center justify-end gap-3">
                <Button variant="outline" onClick={() => setShowShareModal(false)}>
                  Cancel
                </Button>
                <Button className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30">
                  Share Dashboard
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Modal */}
      <AnimatePresence>
        {showExportModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowExportModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4"
            >
              <div className="p-6 border-b border-[#E5E9F0]">
                <h2 className="text-lg font-bold text-[#111827] mb-1">Export Dashboard</h2>
                <p className="text-sm text-[#6B7280]">Choose export format</p>
              </div>

              <div className="p-6 space-y-3">
                <button className="w-full flex items-center gap-4 p-4 rounded-lg border-2 border-[#E5E9F0] hover:border-[#0052FF] hover:bg-[#F0F4FF] transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-[#FEE2E2] group-hover:bg-[#EF4444] flex items-center justify-center transition-colors">
                    <FileText className="w-6 h-6 text-[#EF4444] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-[#111827]">Export as PDF</div>
                    <div className="text-xs text-[#9CA3AF]">High quality printable format</div>
                  </div>
                </button>

                <button className="w-full flex items-center gap-4 p-4 rounded-lg border-2 border-[#E5E9F0] hover:border-[#F59E0B] hover:bg-[#FFFBEB] transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-[#FEF3C7] group-hover:bg-[#F59E0B] flex items-center justify-center transition-colors">
                    <Presentation className="w-6 h-6 text-[#F59E0B] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-[#111827]">Export as PowerPoint</div>
                    <div className="text-xs text-[#9CA3AF]">Ready for presentations</div>
                  </div>
                </button>

                <button className="w-full flex items-center gap-4 p-4 rounded-lg border-2 border-[#E5E9F0] hover:border-[#10B981] hover:bg-[#F0FDF4] transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-[#D1FAE5] group-hover:bg-[#10B981] flex items-center justify-center transition-colors">
                    <Download className="w-6 h-6 text-[#10B981] group-hover:text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-[#111827]">Export Data (CSV)</div>
                    <div className="text-xs text-[#9CA3AF]">Raw data in spreadsheet format</div>
                  </div>
                </button>
              </div>

              <div className="p-6 border-t border-[#E5E9F0] flex items-center justify-end gap-3">
                <Button variant="outline" onClick={() => setShowExportModal(false)}>
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
