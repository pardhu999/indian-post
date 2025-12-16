import { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { HelpCircle, Book, Video, MessageCircle, Keyboard, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface HelpResource {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  action: () => void;
}

export function ContextualHelp() {
  const [open, setOpen] = useState(false);

  const resources: HelpResource[] = [
    {
      id: 'docs',
      title: 'Documentation',
      description: 'Browse comprehensive guides',
      icon: Book,
      action: () => {
        toast.info('Opening documentation...');
        setOpen(false);
      },
    },
    {
      id: 'tutorials',
      title: 'Video Tutorials',
      description: 'Watch step-by-step guides',
      icon: Video,
      action: () => {
        toast.info('Opening tutorials...');
        setOpen(false);
      },
    },
    {
      id: 'support',
      title: 'Contact Support',
      description: 'Get help from our team',
      icon: MessageCircle,
      action: () => {
        toast.info('Opening support chat...');
        setOpen(false);
      },
    },
    {
      id: 'shortcuts',
      title: 'Keyboard Shortcuts',
      description: 'Learn productivity shortcuts',
      icon: Keyboard,
      action: () => {
        toast.info('Press ⌘/ to view all shortcuts');
        setOpen(false);
      },
    },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-[#C21807] hover:bg-[#A11505] shadow-lg transition-all hover:scale-110"
        >
          <HelpCircle className="w-6 h-6 text-white" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end" side="top" sideOffset={12}>
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-[#1A1A1A] mb-1">Help & Resources</h4>
            <p className="text-sm text-[#5C5F62]">
              Get assistance and learn more about IP²
            </p>
          </div>

          <div className="space-y-2">
            {resources.map((resource) => (
              <button
                key={resource.id}
                onClick={resource.action}
                className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-[#F4F6FA] transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FEF1EE] flex items-center justify-center flex-shrink-0">
                  <resource.icon className="w-5 h-5 text-[#C21807]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-[#1A1A1A]">
                      {resource.title}
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#8B8E91]" />
                  </div>
                  <p className="text-xs text-[#5C5F62]">{resource.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E0E3E6]">
            <div className="bg-[#F4F6FA] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Keyboard className="w-4 h-4 text-[#5C5F62]" />
                <span className="text-sm font-medium text-[#1A1A1A]">Quick Tip</span>
              </div>
              <p className="text-xs text-[#5C5F62]">
                Press <kbd className="px-1.5 py-0.5 bg-white rounded border border-[#E0E3E6] font-mono">⌘K</kbd> to open quick search
              </p>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
