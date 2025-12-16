import { motion } from 'motion/react';
import { Code2, Database, Brain, Sparkles, Cpu, Terminal } from 'lucide-react';

interface LoadingScreenProps {
  module?: string;
}

const getLoadingSteps = (module: string): string[] => {
  const stepSets: Record<string, string[]> = {
    'ML Notebook': [
      'Loading Jupyter kernel...',
      'Initializing Python environment...',
      'Setting up ML libraries...',
      'Preparing workspace...',
    ],
    'AI Agent Studio': [
      'Initializing AI framework...',
      'Loading agent templates...',
      'Setting up training pipeline...',
      'Preparing studio environment...',
    ],
    'App Builder Studio': [
      'Loading development tools...',
      'Initializing code editor...',
      'Setting up build pipeline...',
      'Preparing preview server...',
    ],
  };
  return stepSets[module] || stepSets['ML Notebook'];
};

export function LoadingScreen({ module = 'ML Notebook' }: LoadingScreenProps) {
  // Different icon sets based on module
  const iconSets: Record<string, Array<{ Icon: any; delay: number; color: string }>> = {
    'ML Notebook': [
      { Icon: Code2, delay: 0, color: '#C21807' },
      { Icon: Terminal, delay: 0.1, color: '#1976D2' },
      { Icon: Brain, delay: 0.2, color: '#7B1FA2' },
      { Icon: Cpu, delay: 0.3, color: '#F5C518' },
      { Icon: Database, delay: 0.4, color: '#2E7D32' },
    ],
    'AI Agent Studio': [
      { Icon: Brain, delay: 0, color: '#C21807' },
      { Icon: Sparkles, delay: 0.1, color: '#1976D2' },
      { Icon: Cpu, delay: 0.2, color: '#7B1FA2' },
      { Icon: Code2, delay: 0.3, color: '#F5C518' },
      { Icon: Database, delay: 0.4, color: '#2E7D32' },
    ],
    'App Builder Studio': [
      { Icon: Code2, delay: 0, color: '#C21807' },
      { Icon: Database, delay: 0.1, color: '#1976D2' },
      { Icon: Cpu, delay: 0.2, color: '#7B1FA2' },
      { Icon: Terminal, delay: 0.3, color: '#F5C518' },
      { Icon: Sparkles, delay: 0.4, color: '#2E7D32' },
    ],
  };

  const icons = iconSets[module] || iconSets['ML Notebook'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1B34] via-[#1A2A44] to-[#0B1B34] flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#C21807 1px, transparent 1px), linear-gradient(90deg, #C21807 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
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
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative z-10 text-center">
        {/* Logo with Pulse */}
        <motion.div
          className="mx-auto mb-8 relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center relative"
            animate={{
              boxShadow: [
                '0 0 20px rgba(194, 24, 7, 0.3)',
                '0 0 40px rgba(194, 24, 7, 0.6)',
                '0 0 20px rgba(194, 24, 7, 0.3)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <span className="text-white font-bold text-3xl">IP²</span>
          </motion.div>

          {/* Orbiting Icons */}
          {icons.map(({ Icon, delay, color }, index) => {
            const angle = (index / icons.length) * 360;
            const radius = 80;
            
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
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                  delay,
                }}
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: '-12px',
                  marginTop: '-12px',
                }}
              >
                <motion.div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${color}20` }}
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: -360,
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          <h2 className="text-3xl font-semibold text-white mb-2">
            Loading {module}
          </h2>
          <div className="flex items-center justify-center gap-2 text-[#F5C518]">
            <Sparkles className="w-5 h-5" />
            <p className="text-lg">Initializing AI Environment...</p>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="w-80 mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="h-1.5 bg-[#1E3A5F] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C21807] via-[#F5C518] to-[#C21807]"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </div>
        </motion.div>

        {/* Loading Steps */}
        <motion.div
          className="mt-8 space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {getLoadingSteps(module).map((step, index) => (
            <motion.div
              key={step}
              className="text-sm text-[#A0AEC0]"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.8 + index * 0.2,
                duration: 0.3,
              }}
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                {step}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>

        {/* Spinner */}
        <motion.div
          className="mt-8 w-12 h-12 mx-auto"
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="w-full h-full border-4 border-[#1E3A5F] border-t-[#F5C518] rounded-full" />
        </motion.div>
      </div>

      {/* Bottom Wave Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <motion.svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0"
          initial={{ x: 0 }}
          animate={{ x: [0, -1440, 0] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            fill="rgba(194, 24, 7, 0.1)"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,96C1248,75,1344,53,1392,42.7L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </motion.svg>
      </div>
    </div>
  );
}
