import { Archive, Download, Trash2, Mail, Tag, UserCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

interface BulkActionsProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: (checked: boolean) => void;
  onArchive?: () => void;
  onExport?: () => void;
  onDelete?: () => void;
  onAssign?: () => void;
  onTag?: () => void;
  customActions?: Array<{
    label: string;
    icon: React.ElementType;
    onClick: () => void;
    variant?: 'default' | 'destructive';
  }>;
}

export function BulkActions({
  selectedCount,
  totalCount,
  onSelectAll,
  onArchive,
  onExport,
  onDelete,
  onAssign,
  onTag,
  customActions = [],
}: BulkActionsProps) {
  const allSelected = selectedCount === totalCount && totalCount > 0;
  const someSelected = selectedCount > 0 && selectedCount < totalCount;

  return (
    <div className="flex items-center gap-3 p-3 bg-white border border-[#E0E3E6] rounded-lg mb-4">
      <Checkbox
        checked={allSelected}
        onCheckedChange={onSelectAll}
        className={someSelected ? 'data-[state=checked]:bg-[#8B8E91]' : ''}
      />
      
      <span className="text-sm text-[#5C5F62]">
        {selectedCount > 0 ? (
          <span className="font-medium text-[#1A1A1A]">
            {selectedCount} selected
          </span>
        ) : (
          `Select items (${totalCount} total)`
        )}
      </span>

      {selectedCount > 0 && (
        <div className="flex gap-2 ml-auto">
          {onAssign && (
            <Button
              size="sm"
              variant="outline"
              onClick={onAssign}
              className="h-9"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Assign
            </Button>
          )}

          {onTag && (
            <Button
              size="sm"
              variant="outline"
              onClick={onTag}
              className="h-9"
            >
              <Tag className="w-4 h-4 mr-2" />
              Tag
            </Button>
          )}

          {onArchive && (
            <Button
              size="sm"
              variant="outline"
              onClick={onArchive}
              className="h-9"
            >
              <Archive className="w-4 h-4 mr-2" />
              Archive
            </Button>
          )}

          {onExport && (
            <Button
              size="sm"
              variant="outline"
              onClick={onExport}
              className="h-9"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          )}

          {customActions.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" variant="outline" className="h-9">
                  More Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {customActions.map((action, index) => (
                  <DropdownMenuItem
                    key={index}
                    onClick={action.onClick}
                    className={action.variant === 'destructive' ? 'text-red-600' : ''}
                  >
                    <action.icon className="w-4 h-4 mr-2" />
                    {action.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {onDelete && (
            <Button
              size="sm"
              variant="destructive"
              onClick={onDelete}
              className="h-9"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
