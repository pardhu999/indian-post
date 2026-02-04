import { useState } from 'react';
import { Sparkles, Send, Mic, Image as ImageIcon, Code2 } from 'lucide-react';
import { Button } from '../../components/ui/button';

export function NLPromptBar() {
  const [prompt, setPrompt] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const suggestions = [
    'Show revenue trends by region',
    'Create a bar chart of top 5 products',
    'Analyze delivery performance',
    'Compare year-over-year growth'
  ];

  return (
    <div className="bg-white border-b border-[#E5E9F0] px-6 py-4">
      {/* Main Input Area */}
      <div className={`relative transition-all ${
        isFocused ? 'ring-2 ring-[#0052FF] ring-opacity-20' : ''
      }`}>
        <div className="flex items-center gap-3 px-4 py-3 bg-[#FAFBFC] border border-[#E5E9F0] rounded-xl hover:border-[#D0DFFF] transition-colors">
          {/* Sparkles Icon */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#0041CC] flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>

          {/* Input */}
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask anything about your data... (e.g., Show revenue by region for Q4)"
            className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]">
              <Mic className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]">
              <ImageIcon className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]">
              <Code2 className="w-4 h-4" />
            </Button>

            <div className="w-px h-5 bg-[#E5E9F0] mx-1" />

            <Button 
              size="sm" 
              disabled={!prompt.trim()}
              className="h-8 px-4 bg-[#0052FF] hover:bg-[#0041CC] text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5 mr-1.5" />
              Generate
            </Button>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      {!prompt && (
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-[#9CA3AF] font-medium">Try:</span>
          <div className="flex items-center gap-2 flex-wrap">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setPrompt(suggestion)}
                className="px-3 py-1 bg-white border border-[#E5E9F0] rounded-lg text-xs text-[#6B7280] hover:border-[#0052FF] hover:text-[#0052FF] hover:bg-[#F0F4FF] transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
