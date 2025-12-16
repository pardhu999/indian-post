import { Check, Calendar, MoreHorizontal, LucideIcon } from 'lucide-react';

interface StepCardProps {
  avatarUrl?: string;
  icon?: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
  title: string;
  showCheck?: boolean;
  showCalendar?: boolean;
  showMore?: boolean;
  highlighted?: boolean;
  onClick?: () => void;
}

export function StepCard({ 
  avatarUrl, 
  icon: Icon,
  iconColor = '#C21807',
  iconBgColor,
  title, 
  showCheck = false, 
  showCalendar = false,
  showMore = false,
  highlighted = false,
  onClick 
}: StepCardProps) {
  return (
    <div 
      className={`
        flex items-center justify-between gap-3 p-4 rounded-2xl
        ${highlighted ? 'bg-white ring-2 ring-black/10' : 'bg-white'}
        shadow-sm hover:shadow-md transition-shadow
        ${onClick ? 'cursor-pointer' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center gap-3 flex-1">
        {Icon ? (
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ 
              backgroundColor: iconBgColor || `${iconColor}15`,
            }}
          >
            <Icon className="w-5 h-5" style={{ color: iconColor }} />
          </div>
        ) : (
          <img 
            src={avatarUrl} 
            alt={title}
            className="w-10 h-10 rounded-full object-cover"
          />
        )}
        <p className={`${highlighted ? 'font-semibold' : ''}`}>
          {title}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {showCheck && (
          <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
            <Check className="w-3 h-3 text-green-600" />
          </div>
        )}
        {showCalendar && (
          <Calendar className="w-4 h-4 text-gray-400" />
        )}
        {showMore && (
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        )}
      </div>
    </div>
  );
}
