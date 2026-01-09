import { useState } from 'react';
import { FileCode, Database, Brain, Workflow, Settings } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';

const datasets = [
  { name: 'Banking DB', type: 'PostgreSQL', size: '2.4 GB', status: 'connected' },
  { name: 'CRM System', type: 'MySQL', size: '1.8 GB', status: 'connected' },
  { name: 'HRMS Data', type: 'MongoDB', size: '856 MB', status: 'connected' },
  { name: 'Logistics DB', type: 'PostgreSQL', size: '3.2 GB', status: 'connected' },
  { name: 'Mail Tracking', type: 'Redis', size: '512 MB', status: 'active' },
];

const files = [
  { name: 'complaint_analysis.ipynb', type: 'notebook', modified: '2 hours ago' },
  { name: 'fraud_detection_model.py', type: 'python', modified: '5 hours ago' },
  { name: 'training_data.csv', type: 'csv', modified: '1 day ago' },
  { name: 'deployment_config.yaml', type: 'yaml', modified: '3 days ago' },
];

const models = [
  { name: 'Complaint Classifier v2.1', accuracy: '94.2%', status: 'deployed' },
  { name: 'Fraud Detection XGBoost', accuracy: '97.8%', status: 'training' },
  { name: 'Sentiment Analysis BERT', accuracy: '91.5%', status: 'deployed' },
  { name: 'Delivery Time Predictor', accuracy: '88.3%', status: 'testing' },
];

const agents = [
  { name: 'Auto Complaint Resolver', executions: '1,248', status: 'active' },
  { name: 'Fraud Alert System', executions: '432', status: 'active' },
  { name: 'Query Assistant', executions: '2,156', status: 'active' },
];

import { toast } from 'sonner';

export function MLLeftSidebar() {
  const [activeTab, setActiveTab] = useState('datasets');

  const handleFileClick = (fileName: string) => {
    toast.info(`Opening ${fileName}...`);
  };

  const handleDatasetClick = (datasetName: string) => {
    toast.info(`Loading ${datasetName}...`);
  };

  const handleModelClick = (modelName: string) => {
    toast.info(`Opening ${modelName} details...`);
  };

  const handleAgentClick = (agentName: string) => {
    toast.info(`Opening ${agentName} configuration...`);
  };

  return (
    <div className="w-72 bg-[#0B1B34] border-r border-[#1a2840] flex flex-col h-[calc(100vh-128px)] sticky top-[128px] overflow-y-auto">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="grid grid-cols-5 bg-[#0f1f38] border-b border-[#1a2840] rounded-none h-12">
          <TabsTrigger value="files" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
            <FileCode className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="datasets" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
            <Database className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="models" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
            <Brain className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="agents" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
            <Workflow className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="env" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
            <Settings className="w-4 h-4" />
          </TabsTrigger>
        </TabsList>

        <TabsContent value="files" className="flex-1 overflow-auto p-4 mt-0">
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-2 hover:bg-[#1a2840] rounded-lg cursor-pointer group"
                onClick={() => handleFileClick(file.name)}
              >
                <FileCode className="w-4 h-4 text-[#F5C518]" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-300 truncate">{file.name}</div>
                  <div className="text-xs text-gray-500">{file.modified}</div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="datasets" className="flex-1 overflow-auto p-4 mt-0">
          <div className="mb-3">
            <h4 className="text-xs font-medium text-gray-400 mb-2">INDIA POST DATA SOURCES</h4>
          </div>
          <div className="space-y-2">
            {datasets.map((dataset, index) => (
              <div
                key={index}
                className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                onClick={() => handleDatasetClick(dataset.name)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#F5C518]" />
                    <span className="text-sm text-gray-300">{dataset.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    dataset.status === 'connected' 
                      ? 'bg-green-900/30 text-green-400' 
                      : 'bg-blue-900/30 text-blue-400'
                  }`}>
                    {dataset.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{dataset.type}</span>
                  <span>{dataset.size}</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="models" className="flex-1 overflow-auto p-4 mt-0">
          <div className="space-y-2">
            {models.map((model, index) => (
              <div
                key={index}
                className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                onClick={() => handleModelClick(model.name)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-[#F5C518]" />
                    <span className="text-sm text-gray-300">{model.name}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Accuracy: {model.accuracy}</span>
                  <span className={`px-2 py-0.5 rounded-full ${
                    model.status === 'deployed' 
                      ? 'bg-green-900/30 text-green-400'
                      : model.status === 'training'
                      ? 'bg-blue-900/30 text-blue-400'
                      : 'bg-yellow-900/30 text-yellow-400'
                  }`}>
                    {model.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="agents" className="flex-1 overflow-auto p-4 mt-0">
          <div className="space-y-2">
            {agents.map((agent, index) => (
              <div
                key={index}
                className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                onClick={() => handleAgentClick(agent.name)}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Workflow className="w-4 h-4 text-[#F5C518]" />
                  <span className="text-sm text-gray-300">{agent.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{agent.executions} executions</span>
                  <span className="px-2 py-0.5 rounded-full bg-green-900/30 text-green-400">
                    {agent.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="env" className="flex-1 overflow-auto p-4 mt-0">
          <div className="space-y-3">
            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Python Version</div>
              <div className="text-sm text-gray-300">3.11.4</div>
            </div>
            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Installed Packages</div>
              <div className="text-sm text-gray-300">tensorflow, pytorch, scikit-learn</div>
            </div>
            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Environment</div>
              <div className="text-sm text-gray-300">Production</div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
