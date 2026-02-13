import { motion } from 'motion/react';
import { 
  Sparkles, 
  Database, 
  ArrowRight,
  Zap,
  LineChart,
  Code2,
  MessageSquare,
  Layers
} from 'lucide-react';
import { Button } from '../../components/ui/button';

interface ModeSelectionProps {
  onSelectMode: (mode: 'quick' | 'modeling') => void;
}

export function ModeSelection({ onSelectMode }: ModeSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAFBFC] via-[#F0F4FF] to-[#FAFBFC] relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0052FF 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '48px 48px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        {/* Flowing Data Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#0052FF] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#0041CC] mb-6 shadow-lg shadow-blue-500/20">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#111827] mb-3">
            Analytics Studio
          </h1>
          <p className="text-lg text-[#6B7280] max-w-2xl">
            Choose your analytics experience — instant insights or comprehensive modeling
          </p>
        </motion.div>

        {/* Mode Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl w-full">
          {/* Quick Insights Mode */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group"
          >
            <div className="relative bg-white rounded-2xl border-2 border-[#E5E9F0] hover:border-[#0052FF] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/10">
              {/* Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0052FF] to-[#00A3FF]" />
              
              <div className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>

                {/* Title & Badge */}
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-[#111827]">
                    Quick Insights
                  </h2>
                  <span className="px-2.5 py-1 bg-[#D1FAE5] text-[#065F46] text-xs font-semibold rounded-lg">
                    FASTEST
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#6B7280] mb-6 leading-relaxed">
                  Conversational analytics powered by AI. Ask questions in natural language and get instant visualizations and insights.
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-3 h-3 text-[#0052FF]" />
                    </div>
                    <span>Natural language queries</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                      <Zap className="w-3 h-3 text-[#0052FF]" />
                    </div>
                    <span>Instant chart generation</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#F0F4FF] flex items-center justify-center flex-shrink-0">
                      <LineChart className="w-3 h-3 text-[#0052FF]" />
                    </div>
                    <span>Auto-detected insights</span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  onClick={() => onSelectMode('quick')}
                  className="w-full h-12 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all"
                >
                  Start Quick Analysis
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                {/* Use Case */}
                <p className="text-xs text-[#9CA3AF] mt-4 text-center">
                  Perfect for ad-hoc questions and executive dashboards
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br from-[#0052FF] to-[#00A3FF] rounded-full opacity-5 group-hover:opacity-10 transition-opacity" />
            </div>
          </motion.div>

          {/* Modeling Studio Mode */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group"
          >
            <div className="relative bg-white rounded-2xl border-2 border-[#E5E9F0] hover:border-[#8B5CF6] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-500/10">
              {/* Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA]" />
              
              <div className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                  <Layers className="w-7 h-7 text-white" />
                </div>

                {/* Title & Badge */}
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-2xl font-bold text-[#111827]">
                    Modeling Studio
                  </h2>
                  <span className="px-2.5 py-1 bg-[#EDE9FE] text-[#5B21B6] text-xs font-semibold rounded-lg">
                    ADVANCED
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#6B7280] mb-6 leading-relaxed">
                  Professional data modeling environment with SQL, transformations, and visual canvas for building production dashboards.
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#FAF5FF] flex items-center justify-center flex-shrink-0">
                      <Code2 className="w-3 h-3 text-[#8B5CF6]" />
                    </div>
                    <span>SQL query builder & editor</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#FAF5FF] flex items-center justify-center flex-shrink-0">
                      <Database className="w-3 h-3 text-[#8B5CF6]" />
                    </div>
                    <span>Data transformations & joins</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#374151]">
                    <div className="w-5 h-5 rounded-full bg-[#FAF5FF] flex items-center justify-center flex-shrink-0">
                      <LineChart className="w-3 h-3 text-[#8B5CF6]" />
                    </div>
                    <span>Drag-and-drop chart builder</span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  onClick={() => onSelectMode('modeling')}
                  className="w-full h-12 bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] hover:from-[#7C3AED] hover:to-[#9333EA] text-white font-semibold shadow-lg shadow-purple-500/30 group-hover:shadow-xl group-hover:shadow-purple-500/40 transition-all"
                >
                  Open Modeling Studio
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>

                {/* Use Case */}
                <p className="text-xs text-[#9CA3AF] mt-4 text-center">
                  Perfect for data teams and complex analytical workflows
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] rounded-full opacity-5 group-hover:opacity-10 transition-opacity" />
            </div>
          </motion.div>
        </div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-[#9CA3AF]">
            You can switch between modes anytime • All data sources are shared
          </p>
        </motion.div>

        {/* Bottom Decorative Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-3 gap-8 mt-12 max-w-2xl w-full"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-[#111827] mb-1">47</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Data Sources</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#111827] mb-1">2.4M</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Records Ready</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#111827] mb-1">&lt;12ms</div>
            <div className="text-xs text-[#9CA3AF] uppercase tracking-wider">Avg Query Time</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}