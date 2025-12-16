import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  actions?: React.ReactNode;
}

export function PageHeader({ title, subtitle, icon: Icon, actions }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
            <Icon className="w-7 h-7 text-white" />
          </div>
        )}
        <div>
          <h1 className="text-[32px] leading-[40px] font-bold text-[#1A1A1A] mb-1">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[16px] text-[#5C5F62]">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}
