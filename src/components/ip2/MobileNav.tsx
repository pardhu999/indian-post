import { Home, Bot, Database, BarChart3, MessageSquare, Settings } from 'lucide-react';

interface MobileNavProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

export function MobileNav({ activePage, onPageChange }: MobileNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'agents', label: 'Agents', icon: Bot },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'complaints', label: 'Support', icon: MessageSquare },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E0E3E6] z-50 safe-area-inset-bottom">
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`
              flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg transition-all min-h-[44px]
              ${activePage === item.id
                ? 'bg-[#C21807] text-white'
                : 'text-[#5C5F62] hover:bg-[#F4F6FA] active:scale-95'
              }
            `}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span className="text-[10px] font-medium truncate w-full text-center">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
