import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Info,
  Filter,
  Calendar,
  Database,
  GitBranch,
  TrendingUp,
  Eye,
  Shield,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  X,
  Code,
  Layers,
  Clock,
  User,
  Lock,
  Sparkles,
  FileText
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface ExplainabilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  resultId: string;
  resultTitle: string;
}

export function ExplainabilityPanel({ 
  isOpen, 
  onClose, 
  resultId, 
  resultTitle 
}: ExplainabilityPanelProps) {
  const [activeTab, setActiveTab] = useState<'explain' | 'lineage' | 'audit'>('explain');

  // Mock data for demonstration
  const explanation = {
    dataSources: [
      {
        name: 'revenue_transactions',
        database: 'PostgreSQL',
        schema: 'public',
        rows: 456000,
        lastRefresh: '2 hours ago',
        status: 'active'
      }
    ],
    filtersApplied: [
      {
        field: 'status',
        operator: '=',
        value: 'completed',
        rowsFiltered: 44000,
        rowsRemaining: 412000
      },
      {
        field: 'transaction_date',
        operator: 'BETWEEN',
        value: 'Jan 1, 2026 - Jun 30, 2026',
        rowsFiltered: 0,
        rowsRemaining: 412000
      }
    ],
    aggregations: [
      {
        type: 'GROUP BY',
        field: 'month',
        description: 'Data grouped by month'
      },
      {
        type: 'SUM',
        field: 'amount',
        description: 'Total revenue calculated'
      }
    ],
    timeRange: {
      start: 'Jan 1, 2026',
      end: 'Jun 30, 2026',
      granularity: 'monthly',
      periods: 6
    },
    transformations: [
      'Removed duplicate transactions',
      'Converted currency to INR',
      'Renamed city → Location'
    ],
    aiConfidence: 98
  };

  const lineage = {
    nodes: [
      {
        id: 'source',
        type: 'source',
        label: 'revenue_transactions',
        rows: 456000,
        level: 0
      },
      {
        id: 'filter1',
        type: 'filter',
        label: 'Filter: status = completed',
        rows: 412000,
        level: 1
      },
      {
        id: 'transform',
        type: 'transform',
        label: 'Rename columns',
        rows: 412000,
        level: 2
      },
      {
        id: 'aggregate',
        type: 'aggregate',
        label: 'Group by month, SUM(amount)',
        rows: 6,
        level: 3
      },
      {
        id: 'output',
        type: 'output',
        label: 'Final result',
        rows: 6,
        level: 4
      }
    ]
  };

  const auditTrail = [
    {
      id: '1',
      action: 'Query executed',
      user: 'AI Assistant',
      timestamp: '2 mins ago',
      details: 'Generated visualization from natural language query',
      status: 'success'
    },
    {
      id: '2',
      action: 'Data filtered',
      user: 'System',
      timestamp: '2 mins ago',
      details: 'Applied 2 filters, reduced from 456K to 412K rows',
      status: 'success'
    },
    {
      id: '3',
      action: 'Data aggregated',
      user: 'System',
      timestamp: '2 mins ago',
      details: 'Grouped by month and calculated sum',
      status: 'success'
    },
    {
      id: '4',
      action: 'Data accessed',
      user: 'You',
      timestamp: '2 mins ago',
      details: 'Accessed revenue_transactions table',
      status: 'success'
    }
  ];

  const permissions = {
    currentUser: 'You',
    role: 'Analytics Manager',
    accessLevel: 'Full Access',
    dataClassification: 'Internal',
    canExport: true,
    canShare: true
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[480px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E5E9F0]">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#111827] mb-1">
                      How was this generated?
                    </h2>
                    <p className="text-xs text-[#9CA3AF]">{resultTitle}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                >
                  <X className="w-5 h-5 text-[#6B7280]" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('explain')}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'explain'
                      ? 'bg-[#F0F4FF] text-[#0052FF] border border-[#D0DFFF]'
                      : 'bg-transparent text-[#6B7280] hover:bg-[#F3F5F9]'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 inline mr-1.5" />
                  Explanation
                </button>
                <button
                  onClick={() => setActiveTab('lineage')}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'lineage'
                      ? 'bg-[#F0F4FF] text-[#0052FF] border border-[#D0DFFF]'
                      : 'bg-transparent text-[#6B7280] hover:bg-[#F3F5F9]'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5 inline mr-1.5" />
                  Lineage
                </button>
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'audit'
                      ? 'bg-[#F0F4FF] text-[#0052FF] border border-[#D0DFFF]'
                      : 'bg-transparent text-[#6B7280] hover:bg-[#F3F5F9]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 inline mr-1.5" />
                  Audit
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                {activeTab === 'explain' && (
                  <motion.div
                    key="explain"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    {/* AI Confidence */}
                    <Card className="p-4 bg-gradient-to-br from-[#F0F4FF] to-[#FAF5FF] border-[#D0DFFF]">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                          <span className="text-xs font-semibold text-[#374151]">
                            AI Confidence Score
                          </span>
                        </div>
                        <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] font-semibold">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {explanation.aiConfidence}%
                        </Badge>
                      </div>
                      <p className="text-xs text-[#6B7280] leading-relaxed">
                        This result was generated with high confidence based on your query and the available data.
                      </p>
                    </Card>

                    {/* Data Sources */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Database className="w-4 h-4 text-[#6B7280]" />
                        <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                          Data Sources Used
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {explanation.dataSources.map((source, index) => (
                          <Card key={index} className="p-3 border-[#E5E9F0]">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                                <Database className="w-4 h-4 text-[#0052FF]" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold text-[#374151] mb-1">
                                  {source.name}
                                </div>
                                <div className="text-xs text-[#9CA3AF] mb-2">
                                  {source.database} • {source.schema}
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Badge className="bg-[#F3F5F9] text-[#6B7280] border-[#E5E9F0] text-[10px]">
                                    {source.rows.toLocaleString()} rows
                                  </Badge>
                                  <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px]">
                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                    {source.status}
                                  </Badge>
                                  <span className="text-xs text-[#9CA3AF]">
                                    Updated {source.lastRefresh}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Filters Applied */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Filter className="w-4 h-4 text-[#6B7280]" />
                        <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                          Filters Applied
                        </h3>
                        <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-[10px]">
                          {explanation.filtersApplied.length}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        {explanation.filtersApplied.map((filter, index) => (
                          <Card key={index} className="p-3 border-[#E5E9F0]">
                            <div className="flex items-start gap-2 mb-2">
                              <code className="flex-1 text-xs font-mono bg-[#F9FAFB] px-2 py-1 rounded border border-[#E5E9F0]">
                                {filter.field} {filter.operator} "{filter.value}"
                              </code>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#9CA3AF]">Impact:</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[#EF4444] line-through">
                                  {(filter.rowsFiltered + filter.rowsRemaining).toLocaleString()}
                                </span>
                                <ChevronRight className="w-3 h-3 text-[#9CA3AF]" />
                                <span className="text-[#10B981] font-semibold">
                                  {filter.rowsRemaining.toLocaleString()} rows
                                </span>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Time Range */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-[#6B7280]" />
                        <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                          Time Range
                        </h3>
                      </div>
                      <Card className="p-3 border-[#E5E9F0]">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#9CA3AF]">Period:</span>
                            <span className="font-semibold text-[#374151]">
                              {explanation.timeRange.start} - {explanation.timeRange.end}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#9CA3AF]">Granularity:</span>
                            <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-[10px]">
                              {explanation.timeRange.granularity}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#9CA3AF]">Data points:</span>
                            <span className="font-semibold text-[#374151]">
                              {explanation.timeRange.periods}
                            </span>
                          </div>
                        </div>
                      </Card>
                    </div>

                    {/* Aggregations */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Layers className="w-4 h-4 text-[#6B7280]" />
                        <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                          Aggregations
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {explanation.aggregations.map((agg, index) => (
                          <Card key={index} className="p-3 border-[#E5E9F0]">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className="bg-[#F3E8FF] text-[#8B5CF6] border-[#E9D5FF] text-[10px] font-semibold">
                                {agg.type}
                              </Badge>
                              <code className="text-xs font-mono text-[#374151]">
                                {agg.field}
                              </code>
                            </div>
                            <p className="text-xs text-[#9CA3AF]">{agg.description}</p>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Transformations */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Code className="w-4 h-4 text-[#6B7280]" />
                        <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                          Transformations Applied
                        </h3>
                      </div>
                      <div className="space-y-1.5">
                        {explanation.transformations.map((transform, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 p-2 bg-[#F9FAFB] rounded-lg border border-[#E5E9F0]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                            <span className="text-xs text-[#374151]">{transform}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'lineage' && (
                  <motion.div
                    key="lineage"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="p-4 bg-[#F0F4FF] rounded-lg border border-[#D0DFFF]">
                      <div className="flex items-start gap-2 mb-2">
                        <Info className="w-4 h-4 text-[#0052FF] flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-[#111827] mb-1">
                            Data Lineage Flow
                          </div>
                          <p className="text-xs text-[#6B7280] leading-relaxed">
                            Track how your data flows from source to final result. Each step shows row count changes.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Lineage Visualization */}
                    <div className="relative">
                      {lineage.nodes.map((node, index) => (
                        <div key={node.id} className="relative">
                          {/* Connection Line */}
                          {index < lineage.nodes.length - 1 && (
                            <div className="absolute left-6 top-14 bottom-0 w-px bg-[#D0DFFF]" />
                          )}

                          {/* Node Card */}
                          <Card className="p-4 border-[#E5E9F0] mb-3 relative bg-white">
                            <div className="flex items-start gap-3">
                              <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                node.type === 'source' ? 'bg-[#F0F4FF]' :
                                node.type === 'filter' ? 'bg-[#FEF3C7]' :
                                node.type === 'transform' ? 'bg-[#DBEAFE]' :
                                node.type === 'aggregate' ? 'bg-[#F3E8FF]' :
                                'bg-[#D1FAE5]'
                              }`}>
                                {node.type === 'source' && <Database className="w-5 h-5 text-[#0052FF]" />}
                                {node.type === 'filter' && <Filter className="w-5 h-5 text-[#F59E0B]" />}
                                {node.type === 'transform' && <Code className="w-5 h-5 text-[#3B82F6]" />}
                                {node.type === 'aggregate' && <Layers className="w-5 h-5 text-[#8B5CF6]" />}
                                {node.type === 'output' && <TrendingUp className="w-5 h-5 text-[#10B981]" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold text-[#111827] mb-1">
                                  {node.label}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className="bg-[#F3F5F9] text-[#6B7280] border-[#E5E9F0] text-[10px]">
                                    Level {node.level}
                                  </Badge>
                                  <Badge className="bg-white text-[#374151] border-[#E5E9F0] text-[10px] font-semibold">
                                    {node.rows.toLocaleString()} rows
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </Card>
                        </div>
                      ))}
                    </div>

                    {/* Lineage Summary */}
                    <Card className="p-4 bg-gradient-to-br from-[#F0FDF4] to-white border-[#A7F3D0]">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-[#111827] mb-1">
                            Data Integrity Verified
                          </div>
                          <p className="text-xs text-[#6B7280] leading-relaxed">
                            All transformations have been applied successfully with {lineage.nodes.length} steps tracked.
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}

                {activeTab === 'audit' && (
                  <motion.div
                    key="audit"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="p-4 bg-[#F0F4FF] rounded-lg border border-[#D0DFFF]">
                      <div className="flex items-start gap-2 mb-2">
                        <Info className="w-4 h-4 text-[#0052FF] flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-[#111827] mb-1">
                            Complete Audit Trail
                          </div>
                          <p className="text-xs text-[#6B7280] leading-relaxed">
                            Every action is logged for compliance and security auditing.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Audit Events */}
                    <div className="space-y-2">
                      {auditTrail.map((event, index) => (
                        <Card key={event.id} className="p-3 border-[#E5E9F0]">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              event.status === 'success'
                                ? 'bg-[#D1FAE5]'
                                : 'bg-[#FEE2E2]'
                            }`}>
                              {event.status === 'success' ? (
                                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-[#EF4444]" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-[#111827]">
                                  {event.action}
                                </span>
                                <span className="text-xs text-[#9CA3AF]">
                                  {event.timestamp}
                                </span>
                              </div>
                              <p className="text-xs text-[#6B7280] mb-2">
                                {event.details}
                              </p>
                              <div className="flex items-center gap-2">
                                <User className="w-3 h-3 text-[#9CA3AF]" />
                                <span className="text-xs text-[#9CA3AF]">
                                  {event.user}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer - Permissions & Governance */}
            <div className="p-6 border-t border-[#E5E9F0] bg-[#FAFBFC] space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-[#6B7280]" />
                <h3 className="text-xs font-semibold text-[#111827] uppercase tracking-wider">
                  Permissions & Governance
                </h3>
              </div>

              <Card className="p-3 border-[#E5E9F0]">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">Current User:</span>
                    <span className="font-semibold text-[#374151]">
                      {permissions.currentUser}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">Role:</span>
                    <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] text-[10px]">
                      {permissions.role}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">Access Level:</span>
                    <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px]">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {permissions.accessLevel}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">Data Classification:</span>
                    <Badge className="bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] text-[10px]">
                      <Lock className="w-3 h-3 mr-1" />
                      {permissions.dataClassification}
                    </Badge>
                  </div>
                </div>
              </Card>

              <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                <FileText className="w-3.5 h-3.5" />
                <span>Compliant with India Post Data Governance Policy v2.1</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
