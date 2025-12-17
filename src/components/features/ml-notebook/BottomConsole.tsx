import { useState } from 'react';
import { Terminal, X, ChevronUp, ChevronDown, Trash2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';

const consoleOutput = [
  '>>> import pandas as pd',
  '>>> import numpy as np',
  '>>> from sklearn.ensemble import RandomForestClassifier',
  '>>> ',
  '>>> # Load India Post complaint data',
  '>>> df = pd.read_csv("complaints_2024.csv")',
  '>>> print(f"Loaded {len(df)} records")',
  'Loaded 125000 records',
  '>>> ',
  '>>> # Train model',
  '>>> model = RandomForestClassifier(n_estimators=100)',
  '>>> model.fit(X_train, y_train)',
  'Training complete. Accuracy: 94.2%',
];

const variables = [
  { name: 'df', type: 'DataFrame', value: '125000 rows × 15 columns' },
  { name: 'model', type: 'RandomForestClassifier', value: 'trained' },
  { name: 'X_train', type: 'ndarray', value: 'shape: (87500, 12)' },
  { name: 'y_train', type: 'ndarray', value: 'shape: (87500,)' },
  { name: 'accuracy', type: 'float', value: '0.942' },
];

interface BottomConsoleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function BottomConsole({ isOpen, onToggle }: BottomConsoleProps) {
  const [activeTab, setActiveTab] = useState('terminal');

  if (!isOpen) {
    return (
      <div className="h-8 bg-[#0B1B34] border-t border-[#1a2840] flex items-center justify-between px-4">
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Runtime Connected</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Memory: 12.4 / 16 GB</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#C21807]"></div>
            <span>GPU Active</span>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="p-1 hover:bg-[#1a2840] rounded"
        >
          <ChevronUp className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-64 bg-[#0B1B34] border-t border-[#1a2840] flex flex-col">
      {/* Console Header */}
      <div className="h-10 border-b border-[#1a2840] flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#F5C518]" />
          <span className="text-sm text-gray-300">Console</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1 hover:bg-[#1a2840] rounded">
            <Trash2 className="w-4 h-4 text-gray-400" />
          </button>
          <button
            onClick={onToggle}
            className="p-1 hover:bg-[#1a2840] rounded"
          >
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="bg-[#0f1f38] border-b border-[#1a2840] rounded-none h-10 px-4 justify-start gap-2">
          <TabsTrigger 
            value="terminal" 
            className="data-[state=active]:bg-[#1a2840] data-[state=active]:text-white text-xs"
          >
            Terminal
          </TabsTrigger>
          <TabsTrigger 
            value="variables" 
            className="data-[state=active]:bg-[#1a2840] data-[state=active]:text-white text-xs"
          >
            Variables
          </TabsTrigger>
          <TabsTrigger 
            value="problems" 
            className="data-[state=active]:bg-[#1a2840] data-[state=active]:text-white text-xs"
          >
            Problems (0)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="terminal" className="flex-1 overflow-auto p-4 mt-0 font-mono text-xs">
          <div className="space-y-0.5">
            {consoleOutput.map((line, index) => (
              <div 
                key={index}
                className={line.startsWith('>>>') ? 'text-[#F5C518]' : 'text-gray-300'}
              >
                {line}
              </div>
            ))}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[#F5C518]">{'>>>'}</span>
              <input
                type="text"
                className="flex-1 bg-transparent outline-none text-gray-300"
                placeholder="Enter Python command..."
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="variables" className="flex-1 overflow-auto mt-0">
          <div className="divide-y divide-[#1a2840]">
            {variables.map((variable, index) => (
              <div
                key={index}
                className="p-3 hover:bg-[#1a2840]/30 cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-[#F5C518]">{variable.name}</span>
                    <span className="text-gray-500">{variable.type}</span>
                  </div>
                  <span className="text-gray-400">{variable.value}</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="problems" className="flex-1 overflow-auto p-4 mt-0">
          <div className="text-center text-gray-500 text-xs py-8">
            No problems detected
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
