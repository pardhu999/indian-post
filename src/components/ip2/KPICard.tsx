import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../ui/card';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: LucideIcon;
  iconColor?: string;
  onClick?: () => void;
  tooltip?: string;
  loading?: boolean;
}

export function KPICard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral', 
  icon: Icon,
  iconColor = '#C21807',
  onClick,
  tooltip,
  loading = false,
}: KPICardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Get background gradient based on icon color
  const getBackgroundGradient = (color: string) => {
    // Convert hex to RGB for opacity variations
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 194, g: 24, b: 7 };
    };

    const rgb = hexToRgb(color);
    return `from-white via-[rgba(${rgb.r},${rgb.g},${rgb.b},0.03)] to-[rgba(${rgb.r},${rgb.g},${rgb.b},0.08)]`;
  };

  const changeConfig: Record<'positive' | 'negative' | 'neutral', {
    color: string;
    dot: boolean;
    icon: LucideIcon | null;
  }> = {
    positive: {
      color: '#2E7D32',
      dot: true,
      icon: TrendingUp,
    },
    negative: {
      color: '#D32F2F',
      dot: true,
      icon: TrendingDown,
    },
    neutral: {
      color: '#5C5F62',
      dot: false,
      icon: null,
    },
  };

  const config = changeConfig[changeType] || changeConfig.neutral;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : ''}
      title={tooltip}
    >
      <Card 
        className={`
          group relative p-6 rounded-xl shadow-sm border transition-all duration-300 overflow-hidden
          bg-gradient-to-br ${getBackgroundGradient(iconColor)}
          hover:shadow-lg hover:-translate-y-0.5
          ${loading ? 'animate-pulse' : ''}
        `}
        style={{
          borderColor: isHovered ? `${iconColor}30` : `${iconColor}10`,
          boxShadow: isHovered 
            ? `0 8px 16px ${iconColor}10` 
            : undefined,
        }}
      >
        {/* Shine Effect on Hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
          <motion.div 
            className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl transform translate-x-8 -translate-y-8"
            style={{ backgroundColor: iconColor } as any}
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
        
        {/* Icon Background Circle */}
        {Icon && (
          <motion.div 
            className="absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${iconColor}10` } as any}
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Icon className="w-5 h-5" style={{ color: iconColor }} />
          </motion.div>
        )}
        
        <div className="relative">
          {/* Title with colored accent bar */}
          <div className="flex items-center gap-2 mb-3">
            <div 
              className="w-1 h-6 rounded-full"
              style={{ 
                background: `linear-gradient(to bottom, ${iconColor}, ${iconColor}40)`
              }}
            />
            <span className="text-[#5C5F62] text-sm font-medium">{title}</span>
          </div>
          
          {loading ? (
            <div className="h-10 bg-[#F4F6FA] rounded w-20 animate-pulse mb-2"></div>
          ) : (
            <motion.p 
              className="text-[36px] font-bold text-[#1A1A1A] mb-2 tracking-tight"
              key={value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {value}
            </motion.p>
          )}
          
          {/* Change Indicator */}
          {change && !loading && config && (
            <div className="flex items-center gap-1.5">
              {config.dot && (
                <div 
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: config.color }}
                />
              )}
              <p 
                className="text-sm font-medium"
                style={{ color: config.color }}
              >
                {change}
              </p>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
