import { 
  ChevronDown, 
  Bell, 
  Search,
  Share2,
  Download,
  Settings,
  HelpCircle,
  Sparkles,
  Layers
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { StudioMode } from '../../pages/analytics-studio/AnalyticsStudio';

interface GlobalHeaderProps {
  mode?: StudioMode;
}

export function GlobalHeader({ mode }: GlobalHeaderProps) {
  return (
    <header className="h-14 bg-white border-b border-[#E5E9F0] px-4 flex items-center justify-between">
      {/* Left Section - Workspace */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#0041CC] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 8L7 11L12 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-sm font-semibold text-[#111827]">Analytics Studio</span>
        </div>

        <div className="h-5 w-px bg-[#E5E9F0]" />

        {/* Workspace Selector */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#F3F5F9] transition-colors">
          <span className="text-sm font-medium text-[#374151]">India Post Workspace</span>
          <ChevronDown className="w-4 h-4 text-[#6B7280]" />
        </button>

        {/* Active Report */}
        <div className="flex items-center gap-2">
          {mode && (
            <Badge className={`font-medium ${
              mode === 'quick' 
                ? 'bg-gradient-to-r from-[#0052FF] to-[#00A3FF] text-white border-none'
                : 'bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] text-white border-none'
            }`}>
              {mode === 'quick' ? (
                <>
                  <Sparkles className="w-3 h-3 mr-1" />
                  Quick Insights
                </>
              ) : (
                <>
                  <Layers className="w-3 h-3 mr-1" />
                  Modeling Studio
                </>
              )}
            </Badge>
          )}
          <Badge className="bg-[#F0F4FF] text-[#0052FF] border-[#D0DFFF] font-medium">
            Revenue Dashboard
          </Badge>
          <span className="text-xs text-[#9CA3AF]">Last saved: 2 min ago</span>
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <button className="h-8 px-3 rounded-lg hover:bg-[#F3F5F9] transition-colors flex items-center gap-2">
          <Search className="w-4 h-4 text-[#6B7280]" />
          <span className="text-sm text-[#6B7280]">Search</span>
        </button>

        {/* Actions */}
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Share2 className="w-4 h-4 text-[#6B7280]" />
        </Button>

        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Download className="w-4 h-4 text-[#6B7280]" />
        </Button>

        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 relative">
          <Bell className="w-4 h-4 text-[#6B7280]" />
          <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#FF4D4F]" />
        </Button>

        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <HelpCircle className="w-4 h-4 text-[#6B7280]" />
        </Button>

        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Settings className="w-4 h-4 text-[#6B7280]" />
        </Button>

        <div className="h-5 w-px bg-[#E5E9F0] mx-1" />

        {/* User Profile */}
        <button className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-[#F3F5F9] transition-colors">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0052FF] to-[#0041CC] flex items-center justify-center text-white text-xs font-semibold">
            AD
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
        </button>
      </div>
    </header>
  );
}