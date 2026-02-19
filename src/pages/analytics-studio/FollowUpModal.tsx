import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Send, Sparkles, TrendingUp, Filter, Layers } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useState } from 'react';

interface FollowUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  resultTitle: string;
  onAskFollowup: (question: string) => void;
}

export function FollowUpModal({
  isOpen,
  onClose,
  resultTitle,
  onAskFollowup
}: FollowUpModalProps) {
  const [customQuestion, setCustomQuestion] = useState('');

  const suggestedFollowups = [
    {
      question: 'Show me a breakdown by category',
      icon: Layers,
      description: 'Analyze data across different categories'
    },
    {
      question: 'What are the top 10 items?',
      icon: TrendingUp,
      description: 'Identify highest performing items'
    },
    {
      question: 'Filter out values below average',
      icon: Filter,
      description: 'Focus on above-average performers'
    },
    {
      question: 'Compare this to last quarter',
      icon: TrendingUp,
      description: 'Historical comparison analysis'
    },
  ];

  const handleAskFollowup = (question: string) => {
    onAskFollowup(question);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E5E9F0] bg-gradient-to-r from-[#F9FAFB] to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">Ask Follow-up Question</h2>
                    <p className="text-sm text-[#6B7280]">About: {resultTitle}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                >
                  <X className="w-5 h-5 text-[#6B7280]" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Custom Question Input */}
              <div className="mb-6">
                <label className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3 block">
                  Ask Your Question
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-[#E5E9F0] rounded-xl hover:border-[#D0DFFF] focus-within:border-[#8B5CF6] transition-colors">
                  <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                  <input
                    type="text"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && customQuestion.trim() && handleAskFollowup(customQuestion)}
                    placeholder="e.g., Show me monthly trends for this data..."
                    className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                    autoFocus
                  />
                  <Button
                    onClick={() => customQuestion.trim() && handleAskFollowup(customQuestion)}
                    disabled={!customQuestion.trim()}
                    size="sm"
                    className="h-8 px-3 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#8B5CF6] text-white"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              {/* Suggested Follow-ups */}
              <div>
                <label className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3 block">
                  Suggested Questions
                </label>
                <div className="space-y-2">
                  {suggestedFollowups.map((followup, index) => {
                    const Icon = followup.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => handleAskFollowup(followup.question)}
                        className="w-full p-4 rounded-xl border-2 border-[#E5E9F0] hover:border-[#8B5CF6] hover:bg-[#FAF5FF] bg-white transition-all text-left group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#F3F5F9] group-hover:bg-[#8B5CF6] flex items-center justify-center flex-shrink-0 transition-colors">
                            <Icon className="w-5 h-5 text-[#6B7280] group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-[#111827] mb-1 flex items-center gap-2">
                              {followup.question}
                              <Send className="w-3.5 h-3.5 text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-xs text-[#6B7280]">
                              {followup.description}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#E5E9F0] bg-[#F9FAFB]">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <Sparkles className="w-4 h-4" />
                <span>AI will analyze your follow-up question and generate new insights</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
