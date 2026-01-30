import { 
  LayoutDashboard, 
  Database, 
  BarChart3, 
  Sparkles,
  FileText,
  Layers,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { StudioView } from '../../pages/analytics-studio/AnalyticsStudio';

interface NavigationRailProps {
  activeView: StudioView;
  onViewChange: (view: StudioView) => void;
  onToggleLeftPanel: () => void;
}

export function NavigationRail({ activeView, onViewChange, onToggleLeftPanel }: NavigationRailProps) {
  const navItems = [
    { id: 'canvas' as StudioView, icon: LayoutDashboard, label: 'Canvas' },
    { id: 'data' as StudioView, icon: Database, label: 'Data' },
    { id: 'charts' as StudioView, icon: BarChart3, label: 'Charts' },
    { id: 'insights' as StudioView, icon: Sparkles, label: 'Insights' },
    { id: 'reports' as StudioView, icon: FileText, label: 'Reports' },
  ];

  return (
    <nav className="w-16 bg-white border-r border-[#E5E9F0] flex flex-col items-center py-4 gap-1">
      {/* Panel Toggle */}
      <button
        onClick={onToggleLeftPanel}
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-[#F3F5F9] transition-colors mb-4"
      >
        <Layers className="w-5 h-5" />
      </button>

      <div className="w-8 h-px bg-[#E5E9F0] mb-2" />

      {/* Navigation Items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all relative group ${
              isActive 
                ? 'bg-[#F0F4FF] text-[#0052FF]' 
                : 'text-[#6B7280] hover:bg-[#F3F5F9]'
            }`}
            title={item.label}
          >
            <Icon className="w-5 h-5" />
            
            {/* Active Indicator */}
            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#0052FF] rounded-r" />
            )}

            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-[#111827] text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {item.label}
            </div>
          </button>
        );
      })}

      <div className="flex-1" />

      {/* Bottom Section */}
      <div className="w-8 h-px bg-[#E5E9F0] mb-2" />
      
      <button className="w-10 h-10 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-[#F3F5F9] transition-colors">
        <div className="w-2 h-2 rounded-full bg-[#10B981]" />
      </button>
    </nav>
  );
}
