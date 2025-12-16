import { motion } from 'motion/react';
import { Brain, Zap, Network, Sparkles, Bot, Cpu } from 'lucide-react';

export function AIAgentLoadingScreen() {
  // Neural network nodes
  const nodes = [
    { id: 1, x: 20, y: 30, delay: 0 },
    { id: 2, x: 40, y: 15, delay: 0.2 },
    { id: 3, x: 40, y: 45, delay: 0.4 },
    { id: 4, x: 60, y: 20, delay: 0.6 },
    { id: 5, x: 60, y: 40, delay: 0.8 },
    { id: 6, x: 80, y: 30, delay: 1.0 },
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: 4 },
    { from: 3, to: 5 },
    { from: 4, to: 6 },
    { from: 5, to: 6 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1B34] via-[#1A1F3A] to-[#0B1B34] flex items-center justify-center relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #C21807 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Floating Neural Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#F5C518] rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative z-10 max-w-4xl w-full px-8">
        {/* Main Content */}
        <div className="text-center mb-12">
          {/* Animated Brain Icon */}
          <motion.div
            className="mx-auto mb-8 relative w-32 h-32"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Pulsing Outer Ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#C21807] to-[#F5C518] opacity-20"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            
            {/* Inner Brain Container */}
            <motion.div
              className="absolute inset-4 rounded-full bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(194, 24, 7, 0.3)',
                  '0 0 60px rgba(194, 24, 7, 0.8)',
                  '0 0 20px rgba(194, 24, 7, 0.3)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Brain className="w-12 h-12 text-white" />
            </motion.div>

            {/* Orbiting AI Icons */}
            {[Bot, Sparkles, Zap, Network].map((Icon, index) => {
              const angle = (index / 4) * 360;
              const radius = 60;
              
              return (
                <motion.div
                  key={index}
                  className="absolute"
                  initial={{
                    x: Math.cos((angle * Math.PI) / 180) * radius,
                    y: Math.sin((angle * Math.PI) / 180) * radius,
                  }}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: index * 0.2,
                  }}
                  style={{
                    left: '50%',
                    top: '50%',
                    marginLeft: '-10px',
                    marginTop: '-10px',
                  }}
                >
                  <motion.div
                    className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex items-center justify-center"
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: -360,
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <Icon className="w-4 h-4 text-[#F5C518]" />
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-semibold text-white mb-3">
              AI Agent Studio
            </h2>
            <div className="flex items-center justify-center gap-2 text-[#F5C518] mb-2">
              <Cpu className="w-5 h-5 animate-pulse" />
              <p className="text-xl">AI Intelligence Initializing...</p>
            </div>
            <p className="text-[#A0AEC0] text-sm">Neural networks are learning and adapting</p>
          </motion.div>
        </div>

        {/* Neural Network Visualization */}
        <motion.div
          className="relative h-64 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <svg className="w-full h-full" viewBox="0 0 100 60">
            {/* Draw connections first */}
            {connections.map((conn, index) => {
              const fromNode = nodes.find(n => n.id === conn.from)!;
              const toNode = nodes.find(n => n.id === conn.to)!;
              
              return (
                <motion.line
                  key={`conn-${index}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="url(#lineGradient)"
                  strokeWidth="0.3"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: 1, 
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    pathLength: { duration: 1, delay: index * 0.1 },
                    opacity: {
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.1,
                    },
                  }}
                />
              );
            })}

            {/* Define gradient */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C21807" />
                <stop offset="50%" stopColor="#F5C518" />
                <stop offset="100%" stopColor="#C21807" />
              </linearGradient>
            </defs>

            {/* Draw nodes */}
            {nodes.map((node) => (
              <motion.g key={node.id}>
                {/* Pulsing outer circle */}
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="0"
                  fill="#F5C518"
                  opacity="0.3"
                  animate={{
                    r: [0, 3, 0],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: node.delay,
                  }}
                />
                
                {/* Main node */}
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="1.5"
                  fill="#F5C518"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: node.delay,
                  }}
                />
              </motion.g>
            ))}
          </svg>

          {/* Data Flow Indicators */}
          {connections.slice(0, 3).map((conn, index) => {
            const fromNode = nodes.find(n => n.id === conn.from)!;
            const toNode = nodes.find(n => n.id === conn.to)!;
            
            return (
              <motion.div
                key={`flow-${index}`}
                className="absolute w-2 h-2 bg-[#F5C518] rounded-full"
                style={{
                  left: `${fromNode.x}%`,
                  top: `${fromNode.y}%`,
                }}
                animate={{
                  left: [`${fromNode.x}%`, `${toNode.x}%`],
                  top: [`${fromNode.y}%`, `${toNode.y}%`],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.5,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </motion.div>

        {/* AI Activity Status */}
        <motion.div
          className="space-y-3 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {[
            { text: 'Training neural networks', icon: Brain, progress: 75 },
            { text: 'Analyzing patterns', icon: Network, progress: 60 },
            { text: 'Optimizing algorithms', icon: Zap, progress: 85 },
            { text: 'Building agent intelligence', icon: Bot, progress: 50 },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                className="bg-[#1E3A5F]/30 backdrop-blur-sm rounded-lg p-4 border border-[#2E4A6F]"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-[#F5C518]" />
                    <span className="text-sm text-white">{item.text}</span>
                  </div>
                  <motion.span
                    className="text-xs text-[#F5C518]"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {item.progress}%
                  </motion.span>
                </div>
                <div className="h-1 bg-[#0B1B34] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#C21807] to-[#F5C518]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${item.progress}%` }}
                    transition={{
                      duration: 1.5,
                      delay: 0.8 + index * 0.1,
                      ease: 'easeOut',
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Status */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E3A5F]/50 backdrop-blur-sm rounded-full border border-[#F5C518]/30">
            <motion.div
              className="w-2 h-2 bg-[#F5C518] rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            />
            <span className="text-sm text-white">AI agents are thinking and processing...</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Particle Stream */}
      <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 20">
          <motion.path
            d="M0,10 Q25,5 50,10 T100,10"
            stroke="#F5C518"
            strokeWidth="0.2"
            fill="none"
            opacity="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </svg>
      </div>
    </div>
  );
}
