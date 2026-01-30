import { motion, AnimatePresence } from 'motion/react';
import { 
  Copy, 
  Share2, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  Bookmark,
  Code,
  Mail,
  CheckCircle2
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Badge } from '../../components/ui/badge';

interface MoreOptionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  resultId: string;
  resultTitle: string;
  onAction: (action: string) => void;
  buttonRef: React.RefObject<HTMLButtonElement>;
}

export function MoreOptionsMenu({
  isOpen,
  onClose,
  resultId,
  resultTitle,
  onAction,
  buttonRef
}: MoreOptionsMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + 8,
        left: rect.right - 240 // Menu width is 240px, align right
      });
    }
  }, [isOpen, buttonRef]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, buttonRef]);

  const handleAction = (action: string) => {
    if (action === 'copy' || action === 'share' || action === 'embed') {
      // Show success feedback
      setCopiedAction(action);
      setTimeout(() => {
        setCopiedAction(null);
        onClose();
      }, 1500);
    } else {
      onClose();
    }
    onAction(action);
  };

  const menuItems = [
    { 
      id: 'copy', 
      label: 'Copy to Clipboard', 
      icon: Copy, 
      description: 'Copy chart data',
      shortcut: '⌘C'
    },
    { 
      id: 'share', 
      label: 'Share Link', 
      icon: Share2, 
      description: 'Get shareable link',
      shortcut: null
    },
    { 
      id: 'embed', 
      label: 'Embed Code', 
      icon: Code, 
      description: 'Get embed code',
      shortcut: null
    },
    { 
      id: 'email', 
      label: 'Send via Email', 
      icon: Mail, 
      description: 'Email this insight',
      shortcut: null
    },
    { 
      id: 'bookmark', 
      label: 'Save to Library', 
      icon: Bookmark, 
      description: 'Add to saved items',
      shortcut: '⌘S'
    },
    { 
      id: 'edit', 
      label: 'Edit Chart', 
      icon: Edit3, 
      description: 'Customize appearance',
      shortcut: null
    },
    { 
      id: 'open', 
      label: 'Open in New Tab', 
      icon: ExternalLink, 
      description: 'Full screen view',
      shortcut: null
    },
    { 
      id: 'delete', 
      label: 'Delete', 
      icon: Trash2, 
      description: 'Remove insight',
      shortcut: '⌫',
      danger: true
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={onClose}
          />

          {/* Menu */}
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed',
              top: menuPosition.top,
              left: menuPosition.left,
              zIndex: 50
            }}
            className="w-60 bg-white rounded-xl shadow-2xl border border-[#E5E9F0] overflow-hidden"
          >
            {/* Header */}
            <div className="px-3 py-2 border-b border-[#E5E9F0] bg-[#F9FAFB]">
              <div className="text-xs font-semibold text-[#6B7280] truncate">
                {resultTitle}
              </div>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              {copiedAction ? (
                /* Success State */
                <div className="px-3 py-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-12 h-12 rounded-full bg-[#D1FAE5] flex items-center justify-center mx-auto mb-2"
                  >
                    <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                  </motion.div>
                  <div className="text-sm font-semibold text-[#111827]">
                    {copiedAction === 'copy' && 'Copied!'}
                    {copiedAction === 'share' && 'Link Copied!'}
                    {copiedAction === 'embed' && 'Code Copied!'}
                  </div>
                </div>
              ) : (
                menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleAction(item.id)}
                      className={`w-full px-3 py-2 flex items-center gap-3 transition-colors text-left ${
                        item.danger
                          ? 'hover:bg-[#FEE2E2] text-[#DC2626]'
                          : 'hover:bg-[#F3F5F9] text-[#374151]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 flex-shrink-0 ${
                        item.danger ? 'text-[#DC2626]' : 'text-[#6B7280]'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#9CA3AF]">
                          {item.description}
                        </div>
                      </div>
                      {item.shortcut && (
                        <Badge className="bg-[#F3F5F9] text-[#6B7280] border-none text-[10px] font-mono">
                          {item.shortcut}
                        </Badge>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
