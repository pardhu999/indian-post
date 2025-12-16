import { motion } from 'motion/react';
import { Database, Server, HardDrive, Cable, CheckCircle2, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export function DatabaseLoadingScreen() {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const stages = [
    { text: 'Changing Environment', icon: Server, color: '#0B1B34' },
    { text: 'Collecting Database Collectors', icon: Database, color: '#1976D2' },
    { text: 'Downloading Database Connectors', icon: Cable, color: '#2E7D32' },
    { text: 'Uploading Database Connectors', icon: HardDrive, color: '#C21807' },
  ];

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 0.5; // Smooth progress over ~10 seconds
      });
    }, 50);

    // Stage cycling (change stage every 2.5 seconds for 4 stages = 10 seconds total)
    const stageInterval = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev >= stages.length - 1) return prev;
        return prev + 1;
      });
    }, 2500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stageInterval);
    };
  }, []);

  // Database nodes for background visualization
  const databaseNodes = [
    { x: 15, y: 20, delay: 0 },
    { x: 35, y: 15, delay: 0.2 },
    { x: 55, y: 25, delay: 0.4 },
    { x: 75, y: 18, delay: 0.6 },
    { x: 25, y: 65, delay: 0.8 },
    { x: 45, y: 70, delay: 1.0 },
    { x: 65, y: 68, delay: 1.2 },
    { x: 85, y: 75, delay: 1.4 },
  ];

  // Connection lines between databases
  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 4, to: 5 },
    { from: 5, to: 6 },
    { from: 6, to: 7 },
    { from: 0, to: 4 },
    { from: 1, to: 5 },
    { from: 2, to: 6 },
    { from: 3, to: 7 },
  ];

  const CurrentStageIcon = stages[currentStage].icon;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Background Database Network */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
          {connections.map((conn, index) => {
            const fromNode = databaseNodes[conn.from];
            const toNode = databaseNodes[conn.to];
            return (
              <motion.line
                key={index}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke={stages[currentStage].color}
                strokeWidth="2"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: currentStage >= 1 ? 0.3 : 0,
                  stroke: stages[currentStage].color
                }}
                transition={{ 
                  duration: 1.5, 
                  delay: index * 0.1,
                  stroke: { duration: 0.5 }
                }}
              />
            );
          })}
        </svg>

        {/* Database Nodes */}
        {databaseNodes.map((node, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 0.2,
            }}
            transition={{ 
              delay: node.delay,
              duration: 0.5,
              scale: {
                repeat: Infinity,
                repeatType: "reverse",
                duration: 2,
                ease: "easeInOut",
              }
            }}
          >
            <Database 
              className="w-12 h-12" 
              style={{ color: stages[currentStage].color }}
            />
          </motion.div>
        ))}

        {/* Floating Data Packets */}
        {currentStage >= 2 && [...Array(12)].map((_, i) => (
          <motion.div
            key={`packet-${i}`}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: stages[currentStage].color,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-8">
        {/* Central Icon with Pulse Animation */}
        <motion.div
          className="relative"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Outer Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-4"
            style={{ 
              borderColor: stages[currentStage].color,
              width: '120px',
              height: '120px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          
          {/* Icon Container */}
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
            style={{ 
              backgroundColor: 'white',
              border: `4px solid ${stages[currentStage].color}`,
            }}
          >
            <CurrentStageIcon 
              className="w-12 h-12" 
              style={{ color: stages[currentStage].color }}
            />
          </div>
        </motion.div>

        {/* Stage Text with Animation */}
        <div className="text-center space-y-4">
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 justify-center"
          >
            <Loader2 
              className="w-5 h-5 animate-spin" 
              style={{ color: stages[currentStage].color }}
            />
            <h2 
              className="text-2xl"
              style={{ color: stages[currentStage].color }}
            >
              {stages[currentStage].text}
            </h2>
          </motion.div>

          <p className="text-gray-500">
            Setting up database connections...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-96 max-w-md">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: stages[currentStage].color }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="mt-2 text-center text-sm text-gray-500">
            {Math.round(progress)}% Complete
          </div>
        </div>

        {/* Stage Indicators */}
        <div className="flex items-center gap-4">
          {stages.map((stage, index) => {
            const StageIcon = stage.icon;
            const isCompleted = index < currentStage;
            const isCurrent = index === currentStage;
            
            return (
              <motion.div
                key={index}
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: isCurrent ? 1.1 : 1,
                }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center border-2"
                  style={{
                    backgroundColor: isCompleted || isCurrent ? stage.color : 'white',
                    borderColor: stage.color,
                  }}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  ) : (
                    <StageIcon 
                      className="w-6 h-6" 
                      style={{ color: isCurrent ? 'white' : stage.color }}
                    />
                  )}
                </div>
                <div 
                  className="text-xs text-center w-24"
                  style={{ 
                    color: isCurrent ? stage.color : '#9CA3AF',
                    fontWeight: isCurrent ? 600 : 400,
                  }}
                >
                  {stage.text.split(' ').slice(0, 2).join(' ')}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Status Messages */}
        <motion.div
          className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full"
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div 
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: stages[currentStage].color }}
          />
          <span className="text-sm text-gray-600">
            {currentStage === 0 && 'Initializing database environment...'}
            {currentStage === 1 && 'Gathering database collectors...'}
            {currentStage === 2 && 'Fetching connector libraries...'}
            {currentStage === 3 && 'Syncing connector configurations...'}
          </span>
        </motion.div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 opacity-10">
        <Database className="w-16 h-16" style={{ color: stages[currentStage].color }} />
      </div>
      <div className="absolute bottom-8 right-8 opacity-10">
        <Server className="w-16 h-16" style={{ color: stages[currentStage].color }} />
      </div>
    </motion.div>
  );
}
