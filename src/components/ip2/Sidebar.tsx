import { 
  LayoutDashboard, 
  Workflow, 
  Database, 
  MessageSquare, 
  FileText, 
  BarChart3, 
  Shield, 
  MessageCircle, 
  Blocks, 
  Settings, 
  Users,
  AlertTriangle,
  Key,
  Bot
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard },
  { id: 'agents', label: 'AI Agent Studio', icon: Workflow },
  { id: 'pyx-agent-builder', label: 'PYX Agent System', icon: Bot },
  { id: 'database', label: 'Database Hub', icon: Database },
  { id: 'integrations', label: 'Integrations', icon: Key },
  { id: 'complaints', label: 'Complaints', icon: MessageSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'rag', label: 'RAG Console', icon: MessageCircle },
  { id: 'fraud', label: 'Fraud Detection', icon: AlertTriangle },
  { id: 'appbuilder', label: 'App Builder', icon: Blocks },
  { id: 'governance', label: 'Governance', icon: Shield },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  return (
    <aside className="w-72 bg-[#0B1B34] min-h-screen flex flex-col text-white">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
            <span className="text-white font-bold text-lg">IP²</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">India Post</h2>
            <p className="text-xs text-white/60">Intelligent Platform</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-4 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all
                ${isActive 
                  ? 'bg-gradient-to-r from-[#C21807] to-[#F5C518] text-white shadow-lg' 
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Admin User</p>
            <p className="text-xs text-white/60">System Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}