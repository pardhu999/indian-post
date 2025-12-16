import { Badge } from '../ui/badge';

interface StatusBadgeProps {
  status: 'success' | 'error' | 'warning' | 'info' | 'scheduled' | 'executed' | 'active' | 'pending';
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const statusConfig = {
    success: { bg: 'bg-[#2E7D32]/10', text: 'text-[#2E7D32]', label: label || 'Success' },
    error: { bg: 'bg-[#D32F2F]/10', text: 'text-[#D32F2F]', label: label || 'Error' },
    warning: { bg: 'bg-[#FBC02D]/10', text: 'text-[#FBC02D]', label: label || 'Warning' },
    info: { bg: 'bg-[#1976D2]/10', text: 'text-[#1976D2]', label: label || 'Info' },
    scheduled: { bg: 'bg-[#FBC02D]/10', text: 'text-[#FBC02D]', label: label || 'Scheduled' },
    executed: { bg: 'bg-[#1976D2]/10', text: 'text-[#1976D2]', label: label || 'Executed' },
    active: { bg: 'bg-[#2E7D32]/10', text: 'text-[#2E7D32]', label: label || 'Active' },
    pending: { bg: 'bg-[#FBC02D]/10', text: 'text-[#FBC02D]', label: label || 'Pending' },
  };

  const config = statusConfig[status];

  return (
    <Badge className={`${config.bg} ${config.text} hover:${config.bg} border-none px-3 py-1 rounded-full`}>
      {config.label}
    </Badge>
  );
}
