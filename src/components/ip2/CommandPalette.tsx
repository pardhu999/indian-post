import { useState, useEffect } from 'react';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '../ui/command';
import {
  Home,
  Bot,
  Database,
  BarChart3,
  MessageSquare,
  Code2,
  FileText,
  MessageCircle,
  AlertTriangle,
  Blocks,
  Shield,
  Settings,
  Search,
  Plus,
  Upload,
  Download,
  Calendar,
  Users,
  Mail,
  Package,
  TrendingUp,
  Activity,
  Zap,
} from 'lucide-react';

interface CommandPaletteProps {
  onPageChange: (page: string) => void;
}

export function CommandPalette({ onPageChange }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleSelect = (page: string) => {
    setOpen(false);
    onPageChange(page);
  };

  const modules = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Overview and analytics' },
    { id: 'agents', label: 'AI Agents', icon: Bot, description: 'Build and manage AI agents' },
    { id: 'database', label: 'Database Hub', icon: Database, description: 'Database management' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, description: 'Data analytics and insights' },
    { id: 'complaints', label: 'Complaints', icon: MessageSquare, description: 'Customer complaint tracking' },
    { id: 'mlnotebook', label: 'ML Notebook', icon: Code2, description: 'Machine learning workspace' },
    { id: 'documents', label: 'Documents', icon: FileText, description: 'Document generation' },
    { id: 'rag', label: 'RAG Console', icon: MessageCircle, description: 'AI-powered search' },
    { id: 'fraud', label: 'Fraud Detection', icon: AlertTriangle, description: 'Fraud monitoring' },
    { id: 'appbuilder', label: 'App Builder', icon: Blocks, description: 'Build applications' },
    { id: 'governance', label: 'Governance', icon: Shield, description: 'Compliance and governance' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Application settings' },
  ];

  const quickActions = [
    { id: 'create-agent', label: 'Create New Agent', icon: Plus, action: () => handleSelect('agents') },
    { id: 'add-database', label: 'Add Database Connection', icon: Database, action: () => handleSelect('database') },
    { id: 'new-notebook', label: 'New ML Notebook', icon: Code2, action: () => handleSelect('mlnotebook') },
    { id: 'view-analytics', label: 'View Analytics Dashboard', icon: TrendingUp, action: () => handleSelect('analytics') },
    { id: 'check-complaints', label: 'Check Recent Complaints', icon: MessageSquare, action: () => handleSelect('complaints') },
  ];

  const recentPages = [
    { id: 'dashboard', label: 'Dashboard', time: '2 mins ago' },
    { id: 'agents', label: 'AI Agents', time: '10 mins ago' },
    { id: 'analytics', label: 'Analytics', time: '1 hour ago' },
  ];

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E0E3E6] bg-white hover:bg-[#F4F6FA] transition-colors text-sm text-[#5C5F62]"
      >
        <Search className="w-4 h-4" />
        <span>Search...</span>
        <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-[#E0E3E6] bg-[#F4F6FA] px-1.5 font-mono text-[10px] font-medium text-[#5C5F62]">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden w-10 h-10 rounded-lg border border-[#E0E3E6] bg-white hover:bg-[#F4F6FA] transition-colors flex items-center justify-center"
      >
        <Search className="w-5 h-5 text-[#5C5F62]" />
      </button>

      {/* Command Dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search modules, actions, or pages..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Quick Actions">
            {quickActions.map((action) => (
              <CommandItem
                key={action.id}
                onSelect={() => {
                  action.action();
                  setOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-3 cursor-pointer"
              >
                <action.icon className="w-4 h-4 text-[#C21807]" />
                <span>{action.label}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Modules">
            {modules.map((module) => (
              <CommandItem
                key={module.id}
                onSelect={() => handleSelect(module.id)}
                className="flex items-center gap-3 px-4 py-3 cursor-pointer"
              >
                <module.icon className="w-4 h-4 text-[#5C5F62]" />
                <div className="flex flex-col">
                  <span>{module.label}</span>
                  <span className="text-xs text-[#8B8E91]">{module.description}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Recent">
            {recentPages.map((page) => (
              <CommandItem
                key={page.id}
                onSelect={() => handleSelect(page.id)}
                className="flex items-center justify-between px-4 py-3 cursor-pointer"
              >
                <span>{page.label}</span>
                <span className="text-xs text-[#8B8E91]">{page.time}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Keyboard Shortcuts">
            <CommandItem disabled className="flex items-center justify-between px-4 py-2 opacity-75">
              <span className="text-sm">Search</span>
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-[#E0E3E6] bg-[#F4F6FA] px-1.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </CommandItem>
            <CommandItem disabled className="flex items-center justify-between px-4 py-2 opacity-75">
              <span className="text-sm">Toggle Sidebar</span>
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-[#E0E3E6] bg-[#F4F6FA] px-1.5 font-mono text-[10px]">
                ⌘B
              </kbd>
            </CommandItem>
            <CommandItem disabled className="flex items-center justify-between px-4 py-2 opacity-75">
              <span className="text-sm">Show Shortcuts</span>
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-[#E0E3E6] bg-[#F4F6FA] px-1.5 font-mono text-[10px]">
                ⌘/
              </kbd>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
