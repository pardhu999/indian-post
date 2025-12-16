import { motion } from 'motion/react';

interface ModuleLoaderProps {
  module: string;
  compact?: boolean;
}

export function ModuleLoader({ module, compact = false }: ModuleLoaderProps) {
  if (compact) {
    return (
      <div className="flex items-center justify-center h-20">
        <div className="flex items-center gap-3">
          <motion.div
            className="w-8 h-8 border-3 border-[#C21807] border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <span className="text-[#1A1A1A] font-medium">Loading {module}...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex items-center justify-center">
      <div className="text-center">
        <motion.div
          className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center"
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <span className="text-white font-bold text-xl">IP²</span>
        </motion.div>
        
        <motion.h3
          className="text-xl font-semibold text-[#1A1A1A] mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Loading {module}
        </motion.h3>
        
        <motion.div
          className="w-48 h-1 bg-[#E0E3E6] rounded-full mx-auto overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.div
            className="h-full bg-[#C21807]"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
