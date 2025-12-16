import { Search, Sparkles } from 'lucide-react';
import { Input } from '../ui/input';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  showAIIcon?: boolean;
}

export function SearchBar({ 
  placeholder = "Ask anything about India Post operations...", 
  value = '',
  onChange,
  onSubmit,
  showAIIcon = true
}: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSubmit) {
      onSubmit(value);
    }
  };

  return (
    <div className="relative w-full max-w-3xl">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <Search className="w-5 h-5 text-[#5C5F62]" />
        {showAIIcon && (
          <Sparkles className="w-4 h-4 text-[#F5C518]" />
        )}
      </div>
      <Input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className="w-full pl-16 pr-4 py-6 text-[16px] bg-white border-[#E0E3E6] rounded-xl shadow-sm focus:ring-2 focus:ring-[#C21807]/20 focus:border-[#C21807]"
      />
    </div>
  );
}
