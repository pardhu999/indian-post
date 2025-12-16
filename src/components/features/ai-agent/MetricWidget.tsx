import { Card } from '../../ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricWidgetProps {
  label: string;
  value: string | number;
  trend?: number;
  suffix?: string;
  icon?: React.ReactNode;
  color?: string;
  mini?: boolean;
}

export function MetricWidget({ 
  label, 
  value, 
  trend, 
  suffix, 
  icon, 
  color = '#1976D2',
  mini = false 
}: MetricWidgetProps) {
  const TrendIcon = trend && trend > 0 ? TrendingUp : 
                   trend && trend < 0 ? TrendingDown : 
                   Minus;

  const trendColor = trend && trend > 0 ? 'text-[#2E7D32]' :
                    trend && trend < 0 ? 'text-[#D32F2F]' :
                    'text-[#5C5F62]';

  if (mini) {
    return (
      <div className="p-3 bg-[#F5F7FA] rounded-lg">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-[#5C5F62]">{label}</span>
          {icon}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold text-[#1A1A1A]">{value}</span>
          {suffix && <span className="text-xs text-[#5C5F62]">{suffix}</span>}
        </div>
      </div>
    );
  }

  return (
    <Card className="p-5 bg-white border-none shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-[#5C5F62]">{label}</span>
        {icon && (
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}15` }}
          >
            <div style={{ color }}>{icon}</div>
          </div>
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-[#1A1A1A]">{value}</span>
        {suffix && <span className="text-sm text-[#5C5F62]">{suffix}</span>}
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-2 text-sm ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span>{Math.abs(trend)}% from last month</span>
        </div>
      )}
    </Card>
  );
}
