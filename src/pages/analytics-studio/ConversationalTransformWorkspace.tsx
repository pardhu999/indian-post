import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database,
  ChevronDown,
  History,
  Sparkles,
  Send,
  Mic,
  ArrowRight,
  Check,
  X,
  Undo,
  Edit3,
  Clock,
  GitCompare,
  ChevronRight,
  ChevronLeft,
  Play,
  CheckCircle2,
  AlertCircle,
  Save,
  Copy,
  Table,
  Zap
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface TransformationStep {
  id: string;
  instruction: string;
  timestamp: Date;
  summary: string;
  changes: string[];
  impact: {
    rowsAffected: number;
    columnsChanged: string[];
  };
  status: 'applied' | 'pending';
}

interface ConversationalTransformWorkspaceProps {
  onNavigateToTableSelection?: () => void;
  onProceedToAnalytics?: () => void;
  currentTable?: string;
  savedTemplates?: TransformationTemplate[];
  onSaveTemplate?: (template: TransformationTemplate) => void;
}

interface TransformationTemplate {
  id: string;
  name: string;
  description: string;
  steps: TransformationStep[];
  createdAt: Date;
  appliedTo: string[];
}

export function ConversationalTransformWorkspace({
  onNavigateToTableSelection,
  onProceedToAnalytics,
  currentTable = 'revenue_transactions',
  savedTemplates = [],
  onSaveTemplate
}: ConversationalTransformWorkspaceProps) {
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [showCompletionPanel, setShowCompletionPanel] = useState(false);
  const [showSaveTemplateDialog, setShowSaveTemplateDialog] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [showApplyTemplateDialog, setShowApplyTemplateDialog] = useState(false);

  const [transformationSteps, setTransformationSteps] = useState<TransformationStep[]>([
    {
      id: '1',
      instruction: 'Remove salary column',
      timestamp: new Date(Date.now() - 300000),
      summary: 'Removed the salary column from the dataset',
      changes: [
        'Dropped column: salary',
        'Updated schema to 11 columns'
      ],
      impact: {
        rowsAffected: 0,
        columnsChanged: ['salary']
      },
      status: 'applied'
    },
    {
      id: '2',
      instruction: 'Rename city to Location',
      timestamp: new Date(Date.now() - 120000),
      summary: 'Renamed city column to Location for clarity',
      changes: [
        'Renamed: city → Location',
        'Maintained all data values'
      ],
      impact: {
        rowsAffected: 0,
        columnsChanged: ['city']
      },
      status: 'applied'
    }
  ]);

  const beforeData = [
    { transaction_id: 'TXN001', customer_id: 'C1234', amount: 2500, city: 'Mumbai', region: 'West', salary: 45000 },
    { transaction_id: 'TXN002', customer_id: 'C1235', amount: 1800, city: 'Delhi', region: 'North', salary: 52000 },
    { transaction_id: 'TXN003', customer_id: 'C1236', amount: 3200, city: 'Bangalore', region: 'South', salary: 48000 },
    { transaction_id: 'TXN004', customer_id: 'C1237', amount: 2100, city: 'Chennai', region: 'South', salary: 51000 },
  ];

  const afterData = [
    { transaction_id: 'TXN001', customer_id: 'C1234', amount: 2500, Location: 'Mumbai', region: 'West' },
    { transaction_id: 'TXN002', customer_id: 'C1235', amount: 1800, Location: 'Delhi', region: 'North' },
    { transaction_id: 'TXN003', customer_id: 'C1236', amount: 3200, Location: 'Bangalore', region: 'South' },
    { transaction_id: 'TXN004', customer_id: 'C1237', amount: 2100, Location: 'Chennai', region: 'South' },
  ];

  const suggestions = [
    'Remove salary column',
    'Rename order_id to Order ID',
    'Group by region and sum revenue',
    'Create profit as revenue minus cost'
  ];

  const columnTypes = {
    transaction_id: 'text',
    customer_id: 'text',
    amount: 'number',
    city: 'text',
    Location: 'text',
    region: 'text',
    salary: 'number'
  };

  const handleSendInstruction = () => {
    if (!inputValue.trim()) return;

    setIsProcessing(true);

    setTimeout(() => {
      const newStep: TransformationStep = {
        id: Date.now().toString(),
        instruction: inputValue,
        timestamp: new Date(),
        summary: `Applied transformation: ${inputValue}`,
        changes: [
          'Transformation completed successfully',
          'Data schema updated'
        ],
        impact: {
          rowsAffected: 412000,
          columnsChanged: ['multiple']
        },
        status: 'applied'
      };

      setTransformationSteps(prev => [...prev, newStep]);
      setInputValue('');
      setIsProcessing(false);
      
      // Show completion panel after first transformation
      if (transformationSteps.length === 0) {
        setTimeout(() => setShowCompletionPanel(true), 1000);
      }
    }, 2000);
  };

  const handleUndo = (stepId: string) => {
    setTransformationSteps(prev => prev.filter(s => s.id !== stepId));
  };

  const handleMarkComplete = () => {
    setShowCompletionPanel(true);
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) return;

    const template: TransformationTemplate = {
      id: Date.now().toString(),
      name: templateName,
      description: templateDescription,
      steps: transformationSteps,
      createdAt: new Date(),
      appliedTo: [currentTable]
    };

    onSaveTemplate?.(template);
    setShowSaveTemplateDialog(false);
    setTemplateName('');
    setTemplateDescription('');
  };

  const handleApplyTemplate = (template: TransformationTemplate) => {
    setTransformationSteps(template.steps);
    setShowApplyTemplateDialog(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-[#FAFBFC] via-[#FFFFFF] to-[#F9FAFB]">
      {/* Top Bar */}
      <div className="h-16 bg-white/80 backdrop-blur-lg border-b border-[#E5E9F0] px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#111827]">Data Transformation</h1>
              <p className="text-xs text-[#9CA3AF]">{currentTable} • 456K rows</p>
            </div>
          </div>

          <div className="pl-4 border-l border-[#E5E9F0]">
            <button className="flex items-center gap-2 px-3 py-2 bg-[#F9FAFB] hover:bg-[#F3F5F9] rounded-lg transition-colors border border-[#E5E9F0]">
              <History className="w-4 h-4 text-[#6B7280]" />
              <span className="text-xs font-medium text-[#374151]">Version 3</span>
              <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {transformationSteps.length > 0 && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSaveTemplateDialog(true)}
                className="h-9"
              >
                <Save className="w-3.5 h-3.5 mr-2" />
                Save as Template
              </Button>
              {savedTemplates.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowApplyTemplateDialog(true)}
                  className="h-9"
                >
                  <Copy className="w-3.5 h-3.5 mr-2" />
                  Apply Template
                </Button>
              )}
            </>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCompareMode(!compareMode)}
            className={`h-9 ${compareMode ? 'bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]' : ''}`}
          >
            <GitCompare className="w-3.5 h-3.5 mr-2" />
            Compare
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-9"
          >
            <Undo className="w-3.5 h-3.5 mr-2" />
            Revert to Previous
          </Button>
        </div>
      </div>

      {/* STEP 8: Completion Panel */}
      <AnimatePresence>
        {showCompletionPanel && transformationSteps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-[#D1FAE5] via-[#D1FAE5] to-[#A7F3D0] border-b border-[#A7F3D0]"
          >
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#10B981] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#065F46]">
                      You've prepared this table for analysis.
                    </h3>
                    <p className="text-xs text-[#059669] mt-0.5">
                      {transformationSteps.length} transformations applied • Data is ready
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={onNavigateToTableSelection}
                    variant="outline"
                    size="sm"
                    className="h-10 bg-white hover:bg-[#F9FAFB] border-[#A7F3D0] text-[#065F46] font-semibold"
                  >
                    <Table className="w-4 h-4 mr-2" />
                    Transform Another Table
                  </Button>
                  <Button
                    onClick={onProceedToAnalytics}
                    size="sm"
                    className="h-10 bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white font-semibold shadow-lg shadow-green-500/30"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Analyze This Table
                  </Button>
                  <button
                    onClick={() => setShowCompletionPanel(false)}
                    className="ml-2 p-2 rounded-lg hover:bg-white/50 transition-colors"
                  >
                    <X className="w-4 h-4 text-[#065F46]" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Canvas - Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Before State */}
        <div className="flex-1 flex flex-col border-r border-[#E5E9F0]">
          <div className="p-4 bg-white border-b border-[#E5E9F0]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#111827] mb-1">Before Transformation</h2>
                <p className="text-xs text-[#9CA3AF]">Original dataset preview</p>
              </div>
              <Badge className="bg-[#F3F5F9] text-[#6B7280] border-[#E5E9F0]">
                {beforeData.length} of 456K rows
              </Badge>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4">
            <Card className="overflow-hidden border-[#E5E9F0]">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E9F0] bg-[#FAFBFC]">
                      {Object.keys(beforeData[0]).map((column) => {
                        const isChanged = column === 'salary' || column === 'city';
                        return (
                          <th
                            key={column}
                            className={`px-4 py-3 text-left font-semibold text-[#374151] ${
                              isChanged ? 'bg-[#FEF3C7] border-l-2 border-[#F59E0B]' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span>{column}</span>
                              <Badge className="bg-white text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                                {columnTypes[column as keyof typeof columnTypes]}
                              </Badge>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {beforeData.map((row, index) => (
                      <tr key={index} className="border-b border-[#F3F5F9] hover:bg-[#FAFBFC] transition-colors">
                        {Object.entries(row).map(([column, value]) => {
                          const isChanged = column === 'salary' || column === 'city';
                          return (
                            <td
                              key={column}
                              className={`px-4 py-3 text-[#6B7280] ${
                                isChanged ? 'bg-[#FEF3C7]/30' : ''
                              }`}
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>

        {/* Center Arrow Indicator */}
        <div className="w-16 flex items-center justify-center bg-gradient-to-r from-white via-[#F9FAFB] to-white">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center shadow-lg shadow-blue-500/30">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Right Panel - After State */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 bg-white border-b border-[#E5E9F0]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#111827] mb-1">After Transformation</h2>
                <p className="text-xs text-[#9CA3AF]">{transformationSteps.length} transformations applied</p>
              </div>
              <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                {afterData.length} of 456K rows
              </Badge>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4">
            <Card className="overflow-hidden border-[#E5E9F0]">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E9F0] bg-[#FAFBFC]">
                      {Object.keys(afterData[0]).map((column) => {
                        const isNew = column === 'Location';
                        return (
                          <th
                            key={column}
                            className={`px-4 py-3 text-left font-semibold text-[#374151] ${
                              isNew ? 'bg-[#D1FAE5] border-l-2 border-[#10B981]' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span>{column}</span>
                              <Badge className="bg-white text-[#9CA3AF] border-[#E5E9F0] text-[10px]">
                                {columnTypes[column as keyof typeof columnTypes] || 'text'}
                              </Badge>
                              {isNew && (
                                <Badge className="bg-[#10B981] text-white text-[10px]">
                                  Renamed
                                </Badge>
                              )}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {afterData.map((row, index) => (
                      <tr key={index} className="border-b border-[#F3F5F9] hover:bg-[#FAFBFC] transition-colors">
                        {Object.entries(row).map(([column, value]) => {
                          const isNew = column === 'Location';
                          return (
                            <td
                              key={column}
                              className={`px-4 py-3 text-[#6B7280] ${
                                isNew ? 'bg-[#D1FAE5]/30 font-medium' : ''
                              }`}
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>

        {/* Transformation History Drawer */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ x: 320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-80 border-l border-[#E5E9F0] bg-white flex flex-col"
            >
              <div className="p-4 border-b border-[#E5E9F0]">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-[#111827]">Transformation History</h3>
                  <button
                    onClick={() => setShowHistory(false)}
                    className="p-1 rounded hover:bg-[#F3F5F9] transition-colors"
                  >
                    <X className="w-4 h-4 text-[#6B7280]" />
                  </button>
                </div>
                <p className="text-xs text-[#9CA3AF]">{transformationSteps.length} steps applied</p>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-3">
                  {transformationSteps.map((step, index) => (
                    <Card key={step.id} className="p-3 border-[#E5E9F0] hover:border-[#D0DFFF] transition-colors">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-6 h-6 rounded-full bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-[#0052FF]">{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-[#374151] mb-1">
                            {step.instruction}
                          </div>
                          <div className="text-xs text-[#9CA3AF]">
                            {step.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUndo(step.id)}
                          className="h-7 text-xs flex-1"
                        >
                          <Undo className="w-3 h-3 mr-1" />
                          Revert
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs flex-1"
                        >
                          <GitCompare className="w-3 h-3 mr-1" />
                          Compare
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Mark as Complete Button */}
              {transformationSteps.length > 0 && !showCompletionPanel && (
                <div className="p-4 border-t border-[#E5E9F0] bg-[#F9FAFB]">
                  <Button
                    onClick={handleMarkComplete}
                    className="w-full h-10 bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white font-semibold shadow-lg shadow-green-500/20"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Mark as Ready
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle History Button */}
        {!showHistory && (
          <button
            onClick={() => setShowHistory(true)}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-24 bg-white border border-r-0 border-[#E5E9F0] rounded-l-lg hover:bg-[#F3F5F9] transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4 text-[#6B7280]" />
          </button>
        )}
      </div>

      {/* Transformation Chat Thread - Center Overlay */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl px-6 pointer-events-none">
        <AnimatePresence>
          {transformationSteps.slice(-1).map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
              className="pointer-events-auto"
            >
              <Card className="p-5 bg-white/95 backdrop-blur-lg border-[#E5E9F0] shadow-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    {/* What I Did */}
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                        What I Did
                      </div>
                      <p className="text-sm text-[#374151] leading-relaxed">
                        {step.summary}
                      </p>
                    </div>

                    {/* Changes Applied */}
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                        Changes Applied
                      </div>
                      <ul className="space-y-1.5">
                        {step.changes.map((change, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-[#374151]">
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Impact Preview */}
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                        Impact Preview
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#6B7280]">Rows affected:</span>
                          <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                            {step.impact.rowsAffected.toLocaleString()}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#6B7280]">Columns changed:</span>
                          <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                            {step.impact.columnsChanged.length}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUndo(step.id)}
                        className="h-8 text-xs"
                      >
                        <Undo className="w-3.5 h-3.5 mr-1.5" />
                        Undo this step
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs"
                      >
                        <Edit3 className="w-3.5 h-3.5 mr-1.5" />
                        Modify
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom Panel - Conversational Control */}
      <div className="border-t border-[#E5E9F0] bg-white/90 backdrop-blur-lg">
        <div className="max-w-4xl mx-auto p-6">
          {/* Suggestions */}
          {transformationSteps.length === 0 && (
            <div className="mb-4">
              <div className="text-xs text-[#9CA3AF] font-medium mb-3">Try these transformations:</div>
              <div className="flex items-center gap-2 flex-wrap">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setInputValue(suggestion)}
                    className="px-3 py-2 bg-gradient-to-r from-[#F9FAFB] to-[#F3F5F9] hover:from-[#F0F4FF] hover:to-[#EBF3FF] rounded-lg text-xs text-[#374151] font-medium transition-all border border-[#E5E9F0] hover:border-[#D0DFFF]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="flex items-center gap-3 px-5 py-4 bg-white border-2 border-[#E5E9F0] rounded-2xl hover:border-[#D0DFFF] focus-within:border-[#8B5CF6] transition-all shadow-sm">
            <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendInstruction()}
              placeholder="Describe what you want to do... (e.g., Remove salary column)"
              className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
              disabled={isProcessing}
            />
            <button className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors">
              <Mic className="w-4 h-4 text-[#9CA3AF]" />
            </button>
            <Button
              onClick={handleSendInstruction}
              disabled={!inputValue.trim() || isProcessing}
              size="sm"
              className="h-10 px-5 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white font-semibold shadow-lg shadow-purple-500/30 disabled:opacity-40"
            >
              {isProcessing ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Apply
                </>
              )}
            </Button>
          </div>

          {/* Helper Text */}
          <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9CA3AF]">
            <span>Press Enter to apply transformation</span>
            <div className="w-px h-3 bg-[#E5E9F0]" />
            <span>{transformationSteps.length} transformations applied</span>
          </div>
        </div>
      </div>

      {/* STEP 11: Save Template Dialog */}
      <AnimatePresence>
        {showSaveTemplateDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowSaveTemplateDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full"
            >
              <div className="p-6 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center">
                    <Save className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-[#111827]">Save as Transformation Template</h2>
                </div>
                <p className="text-sm text-[#6B7280]">
                  Reuse this sequence of transformations on other tables
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-2">
                    Template Name
                  </label>
                  <input
                    type="text"
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    placeholder="e.g., Customer Data Cleanup"
                    className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    value={templateDescription}
                    onChange={(e) => setTemplateDescription(e.target.value)}
                    placeholder="What does this template do?"
                    rows={3}
                    className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none"
                  />
                </div>

                <div className="bg-[#F9FAFB] rounded-xl p-4 border border-[#E5E9F0]">
                  <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                    Transformations Included
                  </div>
                  <div className="space-y-2">
                    {transformationSteps.map((step, index) => (
                      <div key={step.id} className="flex items-center gap-2 text-xs text-[#374151]">
                        <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center flex-shrink-0 border border-[#E5E9F0]">
                          <span className="text-[10px] font-semibold text-[#8B5CF6]">{index + 1}</span>
                        </div>
                        <span>{step.instruction}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-[#E5E9F0] flex items-center justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowSaveTemplateDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveTemplate}
                  disabled={!templateName.trim()}
                  className="bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white font-semibold shadow-lg shadow-purple-500/20"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Template
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STEP 10: Apply Template Dialog */}
      <AnimatePresence>
        {showApplyTemplateDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowApplyTemplateDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-[#E5E9F0]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-[#111827]">Apply Transformation Template</h2>
                </div>
                <p className="text-sm text-[#6B7280]">
                  Choose a saved template to apply to this table
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-3">
                  {savedTemplates.map((template) => (
                    <Card
                      key={template.id}
                      className="p-4 border-[#E5E9F0] hover:border-[#D0DFFF] cursor-pointer transition-all hover:shadow-md"
                      onClick={() => handleApplyTemplate(template)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-sm font-bold text-[#111827] mb-1">
                            {template.name}
                          </h3>
                          <p className="text-xs text-[#6B7280]">
                            {template.description}
                          </p>
                        </div>
                        <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF]">
                          {template.steps.length} steps
                        </Badge>
                      </div>

                      <div className="space-y-1.5">
                        {template.steps.slice(0, 3).map((step, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-[#6B7280]">
                            <div className="w-4 h-4 rounded-full bg-[#F9FAFB] flex items-center justify-center flex-shrink-0">
                              <span className="text-[10px] font-semibold text-[#8B5CF6]">{index + 1}</span>
                            </div>
                            <span>{step.instruction}</span>
                          </div>
                        ))}
                        {template.steps.length > 3 && (
                          <div className="text-xs text-[#9CA3AF] pl-6">
                            +{template.steps.length - 3} more...
                          </div>
                        )}
                      </div>

                      <div className="mt-3 pt-3 border-t border-[#E5E9F0] flex items-center gap-4 text-xs text-[#9CA3AF]">
                        <div>
                          Applied to {template.appliedTo.length} table{template.appliedTo.length !== 1 ? 's' : ''}
                        </div>
                        <div className="w-px h-3 bg-[#E5E9F0]" />
                        <div>
                          {template.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-[#E5E9F0] flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={() => setShowApplyTemplateDialog(false)}
                  className="text-[#6B7280]"
                >
                  Start Fresh Instead
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowApplyTemplateDialog(false)}
                >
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
