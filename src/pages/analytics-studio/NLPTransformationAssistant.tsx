import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Send,
  Undo,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Info,
  ChevronRight,
  GripVertical,
  X,
  Play
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface Transformation {
  id: string;
  instruction: string;
  interpretation: string;
  type: 'filter' | 'rename' | 'remove' | 'aggregate' | 'derived';
  confidence: number;
  status: 'pending' | 'applied' | 'previewing';
  preview?: {
    before: any;
    after: any;
    rowsAffected: number;
  };
}

export function NLPTransformationAssistant() {
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transformations, setTransformations] = useState<Transformation[]>([
    {
      id: '1',
      instruction: 'Remove revenue column',
      interpretation: 'DROP COLUMN revenue',
      type: 'remove',
      confidence: 98,
      status: 'applied',
      preview: {
        before: { columns: 8, rows: 456000 },
        after: { columns: 7, rows: 456000 },
        rowsAffected: 0
      }
    },
    {
      id: '2',
      instruction: 'Rename city to Location',
      interpretation: 'RENAME COLUMN city → Location',
      type: 'rename',
      confidence: 95,
      status: 'applied',
      preview: {
        before: { columnName: 'city' },
        after: { columnName: 'Location' },
        rowsAffected: 0
      }
    }
  ]);

  const [suggestions] = useState([
    'Filter rows where status = "completed"',
    'Group by region and sum sales',
    'Calculate average transaction amount',
    'Remove null values from city column',
  ]);

  const handleSendInstruction = () => {
    if (!inputValue.trim()) return;

    setIsProcessing(true);

    // Simulate AI processing
    setTimeout(() => {
      const newTransformation: Transformation = {
        id: Date.now().toString(),
        instruction: inputValue,
        interpretation: generateInterpretation(inputValue),
        type: detectType(inputValue),
        confidence: Math.floor(Math.random() * 15) + 85,
        status: 'previewing',
        preview: {
          before: { rows: 456000 },
          after: { rows: 412000 },
          rowsAffected: 44000
        }
      };

      setTransformations(prev => [...prev, newTransformation]);
      setInputValue('');
      setIsProcessing(false);
    }, 1500);
  };

  const generateInterpretation = (instruction: string): string => {
    if (instruction.toLowerCase().includes('filter')) {
      return 'FILTER WHERE condition = true';
    }
    if (instruction.toLowerCase().includes('group')) {
      return 'GROUP BY column_name AGGREGATE SUM(value)';
    }
    if (instruction.toLowerCase().includes('remove')) {
      return 'DROP COLUMN column_name';
    }
    return 'TRANSFORM DATA';
  };

  const detectType = (instruction: string): Transformation['type'] => {
    if (instruction.toLowerCase().includes('filter')) return 'filter';
    if (instruction.toLowerCase().includes('rename')) return 'rename';
    if (instruction.toLowerCase().includes('remove') || instruction.toLowerCase().includes('drop')) return 'remove';
    if (instruction.toLowerCase().includes('group') || instruction.toLowerCase().includes('aggregate')) return 'aggregate';
    return 'derived';
  };

  const handleApply = (id: string) => {
    setTransformations(prev =>
      prev.map(t => t.id === id ? { ...t, status: 'applied' as const } : t)
    );
  };

  const handleUndo = (id: string) => {
    setTransformations(prev => prev.filter(t => t.id !== id));
  };

  const getTypeColor = (type: Transformation['type']) => {
    switch (type) {
      case 'filter': return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
      case 'rename': return { bg: '#DBEAFE', text: '#1E40AF', border: '#BFDBFE' };
      case 'remove': return { bg: '#FEE2E2', text: '#991B1B', border: '#FECACA' };
      case 'aggregate': return { bg: '#F3E8FF', text: '#6B21A8', border: '#E9D5FF' };
      case 'derived': return { bg: '#D1FAE5', text: '#065F46', border: '#A7F3D0' };
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return { bg: '#D1FAE5', text: '#065F46', border: '#A7F3D0' };
    if (confidence >= 75) return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
    return { bg: '#FEE2E2', text: '#991B1B', border: '#FECACA' };
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-5 border-b border-[#E5E9F0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#111827]">AI Transformation Assistant</h3>
            <p className="text-xs text-[#9CA3AF]">Describe your transformation in plain English</p>
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 border-b border-[#E5E9F0]">
        {/* Quick Suggestions */}
        {transformations.length === 0 && (
          <div className="mb-3">
            <div className="text-xs text-[#9CA3AF] font-medium mb-2">Try these:</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(suggestion)}
                  className="px-2.5 py-1.5 bg-[#F3F5F9] hover:bg-[#F0F4FF] hover:text-[#0052FF] rounded-lg text-xs text-[#6B7280] transition-colors border border-transparent hover:border-[#D0DFFF]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Field */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-[#F9FAFB] border border-[#E5E9F0] rounded-lg hover:border-[#D0DFFF] focus-within:border-[#0052FF] transition-colors">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendInstruction()}
            placeholder="e.g., Remove revenue column"
            className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
            disabled={isProcessing}
          />
          <Button
            onClick={handleSendInstruction}
            disabled={!inputValue.trim() || isProcessing}
            size="sm"
            className="h-8 px-3 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white font-semibold shadow-lg shadow-purple-500/30 disabled:opacity-40"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-3.5 h-3.5 mr-1.5" />
                Apply
              </>
            )}
          </Button>
        </div>

        {/* Info Banner */}
        <div className="mt-3 flex items-start gap-2 p-2.5 bg-[#F0F4FF] rounded-lg border border-[#D0DFFF]">
          <Info className="w-3.5 h-3.5 text-[#0052FF] flex-shrink-0 mt-0.5" />
          <p className="text-xs text-[#374151] leading-relaxed">
            Describe transformations naturally. AI will interpret and show you the changes before applying.
          </p>
        </div>
      </div>

      {/* Transformation Pipeline */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
            Transformation Pipeline ({transformations.length})
          </div>
          {transformations.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-[#6B7280]"
            >
              <RotateCcw className="w-3 h-3 mr-1.5" />
              Clear All
            </Button>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {transformations.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F3F5F9] to-[#E5E9F0] flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-[#9CA3AF]" />
              </div>
              <p className="text-sm text-[#6B7280] font-medium mb-1">No transformations yet</p>
              <p className="text-xs text-[#9CA3AF]">Start by describing a transformation above</p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {transformations.map((transformation, index) => {
                const typeColor = getTypeColor(transformation.type);
                const confidenceColor = getConfidenceColor(transformation.confidence);

                return (
                  <motion.div
                    key={transformation.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className={`overflow-hidden ${
                      transformation.status === 'applied'
                        ? 'border-[#D1FAE5] bg-[#F0FDF4]'
                        : transformation.status === 'previewing'
                        ? 'border-[#FEF3C7] bg-[#FFFBEB]'
                        : 'border-[#E5E9F0]'
                    }`}>
                      {/* Header */}
                      <div className="p-3 border-b border-[#E5E9F0] bg-white">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <GripVertical className="w-4 h-4 text-[#D1D5DB] flex-shrink-0 cursor-grab" />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold text-[#111827] mb-1">
                                {transformation.instruction}
                              </div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge
                                  style={{
                                    backgroundColor: typeColor.bg,
                                    color: typeColor.text,
                                    borderColor: typeColor.border
                                  }}
                                  className="text-[10px]"
                                >
                                  {transformation.type}
                                </Badge>
                                <Badge
                                  style={{
                                    backgroundColor: confidenceColor.bg,
                                    color: confidenceColor.text,
                                    borderColor: confidenceColor.border
                                  }}
                                  className="text-[10px]"
                                >
                                  <TrendingUp className="w-3 h-3 mr-1" />
                                  {transformation.confidence}% confidence
                                </Badge>
                                {transformation.status === 'applied' && (
                                  <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0] text-[10px]">
                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                    Applied
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleUndo(transformation.id)}
                            className="p-1 rounded hover:bg-[#F3F5F9] transition-colors"
                          >
                            <X className="w-4 h-4 text-[#9CA3AF]" />
                          </button>
                        </div>
                      </div>

                      {/* Interpretation */}
                      <div className="p-3 bg-[#FAFBFC]">
                        <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2">
                          Interpreted as:
                        </div>
                        <code className="block px-3 py-2 bg-[#111827] text-[#10B981] rounded font-mono text-xs">
                          {transformation.interpretation}
                        </code>
                      </div>

                      {/* Preview Diff */}
                      {transformation.preview && transformation.status === 'previewing' && (
                        <div className="p-3 border-t border-[#E5E9F0] bg-white">
                          <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <AlertTriangle className="w-3 h-3 text-[#F59E0B]" />
                            Preview Changes
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-2 bg-[#FEE2E2] rounded border border-[#FECACA]">
                              <span className="text-xs text-[#991B1B]">Before</span>
                              <span className="text-xs font-semibold text-[#991B1B]">
                                {transformation.preview.before.rows?.toLocaleString()} rows
                              </span>
                            </div>
                            <div className="flex items-center justify-center">
                              <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                            </div>
                            <div className="flex items-center justify-between p-2 bg-[#D1FAE5] rounded border border-[#A7F3D0]">
                              <span className="text-xs text-[#065F46]">After</span>
                              <span className="text-xs font-semibold text-[#065F46]">
                                {transformation.preview.after.rows?.toLocaleString()} rows
                              </span>
                            </div>
                          </div>
                          {transformation.preview.rowsAffected > 0 && (
                            <div className="mt-2 p-2 bg-[#FEF3C7] rounded border border-[#FDE68A] flex items-center gap-2">
                              <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B]" />
                              <span className="text-xs text-[#92400E]">
                                {transformation.preview.rowsAffected.toLocaleString()} rows will be affected
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Actions */}
                      {transformation.status === 'previewing' && (
                        <div className="p-3 border-t border-[#E5E9F0] bg-white flex items-center gap-2">
                          <Button
                            onClick={() => handleApply(transformation.id)}
                            size="sm"
                            className="flex-1 h-8 bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white font-semibold shadow-lg shadow-green-500/30"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                            Apply Changes
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 px-3"
                          >
                            <Undo className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      )}
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      {transformations.some(t => t.status === 'applied') && (
        <div className="p-4 border-t border-[#E5E9F0] bg-[#FAFBFC]">
          <Button
            className="w-full h-10 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30"
          >
            <Play className="w-4 h-4 mr-2" />
            Run Pipeline ({transformations.filter(t => t.status === 'applied').length} steps)
          </Button>
        </div>
      )}
    </div>
  );
}
