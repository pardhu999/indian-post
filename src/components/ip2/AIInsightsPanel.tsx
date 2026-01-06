import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Sparkles, TrendingUp, TrendingDown, AlertCircle, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Insight {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'warning';
  title: string;
  description: string;
  metric?: string;
  change?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface AIInsightsPanelProps {
  insights: Insight[];
}

export function AIInsightsPanel({ insights }: AIInsightsPanelProps) {
  const [dismissedInsights, setDismissedInsights] = useState<string[]>([]);

  const visibleInsights = insights.filter(
    (insight) => !dismissedInsights.includes(insight.id)
  );

  const handleDismiss = (id: string) => {
    setDismissedInsights([...dismissedInsights, id]);
  };

  const getInsightStyle = (type: string) => {
    switch (type) {
      case 'positive':
        return {
          bg: 'from-green-50 to-emerald-50',
          border: 'border-green-200',
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          textColor: 'text-green-900',
        };
      case 'negative':
        return {
          bg: 'from-red-50 to-rose-50',
          border: 'border-red-200',
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          textColor: 'text-red-900',
        };
      case 'warning':
        return {
          bg: 'from-amber-50 to-yellow-50',
          border: 'border-amber-200',
          iconBg: 'bg-amber-100',
          iconColor: 'text-amber-600',
          textColor: 'text-amber-900',
        };
      default:
        return {
          bg: 'from-purple-50 to-blue-50',
          border: 'border-purple-200',
          iconBg: 'bg-purple-100',
          iconColor: 'text-purple-600',
          textColor: 'text-purple-900',
        };
    }
  };

  if (visibleInsights.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-[#C21807]" />
        <h3 className="font-medium text-[#1A1A1A]">AI Insights</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <AnimatePresence>
          {visibleInsights.map((insight) => {
            const style = getInsightStyle(insight.type);
            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`p-4 bg-gradient-to-br ${style.bg} border ${style.border}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg ${style.iconBg} flex items-center justify-center flex-shrink-0`}>
                      {insight.type === 'positive' && (
                        <TrendingUp className={`w-5 h-5 ${style.iconColor}`} />
                      )}
                      {insight.type === 'negative' && (
                        <TrendingDown className={`w-5 h-5 ${style.iconColor}`} />
                      )}
                      {insight.type === 'warning' && (
                        <AlertCircle className={`w-5 h-5 ${style.iconColor}`} />
                      )}
                      {insight.type === 'neutral' && (
                        <Sparkles className={`w-5 h-5 ${style.iconColor}`} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className={`font-medium ${style.textColor}`}>
                          {insight.title}
                        </h4>
                        <button
                          onClick={() => handleDismiss(insight.id)}
                          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <p className={`text-sm ${style.textColor} opacity-90 mb-3`}>
                        {insight.description}
                      </p>

                      {insight.metric && (
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`text-2xl font-bold ${style.textColor}`}>
                            {insight.metric}
                          </span>
                          {insight.change !== undefined && (
                            <span className={`text-sm font-medium ${style.textColor}`}>
                              {insight.change > 0 ? '+' : ''}
                              {insight.change}%
                            </span>
                          )}
                        </div>
                      )}

                      {insight.action && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={insight.action.onClick}
                          className={`${style.textColor} border-current hover:bg-white/50`}
                        >
                          {insight.action.label}
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
