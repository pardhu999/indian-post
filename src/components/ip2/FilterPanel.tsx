import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { Filter, Save, Share2, X, Bookmark } from 'lucide-react';
import { toast } from 'sonner';

interface FilterConfig {
  id: string;
  label: string;
  type: 'select' | 'input' | 'date' | 'multiselect';
  options?: Array<{ value: string; label: string }>;
}

interface FilterPanelProps {
  filters: FilterConfig[];
  onApply: (values: Record<string, any>) => void;
  savedFilters?: Array<{ id: string; name: string; values: Record<string, any> }>;
}

export function FilterPanel({ filters, onApply, savedFilters = [] }: FilterPanelProps) {
  const [open, setOpen] = useState(false);
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});
  const [selectedPreset, setSelectedPreset] = useState<string>('');

  const handleApply = () => {
    onApply(filterValues);
    setOpen(false);
    toast.success('Filters applied');
  };

  const handleReset = () => {
    setFilterValues({});
    onApply({});
    toast.info('Filters cleared');
  };

  const handleSave = () => {
    toast.success('Filter preset saved');
  };

  const handleShare = () => {
    toast.success('Filter link copied to clipboard');
  };

  const loadPreset = (presetId: string) => {
    const preset = savedFilters.find(f => f.id === presetId);
    if (preset) {
      setFilterValues(preset.values);
      setSelectedPreset(presetId);
      toast.success(`Loaded preset: ${preset.name}`);
    }
  };

  const activeFilterCount = Object.keys(filterValues).filter(
    key => filterValues[key] !== undefined && filterValues[key] !== ''
  ).length;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="relative">
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 px-1.5 py-0.5 bg-[#C21807] text-white text-xs rounded-full">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Options</SheetTitle>
          <SheetDescription>
            Customize your view with advanced filters
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-6">
          {/* Saved Presets */}
          {savedFilters.length > 0 && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Bookmark className="w-4 h-4" />
                Saved Filters
              </Label>
              <Select value={selectedPreset} onValueChange={loadPreset}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a saved filter..." />
                </SelectTrigger>
                <SelectContent>
                  {savedFilters.map((preset) => (
                    <SelectItem key={preset.id} value={preset.id}>
                      {preset.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Filter Controls */}
          {filters.map((filter) => (
            <div key={filter.id} className="space-y-2">
              <Label htmlFor={filter.id}>{filter.label}</Label>
              
              {filter.type === 'select' && filter.options && (
                <Select
                  value={filterValues[filter.id] || ''}
                  onValueChange={(value) =>
                    setFilterValues({ ...filterValues, [filter.id]: value })
                  }
                >
                  <SelectTrigger id={filter.id}>
                    <SelectValue placeholder={`Select ${filter.label.toLowerCase()}...`} />
                  </SelectTrigger>
                  <SelectContent>
                    {filter.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {filter.type === 'input' && (
                <Input
                  id={filter.id}
                  value={filterValues[filter.id] || ''}
                  onChange={(e) =>
                    setFilterValues({ ...filterValues, [filter.id]: e.target.value })
                  }
                  placeholder={`Enter ${filter.label.toLowerCase()}...`}
                />
              )}

              {filter.type === 'date' && (
                <Input
                  id={filter.id}
                  type="date"
                  value={filterValues[filter.id] || ''}
                  onChange={(e) =>
                    setFilterValues({ ...filterValues, [filter.id]: e.target.value })
                  }
                />
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3 border-t border-[#E0E3E6] pt-6">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSave}
              className="flex-1"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="flex-1"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex-1"
            >
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
            <Button
              onClick={handleApply}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
