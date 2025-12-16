import { useState } from 'react';
import { NotebookCell } from '../../components/features/ml-notebook/NotebookCell';
import { DeploymentModal } from '../../components/features/ml-notebook/DeploymentModal';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  Play, 
  Square, 
  Save, 
  Share2, 
  Rocket, 
  Plus,
  FileCode,
  Database,
  Brain,
  Workflow,
  Activity,
  Terminal,
  TrendingUp,
  Settings as SettingsIcon,
  Copy,
  Check
} from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const sampleCells = [
  {
    id: '1',
    type: 'code' as const,
    language: 'python' as const,
    content: `# Import libraries for India Post fraud detection
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

print("India Post Fraud Detection System v2.1")`,
    output: 'India Post Fraud Detection System v2.1',
    executionTime: 245,
  },
  {
    id: '2',
    type: 'code' as const,
    language: 'python' as const,
    content: `# Load India Post transaction data
df = pd.read_csv('/data/banking_transactions_2024.csv')
print(f"Loaded {len(df):,} transactions")
print(f"Fraud cases: {df['is_fraud'].sum():,}")
print(f"Fraud rate: {df['is_fraud'].mean():.2%}")`,
    output: `Loaded 125,000 transactions
Fraud cases: 1,247
Fraud rate: 1.00%`,
    executionTime: 1420,
  },
  {
    id: '3',
    type: 'markdown' as const,
    content: `## Data Preprocessing

We'll prepare the data for model training by:
1. Handling missing values
2. Encoding categorical features
3. Scaling numerical features
4. Splitting into train/test sets`,
  },
  {
    id: '4',
    type: 'code' as const,
    language: 'python' as const,
    content: `# Feature engineering
features = ['amount', 'location_risk', 'customer_age', 'transaction_hour', 
            'device_type', 'previous_fraud_count']

X = df[features]
y = df['is_fraud']

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42, stratify=y
)

print(f"Training set: {len(X_train):,} samples")
print(f"Test set: {len(X_test):,} samples")`,
    output: `Training set: 87,500 samples
Test set: 37,500 samples`,
    executionTime: 328,
  },
  {
    id: '5',
    type: 'code' as const,
    language: 'python' as const,
    content: `# Train Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=15,
    min_samples_split=10,
    random_state=42
)

print("Training model...")
model.fit(X_train, y_train)

# Evaluate
train_accuracy = model.score(X_train, y_train)
test_accuracy = model.score(X_test, y_test)

print(f"Training Accuracy: {train_accuracy:.2%}")
print(f"Test Accuracy: {test_accuracy:.2%}")`,
    output: `Training model...
Training Accuracy: 99.8%
Test Accuracy: 97.8%`,
    executionTime: 4532,
  },
];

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

const datasets = [
  { name: 'Banking DB', type: 'PostgreSQL', size: '2.4 GB', status: 'connected' },
  { name: 'CRM System', type: 'MySQL', size: '1.8 GB', status: 'connected' },
  { name: 'HRMS Data', type: 'MongoDB', size: '856 MB', status: 'connected' },
  { name: 'Logistics DB', type: 'PostgreSQL', size: '3.2 GB', status: 'connected' },
];

const models = [
  { name: 'Complaint Classifier v2.1', accuracy: '94.2%', status: 'deployed' },
  { name: 'Fraud Detection XGBoost', accuracy: '97.8%', status: 'training' },
  { name: 'Sentiment Analysis BERT', accuracy: '91.5%', status: 'deployed' },
];

export function MLNotebookIntegrated() {
  const [runtime, setRuntime] = useState('gpu');
  const [deploymentOpen, setDeploymentOpen] = useState(false);
  const [cells, setCells] = useState(sampleCells);
  const [leftTab, setLeftTab] = useState('datasets');
  const [rightTab, setRightTab] = useState('monitor');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-[calc(100vh-72px)] bg-[#0B1B34]">
      {/* Left Sidebar */}
      <div className="w-72 bg-[#0f1f38] border-r border-[#1a2840] flex flex-col overflow-hidden">
        <Tabs value={leftTab} onValueChange={setLeftTab} className="flex-1 flex flex-col">
          <TabsList className="grid grid-cols-4 bg-[#1a2332] border-b border-[#1a2840] rounded-none h-12">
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
              <SettingsIcon className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="datasets" className="flex-1 overflow-auto p-4 mt-0">
            <h4 className="text-xs font-medium text-gray-400 mb-3">INDIA POST DATA SOURCES</h4>
            <div className="space-y-2">
              {datasets.map((dataset, index) => (
                <div
                  key={index}
                  className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#F5C518]" />
                      <span className="text-sm text-gray-300">{dataset.name}</span>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-green-900/30 text-green-400">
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
                        : 'bg-blue-900/30 text-blue-400'
                    }`}>
                      {model.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="agents" className="flex-1 overflow-auto p-4 mt-0">
            <div className="text-center text-gray-500 text-sm py-8">
              No agents configured
            </div>
          </TabsContent>

          <TabsContent value="env" className="flex-1 overflow-auto p-4 mt-0">
            <div className="space-y-3">
              <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Python Version</div>
                <div className="text-sm text-gray-300">3.11.4</div>
              </div>
              <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Runtime</div>
                <div className="text-sm text-gray-300 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  GPU Active
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="h-14 bg-[#0f1f38] border-b border-[#1a2840] flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <FileCode className="w-5 h-5 text-[#F5C518]" />
            <span className="text-gray-300 font-medium">fraud_detection_notebook.ipynb</span>
          </div>

          <div className="flex items-center gap-3">
            <Select value={runtime} onValueChange={setRuntime}>
              <SelectTrigger className="w-32 h-9 bg-[#1a2840] border-[#2a3441] text-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                <SelectItem value="cpu">CPU</SelectItem>
                <SelectItem value="gpu">GPU</SelectItem>
                <SelectItem value="tpu">TPU</SelectItem>
              </SelectContent>
            </Select>

            <Button size="sm" variant="outline" className="h-9 border-[#2a3441] hover:bg-[#1a2840]">
              <Play className="w-4 h-4 mr-2" />
              Run All
            </Button>
            <Button size="sm" variant="outline" className="h-9 border-[#2a3441] hover:bg-[#1a2840]">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button
              size="sm"
              onClick={() => setDeploymentOpen(true)}
              className="h-9 bg-[#C21807] hover:bg-[#A11505] text-white"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Deploy
            </Button>
          </div>
        </div>

        {/* Notebook Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl text-white mb-2">India Post Fraud Detection Model</h1>
              <p className="text-gray-400 text-sm">
                Training ML model to detect fraudulent transactions in India Post banking system
              </p>
            </div>

            <div className="space-y-4">
              {cells.map((cell) => (
                <NotebookCell
                  key={cell.id}
                  {...cell}
                  onRun={() => console.log(`Running cell ${cell.id}`)}
                  onDelete={() => setCells(cells.filter(c => c.id !== cell.id))}
                />
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Button variant="outline" className="border-[#2a3441] hover:bg-[#1a2840]">
                <Plus className="w-4 h-4 mr-2" />
                Add Cell
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-[#0f1f38] border-l border-[#1a2840] flex flex-col overflow-hidden">
        <Tabs value={rightTab} onValueChange={setRightTab} className="flex-1 flex flex-col">
          <TabsList className="grid grid-cols-2 bg-[#1a2332] border-b border-[#1a2840] rounded-none h-12">
            <TabsTrigger value="monitor" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white gap-2">
              <Activity className="w-4 h-4" />
              Monitor
            </TabsTrigger>
            <TabsTrigger value="logs" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white gap-2">
              <Terminal className="w-4 h-4" />
              Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="monitor" className="flex-1 overflow-auto p-4 mt-0 space-y-4">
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
                  <ResponsiveContainer width="100%" height={60}>
                    <LineChart data={trainingData}>
                      <Line type="monotone" dataKey="loss" stroke="#F5C518" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Accuracy</span>
                    <span className="text-gray-300">97.8%</span>
                  </div>
                  <ResponsiveContainer width="100%" height={60}>
                    <LineChart data={trainingData}>
                      <Line type="monotone" dataKey="accuracy" stroke="#2E7D32" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-300 mb-3">System Resources</h4>
              <div className="space-y-3">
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
              </div>
            </div>
          </TabsContent>

          <TabsContent value="logs" className="flex-1 overflow-auto p-4 mt-0">
            <div className="space-y-2 text-xs font-mono">
              <div className="text-green-400">[14:23:45] Training started</div>
              <div className="text-blue-400">[14:24:12] Epoch 1/10 - Loss: 0.85</div>
              <div className="text-blue-400">[14:25:34] Epoch 5/10 - Loss: 0.28</div>
              <div className="text-green-400">[14:27:15] Training complete - 97.8%</div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Status Bar */}
        <div className="h-8 bg-[#0B1B34] border-t border-[#1a2840] flex items-center justify-between px-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>GPU Active</span>
          </div>
          <span>12.4 GB</span>
        </div>
      </div>

      <DeploymentModal
        isOpen={deploymentOpen}
        onClose={() => setDeploymentOpen(false)}
        modelName="Fraud Detection Model"
      />
    </div>
  );
}
