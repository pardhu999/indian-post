import { useState } from 'react';
import { Activity, Terminal, TrendingUp, Cpu, HardDrive } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const trainingData = [
  { epoch: 1, loss: 0.85, accuracy: 0.72 },
  { epoch: 2, loss: 0.62, accuracy: 0.81 },
  { epoch: 3, loss: 0.48, accuracy: 0.87 },
  { epoch: 4, loss: 0.35, accuracy: 0.91 },
  { epoch: 5, loss: 0.28, accuracy: 0.94 },
  { epoch: 6, loss: 0.22, accuracy: 0.96 },
  { epoch: 7, loss: 0.18, accuracy: 0.97 },
  { epoch: 8, loss: 0.15, accuracy: 0.978 },
];

const logs = [
  { time: '14:23:45', type: 'info', message: 'Model training started - Fraud Detection v2.1' },
  { time: '14:23:48', type: 'success', message: 'Dataset loaded: 125,000 records' },
  { time: '14:24:12', type: 'info', message: 'Epoch 1/10 - Loss: 0.85 - Accuracy: 72%' },
  { time: '14:25:34', type: 'info', message: 'Epoch 5/10 - Loss: 0.28 - Accuracy: 94%' },
  { time: '14:26:02', type: 'warning', message: 'GPU memory usage: 87%' },
  { time: '14:27:15', type: 'success', message: 'Training complete - Final accuracy: 97.8%' },
];

export function MLRightSidebar() {
  const [activeTab, setActiveTab] = useState('monitor');

  return (
    <div className="w-80 bg-[#0B1B34] border-l border-[#1a2840] flex flex-col h-full">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="grid grid-cols-2 bg-[#0f1f38] border-b border-[#1a2840] rounded-none h-12">
          <TabsTrigger 
            value="monitor" 
            className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white gap-2"
          >
            <Activity className="w-4 h-4" />
            Monitor
          </TabsTrigger>
          <TabsTrigger 
            value="logs" 
            className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white gap-2"
          >
            <Terminal className="w-4 h-4" />
            Logs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="monitor" className="flex-1 overflow-auto p-4 mt-0 space-y-4">
          {/* Training Progress */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#F5C518]" />
              <h4 className="text-sm font-medium text-gray-300">Training Progress</h4>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Loss</span>
                  <span className="text-gray-300">0.15</span>
                </div>
                <ResponsiveContainer width="100%" height={80}>
                  <LineChart data={trainingData}>
                    <Line 
                      type="monotone" 
                      dataKey="loss" 
                      stroke="#F5C518" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Accuracy</span>
                  <span className="text-gray-300">97.8%</span>
                </div>
                <ResponsiveContainer width="100%" height={80}>
                  <LineChart data={trainingData}>
                    <Line 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#2E7D32" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* System Resources */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-[#F5C518]" />
              <h4 className="text-sm font-medium text-gray-300">System Resources</h4>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">CPU Usage</span>
                  <span className="text-gray-300">42%</span>
                </div>
                <div className="h-2 bg-[#0f1621] rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: '42%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">GPU Usage</span>
                  <span className="text-gray-300">87%</span>
                </div>
                <div className="h-2 bg-[#0f1621] rounded-full overflow-hidden">
                  <div className="h-full bg-[#C21807]" style={{ width: '87%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Memory</span>
                  <span className="text-gray-300">12.4 / 16 GB</span>
                </div>
                <div className="h-2 bg-[#0f1621] rounded-full overflow-hidden">
                  <div className="h-full bg-[#F5C518]" style={{ width: '77.5%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Disk I/O</span>
                  <span className="text-gray-300">234 MB/s</span>
                </div>
                <div className="h-2 bg-[#0f1621] rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500" style={{ width: '65%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Current Model */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-300 mb-3">Active Training</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Model</span>
                <span className="text-gray-300">Fraud Detection XGBoost</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Epoch</span>
                <span className="text-gray-300">8 / 10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Time Elapsed</span>
                <span className="text-gray-300">3m 42s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">ETA</span>
                <span className="text-gray-300">54s</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="flex-1 overflow-auto p-4 mt-0">
          <div className="space-y-2">
            {logs.map((log, index) => (
              <div
                key={index}
                className="bg-[#1a2840]/30 border border-[#2a3441] rounded p-2 text-xs font-mono"
              >
                <div className="flex items-start gap-2">
                  <span className="text-gray-500">{log.time}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                    log.type === 'success' 
                      ? 'bg-green-900/30 text-green-400'
                      : log.type === 'warning'
                      ? 'bg-yellow-900/30 text-yellow-400'
                      : 'bg-blue-900/30 text-blue-400'
                  }`}>
                    {log.type.toUpperCase()}
                  </span>
                </div>
                <div className="text-gray-300 mt-1">{log.message}</div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
