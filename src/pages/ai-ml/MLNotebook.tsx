import { useState } from 'react';
import { NotebookCell } from '../../components/features/ml-notebook/NotebookCell';
import { MLLeftSidebar } from '../../components/features/ml-notebook/MLLeftSidebar';
import { MLRightSidebar } from '../../components/features/ml-notebook/MLRightSidebar';
import { BottomConsole } from '../../components/features/ml-notebook/BottomConsole';
import { DeploymentModal } from '../../components/features/ml-notebook/DeploymentModal';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  Play, 
  Square, 
  Save, 
  Share2, 
  Rocket, 
  Plus,
  FileCode,
  ChevronDown,
  Download,
  Upload,
  Copy,
  Trash2,
  Settings,
  Terminal,
  RefreshCw,
  FileJson,
  Database,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  Code2,
  FileText,
  FolderOpen,
  GitBranch,
  Sparkles,
  Eye,
  Maximize2,
  RotateCcw
} from 'lucide-react';
import { toast } from 'sonner';

interface Cell {
  id: string;
  type: 'code' | 'markdown';
  language?: 'python' | 'r' | 'sql';
  content: string;
  output?: string;
  executionTime?: number;
  isRunning?: boolean;
}

const initialCells: Cell[] = [
  {
    id: '1',
    type: 'code',
    language: 'python',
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
    type: 'code',
    language: 'python',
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
    type: 'markdown',
    content: `## Data Preprocessing

We'll prepare the data for model training by:
1. Handling missing values
2. Encoding categorical features
3. Scaling numerical features
4. Splitting into train/test sets`,
  },
  {
    id: '4',
    type: 'code',
    language: 'python',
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
    type: 'code',
    language: 'python',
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

export function MLNotebook() {
  const [runtime, setRuntime] = useState('gpu');
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [deploymentOpen, setDeploymentOpen] = useState(false);
  const [cells, setCells] = useState<Cell[]>(initialCells);
  const [notebookName, setNotebookName] = useState('fraud_detection_notebook.ipynb');
  const [isSaved, setIsSaved] = useState(true);
  const [isRunningAll, setIsRunningAll] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showNewNotebookDialog, setShowNewNotebookDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [newNotebookName, setNewNotebookName] = useState('');
  const [kernelStatus, setKernelStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const [executionCount, setExecutionCount] = useState(5);

  // Runtime change handler
  const handleRuntimeChange = (value: string) => {
    setRuntime(value);
    toast.loading(`Switching to ${value.toUpperCase()} runtime...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Runtime switched to ${value.toUpperCase()}`);
    }, 1500);
  };

  // Run all cells
  const handleRunAll = () => {
    setIsRunningAll(true);
    setKernelStatus('busy');
    toast.loading('Executing all cells...', { duration: 3000 });
    
    setTimeout(() => {
      setIsRunningAll(false);
      setKernelStatus('idle');
      toast.success(`All ${cells.length} cells executed successfully!`);
      setExecutionCount(executionCount + cells.length);
    }, 3000);
  };

  // Stop execution
  const handleStop = () => {
    setIsRunningAll(false);
    setKernelStatus('idle');
    toast.info('Execution stopped');
  };

  // Save notebook
  const handleSave = () => {
    toast.loading('Saving notebook...', { duration: 1000 });
    setTimeout(() => {
      setIsSaved(true);
      toast.success(`Notebook "${notebookName}" saved successfully!`);
    }, 1000);
  };

  // Share notebook
  const handleShare = () => {
    setShowShareDialog(true);
  };

  const handleShareConfirm = (method: string) => {
    toast.success(`Sharing notebook via ${method}...`);
    setShowShareDialog(false);
  };

  // Deploy as agent
  const handleDeploy = () => {
    setDeploymentOpen(true);
  };

  // New notebook
  const handleNewNotebook = () => {
    setShowNewNotebookDialog(true);
  };

  const handleCreateNotebook = () => {
    if (!newNotebookName.trim()) {
      toast.error('Please enter a notebook name');
      return;
    }
    
    toast.success(`New notebook "${newNotebookName}" created!`);
    setNotebookName(newNotebookName);
    setCells([]);
    setNewNotebookName('');
    setShowNewNotebookDialog(false);
    setIsSaved(true);
  };

  // Cell operations
  const handleRunCell = (cellId: string) => {
    setCells(cells.map(cell => 
      cell.id === cellId ? { ...cell, isRunning: true } : cell
    ));
    
    toast.loading(`Executing cell ${cellId}...`, { duration: 1500 });
    
    setTimeout(() => {
      setCells(cells.map(cell => 
        cell.id === cellId 
          ? { 
              ...cell, 
              isRunning: false, 
              output: cell.output || 'Execution completed',
              executionTime: Math.floor(Math.random() * 2000) + 100
            } 
          : cell
      ));
      setKernelStatus('idle');
      toast.success(`Cell ${cellId} executed successfully`);
      setExecutionCount(executionCount + 1);
      setIsSaved(false);
    }, 1500);
  };

  const handleDeleteCell = (cellId: string) => {
    setCells(cells.filter(c => c.id !== cellId));
    toast.success(`Cell ${cellId} deleted`);
    setIsSaved(false);
  };

  const handleAddCell = (type: 'code' | 'markdown' = 'code') => {
    const newCell: Cell = {
      id: String(cells.length + 1),
      type,
      language: type === 'code' ? 'python' : undefined,
      content: type === 'code' ? '# Write your code here\n' : '# Write markdown here\n',
    };
    setCells([...cells, newCell]);
    toast.success(`${type === 'code' ? 'Code' : 'Markdown'} cell added`);
    setIsSaved(false);
  };

  const handleCellContentChange = (cellId: string, content: string) => {
    setCells(cells.map(cell => 
      cell.id === cellId ? { ...cell, content } : cell
    ));
    setIsSaved(false);
  };

  // Export notebook
  const handleExport = () => {
    setShowExportDialog(true);
  };

  const handleExportConfirm = (format: string) => {
    toast.loading(`Exporting notebook as ${format}...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Notebook exported as ${format}! Downloading...`);
      setShowExportDialog(false);
    }, 1500);
  };

  // Import notebook
  const handleImport = () => {
    setShowImportDialog(true);
  };

  const handleImportConfirm = () => {
    toast.loading('Importing notebook...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Notebook imported successfully!');
      setShowImportDialog(false);
    }, 1500);
  };

  // Clear all outputs
  const handleClearOutputs = () => {
    setCells(cells.map(cell => ({ ...cell, output: undefined, executionTime: undefined })));
    toast.success('All outputs cleared');
  };

  // Restart kernel
  const handleRestartKernel = () => {
    setKernelStatus('busy');
    toast.loading('Restarting kernel...', { duration: 2000 });
    setTimeout(() => {
      setKernelStatus('idle');
      setExecutionCount(0);
      handleClearOutputs();
      toast.success('Kernel restarted successfully');
    }, 2000);
  };

  // Toggle console
  const handleToggleConsole = () => {
    setConsoleOpen(!consoleOpen);
    toast.info(consoleOpen ? 'Console closed' : 'Console opened');
  };

  // Settings
  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  // Duplicate notebook
  const handleDuplicate = () => {
    toast.success(`Notebook duplicated as "${notebookName.replace('.ipynb', '_copy.ipynb')}"`);
  };

  // Download notebook
  const handleDownload = () => {
    toast.loading('Preparing download...', { duration: 1000 });
    setTimeout(() => {
      toast.success('Notebook downloaded!');
    }, 1000);
  };

  // Rename notebook
  const handleRename = () => {
    const newName = prompt('Enter new notebook name:', notebookName);
    if (newName && newName.trim()) {
      setNotebookName(newName);
      toast.success(`Notebook renamed to "${newName}"`);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-72px)] bg-[#0B1B34]">
      {/* Top Toolbar */}
      <div className="h-14 bg-[#0f1f38] border-b border-[#1a2840] flex items-center justify-between px-3 sm:px-6 gap-2">
        <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
          <FileCode className="w-5 h-5 text-[#F5C518] flex-shrink-0" />
          <button
            onClick={handleRename}
            className="text-gray-300 font-medium hover:text-white transition-colors truncate"
            title="Click to rename"
          >
            {notebookName}
          </button>
          {!isSaved && (
            <Badge variant="outline" className="text-xs border-yellow-500 text-yellow-500 hidden sm:inline-flex">
              Unsaved
            </Badge>
          )}
          <Badge 
            variant="outline" 
            className={`text-xs hidden md:inline-flex ${
              kernelStatus === 'idle' ? 'border-green-500 text-green-500' :
              kernelStatus === 'busy' ? 'border-yellow-500 text-yellow-500' :
              'border-red-500 text-red-500'
            }`}
          >
            {kernelStatus === 'idle' ? '● Idle' : kernelStatus === 'busy' ? '● Busy' : '● Error'}
          </Badge>
          <span className="text-xs text-gray-500 hidden lg:inline">
            Executions: {executionCount}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Runtime Selector */}
          <Select value={runtime} onValueChange={handleRuntimeChange}>
            <SelectTrigger className="w-32 h-9 bg-[#1a2840] border-[#2a3441] text-gray-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1a2840] border-[#2a3441]">
              <SelectItem value="cpu">CPU Runtime</SelectItem>
              <SelectItem value="gpu">GPU Runtime</SelectItem>
              <SelectItem value="tpu">TPU Runtime</SelectItem>
            </SelectContent>
          </Select>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
              onClick={handleRunAll}
              disabled={isRunningAll}
            >
              <Play className={`w-4 h-4 mr-2 ${isRunningAll ? 'animate-pulse' : ''}`} />
              {isRunningAll ? 'Running...' : 'Run All'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
              onClick={handleStop}
              disabled={!isRunningAll}
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
              onClick={handleSave}
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>

            {/* More Options Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
                >
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[#1a2840] border-[#2a3441]">
                <DropdownMenuItem onClick={handleExport} className="text-gray-300 cursor-pointer">
                  <Download className="w-4 h-4 mr-2" />
                  Export Notebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleImport} className="text-gray-300 cursor-pointer">
                  <Upload className="w-4 h-4 mr-2" />
                  Import Notebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDuplicate} className="text-gray-300 cursor-pointer">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDownload} className="text-gray-300 cursor-pointer">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[#2a3441]" />
                <DropdownMenuItem onClick={handleClearOutputs} className="text-gray-300 cursor-pointer">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All Outputs
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleRestartKernel} className="text-gray-300 cursor-pointer">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Restart Kernel
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[#2a3441]" />
                <DropdownMenuItem onClick={handleSettings} className="text-gray-300 cursor-pointer">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              size="sm"
              variant="outline"
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
              onClick={handleToggleConsole}
            >
              <Terminal className="w-4 h-4 mr-2" />
              Console
            </Button>
            <Button
              size="sm"
              onClick={handleDeploy}
              className="h-9 bg-[#C21807] hover:bg-[#A11505] text-white"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Deploy
            </Button>
            <Button
              size="sm"
              onClick={handleNewNotebook}
              className="h-9 bg-[#F5C518] hover:bg-[#D4A815] text-[#0B1B34]"
            >
              <Plus className="w-4 h-4 mr-2" />
              New
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="hidden lg:block">
          <MLLeftSidebar />
        </div>

        {/* Notebook Editor */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-3 sm:p-6">
            {/* Notebook Header */}
            <div className="mb-6">
              <h1 className="text-2xl text-white mb-2">India Post Fraud Detection Model</h1>
              <p className="text-gray-400 text-sm">
                Training a machine learning model to detect fraudulent transactions in the India Post banking system
              </p>
            </div>

            {/* Notebook Cells */}
            <div className="space-y-4">
              {cells.map((cell) => (
                <NotebookCell
                  key={cell.id}
                  {...cell}
                  onRun={() => handleRunCell(cell.id)}
                  onDelete={() => handleDeleteCell(cell.id)}
                  onContentChange={(content) => handleCellContentChange(cell.id, content)}
                />
              ))}
            </div>

            {/* Add Cell Buttons */}
            <div className="mt-6 flex justify-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-[#2a3441] hover:bg-[#1a2840]"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Cell
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-[#1a2840] border-[#2a3441]">
                  <DropdownMenuItem 
                    onClick={() => handleAddCell('code')}
                    className="text-gray-300 cursor-pointer"
                  >
                    <Code2 className="w-4 h-4 mr-2" />
                    Code Cell
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleAddCell('markdown')}
                    className="text-gray-300 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Markdown Cell
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hidden xl:block">
          <MLRightSidebar />
        </div>
      </div>

      {/* Bottom Console */}
      <BottomConsole 
        isOpen={consoleOpen} 
        onToggle={handleToggleConsole} 
      />

      {/* Deployment Modal */}
      <DeploymentModal
        isOpen={deploymentOpen}
        onClose={() => setDeploymentOpen(false)}
        modelName="Fraud Detection Model"
      />

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Share Notebook</DialogTitle>
            <DialogDescription className="text-gray-400">
              Choose how to share this notebook
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {['Email', 'Link', 'Teams', 'Export'].map((method) => (
              <Button
                key={method}
                variant="outline"
                className="w-full justify-start border-[#2a3441] hover:bg-[#0f1f38] text-gray-300"
                onClick={() => handleShareConfirm(method)}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share via {method}
              </Button>
            ))}
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowShareDialog(false)} 
            className="w-full border-[#2a3441] text-gray-300"
          >
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* New Notebook Dialog */}
      <Dialog open={showNewNotebookDialog} onOpenChange={setShowNewNotebookDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Create New Notebook</DialogTitle>
            <DialogDescription className="text-gray-400">
              Enter a name for your new notebook
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-gray-300">Notebook Name</Label>
              <Input
                value={newNotebookName}
                onChange={(e) => setNewNotebookName(e.target.value)}
                placeholder="e.g., sentiment_analysis.ipynb"
                className="mt-2 bg-[#0f1f38] border-[#2a3441] text-gray-300"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowNewNotebookDialog(false)} 
              className="flex-1 border-[#2a3441] text-gray-300"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleCreateNotebook} 
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Create
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Export Notebook</DialogTitle>
            <DialogDescription className="text-gray-400">
              Choose export format
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {[
              { format: 'Jupyter Notebook (.ipynb)', icon: FileCode },
              { format: 'Python Script (.py)', icon: Code2 },
              { format: 'HTML (.html)', icon: FileText },
              { format: 'PDF (.pdf)', icon: FileText },
              { format: 'Markdown (.md)', icon: FileText },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.format}
                  variant="outline"
                  className="w-full justify-start border-[#2a3441] hover:bg-[#0f1f38] text-gray-300"
                  onClick={() => handleExportConfirm(item.format)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.format}
                </Button>
              );
            })}
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowExportDialog(false)} 
            className="w-full border-[#2a3441] text-gray-300"
          >
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* Import Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Import Notebook</DialogTitle>
            <DialogDescription className="text-gray-400">
              Upload a Jupyter notebook file
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="border-2 border-dashed border-[#2a3441] rounded-lg p-8 text-center hover:border-[#C21807]/50 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-300 mb-2">Click to upload or drag and drop</p>
              <p className="text-sm text-gray-500">.ipynb files only</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowImportDialog(false)} 
              className="flex-1 border-[#2a3441] text-gray-300"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleImportConfirm} 
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Import
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Notebook Settings</DialogTitle>
            <DialogDescription className="text-gray-400">
              Configure notebook preferences
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-gray-300">Auto-save Interval</Label>
              <Select defaultValue="5min">
                <SelectTrigger className="mt-2 bg-[#0f1f38] border-[#2a3441] text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                  <SelectItem value="1min">Every 1 minute</SelectItem>
                  <SelectItem value="5min">Every 5 minutes</SelectItem>
                  <SelectItem value="10min">Every 10 minutes</SelectItem>
                  <SelectItem value="off">Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-gray-300">Theme</Label>
              <Select defaultValue="dark">
                <SelectTrigger className="mt-2 bg-[#0f1f38] border-[#2a3441] text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button 
            onClick={() => setShowSettingsDialog(false)} 
            className="w-full bg-[#C21807] hover:bg-[#A11505]"
          >
            Save Settings
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
