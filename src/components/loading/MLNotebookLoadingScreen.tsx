import { motion } from 'motion/react';
import { Code2, Terminal, Database, Cpu, BarChart3, FileCode, Zap, Activity } from 'lucide-react';

export function MLNotebookLoadingScreen() {
  // Code lines that appear to be "typing"
  const codeLines = [
    'import numpy as np',
    'import pandas as pd',
    'from sklearn.model_selection import train_test_split',
    'model = RandomForestClassifier()',
    'model.fit(X_train, y_train)',
  ];

  // Data pipeline stages
  const pipelineStages = [
    { label: 'Data Loading', icon: Database, color: '#1976D2' },
    { label: 'Preprocessing', icon: FileCode, color: '#7B1FA2' },
    { label: 'Training', icon: Cpu, color: '#C21807' },
    { label: 'Evaluation', icon: BarChart3, color: '#F5C518' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1B34] via-[#1A2545] to-[#0B1B34] flex items-center justify-center relative overflow-hidden">
      {/* Animated Code Background */}
      <div className="absolute inset-0 opacity-5 font-mono text-xs text-[#F5C518] overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute whitespace-nowrap"
            initial={{ x: '100%', y: i * 40 }}
            animate={{ x: '-100%' }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 5,
            }}
          >
            {codeLines[Math.floor(Math.random() * codeLines.length)]}
          </motion.div>
        ))}
      </div>

      {/* Matrix-style Falling Code */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`matrix-${i}`}
          className="absolute text-[#2E7D32] font-mono text-sm opacity-20"
          style={{ left: `${(i + 1) * 6}%` }}
          initial={{ y: -100 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'linear',
          }}
        >
          {Math.random().toString(36).substring(7)}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-5xl w-full px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          {/* Main Terminal Icon */}
          <motion.div
            className="mx-auto mb-8 relative w-40 h-40"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Outer Rings */}
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="absolute inset-0 rounded-2xl border-2 border-[#F5C518]"
                initial={{ scale: 1, opacity: 0.3 }}
                animate={{
                  scale: [1, 1.2 + index * 0.1, 1],
                  opacity: [0.3, 0.1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
              />
            ))}

            {/* Terminal Box */}
            <motion.div
              className="absolute inset-6 rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#0B1B34] border-2 border-[#F5C518] flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(245, 197, 24, 0.3)',
                  '0 0 40px rgba(245, 197, 24, 0.6)',
                  '0 0 20px rgba(245, 197, 24, 0.3)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Terminal className="w-16 h-16 text-[#F5C518]" />
            </motion.div>

            {/* Corner Brackets Animation */}
            <motion.div
              className="absolute -top-2 -left-2 text-[#C21807] text-3xl font-bold"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {'<'}
            </motion.div>
            <motion.div
              className="absolute -top-2 -right-2 text-[#C21807] text-3xl font-bold"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            >
              {'>'}
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-2 text-[#C21807] text-3xl font-bold"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
            >
              {'<'}
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -right-2 text-[#C21807] text-3xl font-bold"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
            >
              {'>'}
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-semibold text-white mb-3">
              ML Notebook
            </h2>
            <div className="flex items-center justify-center gap-2 text-[#F5C518] mb-2">
              <Code2 className="w-5 h-5 animate-pulse" />
              <p className="text-xl">Machine Learning Environment Starting...</p>
            </div>
            <p className="text-[#A0AEC0] text-sm">Jupyter kernel is processing and computing</p>
          </motion.div>
        </div>

        {/* Code Terminal Simulation */}
        <motion.div
          className="bg-[#0B1B34] rounded-xl border-2 border-[#2E4A6F] p-6 mb-8 font-mono text-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#2E4A6F]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <span className="text-[#5C5F62] text-xs ml-2">notebook.ipynb</span>
          </div>

          {/* Typing Code Animation */}
          <div className="space-y-2">
            {codeLines.map((line, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.3 }}
              >
                <span className="text-[#5C5F62] select-none">[{index + 1}]:</span>
                <motion.span
                  className="text-[#2E7D32]"
                  initial={{ width: 0 }}
                  animate={{ width: 'auto' }}
                  transition={{
                    delay: 0.7 + index * 0.3,
                    duration: 0.5,
                  }}
                >
                  {line}
                </motion.span>
              </motion.div>
            ))}
            
            {/* Blinking Cursor */}
            <motion.div
              className="flex items-start gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
            >
              <span className="text-[#5C5F62]">[6]:</span>
              <motion.span
                className="inline-block w-2 h-4 bg-[#F5C518]"
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* ML Pipeline Stages */}
        <motion.div
          className="grid grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {pipelineStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={index}
                className="relative"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 + index * 0.15 }}
              >
                <div className="bg-[#1E3A5F]/50 backdrop-blur-sm rounded-lg p-4 border border-[#2E4A6F] text-center">
                  <motion.div
                    className="w-12 h-12 mx-auto mb-3 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stage.color}20` }}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stage.color }} />
                  </motion.div>
                  <p className="text-sm text-white mb-2">{stage.label}</p>
                  
                  {/* Progress Indicator */}
                  <motion.div
                    className="h-1 bg-[#0B1B34] rounded-full overflow-hidden"
                  >
                    <motion.div
                      className="h-full"
                      style={{ backgroundColor: stage.color }}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: 2,
                        delay: 1.2 + index * 0.15,
                        ease: 'easeInOut',
                      }}
                    />
                  </motion.div>
                </div>

                {/* Connection Arrow */}
                {index < pipelineStages.length - 1 && (
                  <motion.div
                    className="absolute top-1/2 -right-2 transform -translate-y-1/2 z-10"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3 + index * 0.15 }}
                  >
                    <Zap className="w-4 h-4 text-[#F5C518]" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* System Status */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          {[
            { label: 'CPU Usage', value: '78%', icon: Cpu, color: '#C21807' },
            { label: 'Memory', value: '4.2 GB', icon: Database, color: '#1976D2' },
            { label: 'Processing', value: 'Active', icon: Activity, color: '#2E7D32' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="bg-[#1E3A5F]/30 backdrop-blur-sm rounded-lg p-4 border border-[#2E4A6F]"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.6 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#A0AEC0]">{stat.label}</span>
                  <Icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
                <motion.div
                  className="text-2xl font-bold text-white"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                >
                  {stat.value}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Status Message */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#1E3A5F]/50 backdrop-blur-sm rounded-full border border-[#F5C518]/30">
            <motion.div
              className="flex gap-1"
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <div className="w-1.5 h-1.5 bg-[#F5C518] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#F5C518] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#F5C518] rounded-full" />
            </motion.div>
            <span className="text-sm text-white">Machine learning environment is computing...</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Data Flow Visualization */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 200 30">
          {[...Array(5)].map((_, i) => (
            <motion.rect
              key={i}
              x={i * 40}
              y="10"
              width="30"
              height="10"
              fill="#F5C518"
              rx="2"
              initial={{ x: -30, opacity: 0 }}
              animate={{
                x: [i * 40, 200],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'linear',
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
