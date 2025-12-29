import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Share2,
  Home,
  Users,
  Settings as SettingsIcon,
  FileText,
  BarChart3,
  Database,
  MessageSquare,
  MessageCircle,
  Shield,
  AlertTriangle,
  Blocks,
  Code2,
  Bot,
  Key,
  LogOut,
  User
} from 'lucide-react';
import { CommandPalette } from '../ip2/CommandPalette';
import { ContextualHelp } from '../ip2/ContextualHelp';
import { MobileNav } from '../ip2/MobileNav';
import { Badge } from '../ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { clearVisitedModules } from '../../App';

interface MainLayoutProps {
  children: React.ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
}

export function MainLayout({ children, activePage, onPageChange }: MainLayoutProps) {
  const navigate = useNavigate();
  const [notificationCount] = useState(3);

  const handleLogout = () => {
    // Clear visited modules so loading screens show again on next login
    clearVisitedModules();
    // Navigate to login
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'agents', label: 'AI Agents' },
    { id: 'database', label: 'Database' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'complaints', label: 'Complaints' },
    { id: 'mlnotebook', label: 'ML Notebook' },
  ];

  const sidebarIcons = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'agents', icon: Bot, label: 'AI Agents' },
    { id: 'database', icon: Database, label: 'Database' },
    { id: 'integrations', icon: Key, label: 'Integrations' },
    { id: 'complaints', icon: MessageSquare, label: 'Complaints' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'mlnotebook', icon: Code2, label: 'ML Notebook' },
    { id: 'documents', icon: FileText, label: 'Documents' },
    { id: 'rag', icon: MessageCircle, label: 'RAG Console' },
    { id: 'fraud', icon: AlertTriangle, label: 'Fraud Detection' },
    { id: 'appbuilder', icon: Blocks, label: 'App Builder' },
    { id: 'governance', icon: Shield, label: 'Governance' },
  ];

  return (
    <div className={`min-h-screen ${activePage === 'mlnotebook' ? 'bg-[#0B1B34]' : 'bg-[#F4F6FA]'}`}>
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-3 sm:px-6 h-[72px]">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-linear-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm sm:text-base">IP²</span>
            </div>
            <span className="text-lg sm:text-xl font-semibold truncate hidden sm:inline">India Post Intelligent Platform</span>
            <span className="text-lg font-semibold truncate sm:hidden">India Post</span>
          </div>

          {/* Center Navigation Items - Desktop Only */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`
                  px-3 xl:px-4 py-2 rounded-full transition-all text-sm min-h-[44px]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]
                  ${activePage === item.id
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:bg-gray-100 active:scale-95'
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Command Palette Trigger */}
            <CommandPalette onPageChange={onPageChange} />

            {/* Notifications */}
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
              <Bell className="w-5 h-5 text-gray-600" />
              {notificationCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-[#C21807] text-white text-xs">
                  {notificationCount}
                </Badge>
              )}
            </button>

            {/* Share - Hidden on mobile */}
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors min-h-[44px] min-w-[44px] items-center justify-center">
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>

            {/* User Avatar with Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center shrink-0 hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]">
                  <Users className="w-5 h-5 text-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex flex-col">
                  <span className="font-semibold">Admin User</span>
                  <span className="text-xs text-gray-500 font-normal">admin@indiapost.gov.in</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onPageChange('settings')}
                  className="cursor-pointer"
                >
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onPageChange('settings')}
                  className="cursor-pointer"
                >
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-[#C21807] focus:text-[#C21807]"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      <div className={`flex ${activePage === 'mlnotebook' ? 'min-h-[calc(100vh-72px)]' : ''}`}>
        {/* Left Sidebar - Desktop Only */}
        <aside className={`hidden sm:flex w-16 bg-white shadow-sm ${activePage === 'mlnotebook' ? 'min-h-[calc(100vh-72px)] shrink-0 sticky top-[72px] self-start' : 'min-h-[calc(100vh-72px)]'} flex-col items-center py-6 gap-3 z-10`}>
          <TooltipProvider delayDuration={300}>
            {sidebarIcons.map((item) => {
              const Icon = item.icon;
              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => onPageChange(item.id)}
                      className={`
                        p-3 rounded-full transition-all min-h-[44px] min-w-[44px] flex items-center justify-center
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]
                        ${activePage === item.id
                          ? 'bg-linear-to-br from-[#C21807] to-[#F5C518] text-white shadow-md'
                          : 'hover:bg-gray-100 text-gray-600 active:scale-95'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </TooltipProvider>
         
          <div className="flex-1" />
         
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => onPageChange('settings')}
                  className={`
                    p-3 rounded-full transition-all min-h-[44px] min-w-[44px] flex items-center justify-center
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]
                    ${activePage === 'settings'
                      ? 'bg-black text-white'
                      : 'bg-black hover:bg-gray-800 text-white active:scale-95'
                    }
                  `}
                >
                  <SettingsIcon className="w-5 h-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>Settings</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 w-full overflow-x-hidden pb-20 lg:pb-0 ${activePage === 'mlnotebook' ? 'bg-[#0B1B34] min-w-0' : ''}`}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav activePage={activePage} onPageChange={onPageChange} />

      {/* Contextual Help - Fixed Button (hidden on RAG console to avoid overlapping chat) */}
      {activePage !== 'rag' && <ContextualHelp />}
    </div>
  );
}

