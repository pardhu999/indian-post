import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Database, 
  FileText, 
  Globe, 
  Activity, 
  ArrowRight, 
  Zap,
  Target,
  Shield,
  List,
  Brain,
  TrendingUp,
  Check,
  X,
  Plus,
  Search,
  Filter,
  ChevronLeft,
  Eye,
  HelpCircle,
  Table
} from 'lucide-react';
import { toast } from 'sonner';

interface IntentUnderstandingScreenProps {
  onComplete: (data: any) => void;
  onBack?: () => void;
}

export function IntentUnderstandingScreen({ onComplete, onBack }: IntentUnderstandingScreenProps) {
  const [prompt, setPrompt] = useState('');
  const [intentResult, setIntentResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [isDiscoveringInputs, setIsDiscoveringInputs] = useState(false);
  const [discoveredInputs, setDiscoveredInputs] = useState<any>(null);
  const [currentView, setCurrentView] = useState<'input' | 'analysis' | 'sources' | 'review'>('input');
  const [selectedTablePreview, setSelectedTablePreview] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for your agent');
      return;
    }

    setIsProcessing(true);
    setCurrentView('analysis');
    toast.info('Analyzing your requirements...');

    setTimeout(() => {
      const mockResult = {
        intent_id: `intent_${Date.now()}`,
        agent_id: `agent_${Date.now()}`,
        summary: 'Intelligent customer support agent for India Post services',
        goals: [
          'Handle customer queries about postal services',
          'Track shipment status in real-time',
          'Provide information on postal rates and timings',
          'Escalate complex issues to human agents'
        ],
        constraints: [
          'Must comply with India Post data policies',
          'Response time < 2 seconds',
          'Support English and Hindi languages'
        ],
        tasks: [
          { name: 'Query Classification', priority: 'high' },
          { name: 'Shipment Tracking', priority: 'high' },
          { name: 'Rate Calculation', priority: 'medium' },
          { name: 'Issue Escalation', priority: 'high' }
        ],
        complexity: 'Medium',
        confidence: 0.94
      };

      setIntentResult(mockResult);
      setIsProcessing(false);
      toast.success('Analysis complete!');
      
      setTimeout(() => {
        handleDiscoverInputs();
      }, 800);
    }, 2500);
  };

  const handleDiscoverInputs = () => {
    setIsDiscoveringInputs(true);
    setCurrentView('sources');
    toast.info('Discovering available data sources...');

    setTimeout(() => {
      const mockInputs = {
        databases: [
          { id: 'db1', name: 'India Post CRM Database', type: 'PostgreSQL', status: 'available', records: '2.4M' },
          { id: 'db2', name: 'Shipment Tracking DB', type: 'MongoDB', status: 'available', records: '5.1M' }
        ],
        apis: [
          { id: 'api1', name: 'India Post API', type: 'REST', status: 'available', endpoints: 24 },
          { id: 'api2', name: 'Payment Gateway API', type: 'REST', status: 'available', endpoints: 12 }
        ],
        files: [
          { id: 'file1', name: 'Postal Rates CSV', type: 'CSV', status: 'available', size: '2.4 MB' },
          { id: 'file2', name: 'Customer Data JSON', type: 'JSON', status: 'available', size: '12.8 MB' }
        ],
        knowledge: [
          { id: 'kb1', name: 'Support Documentation', type: 'Knowledge Base', status: 'available', articles: 342 },
          { id: 'kb2', name: 'FAQs Repository', type: 'Knowledge Base', status: 'available', articles: 156 }
        ]
      };

      setDiscoveredInputs(mockInputs);
      setIsDiscoveringInputs(false);
      toast.success('Data sources discovered!');
    }, 2000);
  };

  const toggleSource = (sourceId: string) => {
    const isCurrentlySelected = selectedSources.includes(sourceId);
    
    setSelectedSources(prev => 
      prev.includes(sourceId) 
        ? prev.filter(id => id !== sourceId)
        : [...prev, sourceId]
    );
    
    // Load table preview for databases
    const selectedDb = discoveredInputs?.databases?.find((db: any) => db.id === sourceId);
    if (selectedDb && !isCurrentlySelected) {
      // Loading preview when selecting a database
      loadTablePreview(selectedDb);
    } else if (isCurrentlySelected) {
      // Clear preview when deselecting
      setSelectedTablePreview(null);
    }
  };

  const loadTablePreview = (database: any) => {
    // Simulate loading table preview with column metadata
    const mockPreview = {
      tableName: database.name === 'India Post CRM Database' ? 'revenue_transactions' : 'shipment_tracking',
      columns: database.name === 'India Post CRM Database' ? [
        {
          name: 'transaction_id',
          type: 'integer',
          icon: '#',
          description: 'Unique identifier for each revenue transaction. Auto-incremented primary key used for tracking and referencing individual transactions.'
        },
        {
          name: 'customer_id',
          type: 'integer',
          icon: '#',
          description: 'Foreign key linking to the customer table. Identifies which customer initiated this transaction for analytics and customer relationship management.'
        },
        {
          name: 'amount',
          type: 'decimal',
          icon: 'T',
          description: 'Transaction amount in Indian Rupees (INR). Stores the monetary value with precision for accurate financial reporting and calculations.'
        },
        {
          name: 'transaction_date',
          type: 'timestamp',
          icon: '📅',
          description: 'Date and time when the transaction was processed. Used for temporal analysis, reporting, and audit trails of revenue collection.'
        },
        {
          name: 'status',
          type: 'varchar',
          icon: 'T',
          description: 'Current state of the transaction (e.g., completed, pending, failed). Enables filtering and monitoring of transaction lifecycles.'
        },
        {
          name: 'payment_method',
          type: 'varchar',
          icon: 'T',
          description: 'Method used for payment (e.g., card, UPI, cash, online). Helps analyze payment preferences and optimize payment gateway integrations.'
        }
      ] : [
        {
          name: 'shipment_id',
          type: 'string',
          icon: '#',
          description: 'Unique tracking number for the shipment. Used by customers and agents to track package location and delivery status.'
        },
        {
          name: 'origin',
          type: 'string',
          icon: 'T',
          description: 'Source location where the shipment originated. Critical for route optimization and delivery time estimation.'
        },
        {
          name: 'destination',
          type: 'string',
          icon: 'T',
          description: 'Target delivery location for the shipment. Used for routing, logistics planning, and estimated delivery calculations.'
        },
        {
          name: 'current_status',
          type: 'string',
          icon: 'T',
          description: 'Real-time status of the shipment (e.g., in-transit, delivered, delayed). Provides up-to-date tracking information for customers.'
        },
        {
          name: 'estimated_delivery',
          type: 'timestamp',
          icon: '📅',
          description: 'Predicted delivery date and time. Calculated based on distance, service type, and historical delivery patterns.'
        },
        {
          name: 'weight_kg',
          type: 'decimal',
          icon: 'T',
          description: 'Package weight in kilograms. Used for pricing calculations, capacity planning, and compliance with shipping regulations.'
        }
      ],
      sampleData: database.name === 'India Post CRM Database' ? [
        { transaction_id: '1001', customer_id: '5432', amount: '₹450.00', transaction_date: '2025-01-28 14:23', status: 'completed', payment_method: 'UPI' },
        { transaction_id: '1002', customer_id: '5433', amount: '₹1,200.00', transaction_date: '2025-01-28 15:10', status: 'completed', payment_method: 'Card' },
        { transaction_id: '1003', customer_id: '5434', amount: '₹75.00', transaction_date: '2025-01-29 09:45', status: 'pending', payment_method: 'Cash' },
        { transaction_id: '1004', customer_id: '5435', amount: '₹3,500.00', transaction_date: '2025-01-29 11:20', status: 'completed', payment_method: 'Online' }
      ] : [
        { shipment_id: 'IN2025012801', origin: 'Mumbai', destination: 'Delhi', current_status: 'In Transit', estimated_delivery: '2025-01-31', weight_kg: '2.5' },
        { shipment_id: 'IN2025012802', origin: 'Bangalore', destination: 'Chennai', current_status: 'Delivered', estimated_delivery: '2025-01-29', weight_kg: '1.2' },
        { shipment_id: 'IN2025012803', origin: 'Delhi', destination: 'Kolkata', current_status: 'Processing', estimated_delivery: '2025-02-02', weight_kg: '5.0' },
        { shipment_id: 'IN2025012804', origin: 'Hyderabad', destination: 'Pune', current_status: 'In Transit', estimated_delivery: '2025-01-30', weight_kg: '3.8' }
      ]
    };
    
    setSelectedTablePreview(mockPreview);
  };

  const handleProceed = () => {
    if (selectedSources.length === 0) {
      toast.error('Please select at least one data source');
      return;
    }

    setCurrentView('review');
  };

  const handleConfirmAndProceed = () => {
    if (intentResult) {
      toast.success('Configuration confirmed! Proceeding to Blueprint Planning');
      onComplete({
        intentId: intentResult.intent_id,
        agentId: intentResult.agent_id,
        summary: intentResult.summary,
        goals: intentResult.goals,
        constraints: intentResult.constraints,
        tasks: intentResult.tasks,
        complexity: intentResult.complexity,
        selectedInputs: selectedSources
      });
    }
  };

  // INPUT VIEW
  if (currentView === 'input') {
    return (
      <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
        <div className="max-w-5xl mx-auto px-8 py-6">
          {/* Hero Section */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 mb-4 shadow-xl shadow-blue-500/20">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
              Describe Your AI Agent
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">
              Tell us what you want your agent to do. Our AI will analyze your requirements 
              and design the perfect solution.
            </p>
          </div>

          {/* Main Input Card */}
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden bg-white/80 backdrop-blur-sm mb-6">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-0.5">Agent Description</h3>
                  <p className="text-xs text-slate-500">Be as detailed as possible for best results</p>
                </div>
                <Badge className="bg-blue-50 text-blue-600 border-blue-200 px-3 py-1.5 text-xs">
                  <Brain className="w-3 h-3 mr-1.5" />
                  AI-Powered
                </Badge>
              </div>

              <Textarea
                value={prompt}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt(e.target.value)}
                placeholder="Example: Create an intelligent customer support agent for India Post that can handle queries, track shipments, provide rate information, and escalate complex issues to human agents. It should support English and Hindi, respond within 2 seconds, and comply with data policies."
                className="min-h-[200px] bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 resize-none text-sm leading-relaxed rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <div className={`w-1.5 h-1.5 rounded-full ${prompt.length > 100 ? 'bg-green-500' : 'bg-slate-300'}`} />
                    <span>{prompt.length} characters</span>
                  </div>
                  {prompt.length > 100 && (
                    <Badge className="bg-green-50 text-green-600 border-green-200 text-xs">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Ready
                    </Badge>
                  )}
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={isProcessing || prompt.length < 50}
                  className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 hover:from-blue-600 hover:via-indigo-600 hover:to-violet-600 text-white px-6 py-5 text-sm font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/30 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Analyze Requirements
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick Templates */}
          <div>
            <div className="text-center mb-4">
              <h3 className="text-xs font-semibold text-slate-900 mb-1">Quick Start Templates</h3>
              <p className="text-[10px] text-slate-500">Click to use a pre-built template</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  title: 'Customer Support Agent',
                  desc: 'Handle customer inquiries and support tickets',
                  template: 'Create a customer support agent for India Post that can handle queries about postal services, track shipments, provide rate information, and escalate complex issues.'
                },
                {
                  title: 'Data Analysis Agent',
                  desc: 'Analyze data and generate insights',
                  template: 'Build a data analysis agent that can process customer data, generate reports, identify trends, and provide actionable insights for India Post operations.'
                },
                {
                  title: 'Document Processor',
                  desc: 'Process and classify documents automatically',
                  template: 'Design a document processing agent that can automatically classify, extract data from, and route India Post documents like shipping labels and invoices.'
                }
              ].map((template, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(template.template)}
                  className="p-4 bg-white border-2 border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all hover:shadow-md hover:shadow-blue-500/10 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-1.5 text-sm">{template.title}</h4>
                  <p className="text-xs text-slate-500">{template.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ANALYSIS VIEW
  if (currentView === 'analysis') {
    if (!intentResult) {
      return (
        <div className="h-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-ping opacity-20" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 flex items-center justify-center">
                <Brain className="w-12 h-12 text-white animate-pulse" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Requirements</h3>
            <p className="text-slate-600">AI is processing your description...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
        <div className="max-w-6xl mx-auto px-8 py-12">
          {/* Success Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-500 mb-6 shadow-2xl shadow-green-500/25">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Analysis Complete!
            </h1>
            <p className="text-lg text-slate-600">
              We've extracted {intentResult.goals.length + intentResult.tasks.length} requirements from your description
            </p>
          </div>

          {/* Agent IDs */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
              <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">Intent ID</div>
              <div className="text-blue-900 font-mono text-lg font-bold">{intentResult.intent_id}</div>
            </Card>
            <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 p-6">
              <div className="text-xs font-semibold text-violet-600 uppercase tracking-wider mb-2">Agent ID</div>
              <div className="text-violet-900 font-mono text-lg font-bold">{intentResult.agent_id}</div>
            </Card>
          </div>

          {/* Summary */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-white" />
                <h3 className="text-white font-bold text-lg">Agent Summary</h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-slate-700 text-lg leading-relaxed">{intentResult.summary}</p>
            </div>
          </Card>

          {/* Goals & Constraints Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Goals */}
            <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Goals</h3>
                  <Badge className="ml-auto bg-white/20 text-white border-white/30">
                    {intentResult.goals.length}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {intentResult.goals.map((goal: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100">
                      <div className="w-6 h-6 rounded-lg bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-700 leading-relaxed">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Constraints */}
            <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Constraints</h3>
                  <Badge className="ml-auto bg-white/20 text-white border-white/30">
                    {intentResult.constraints.length}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {intentResult.constraints.map((constraint: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100">
                      <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Shield className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-700 leading-relaxed">{constraint}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Tasks */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-violet-500 to-purple-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <List className="w-5 h-5 text-white" />
                <h3 className="text-white font-bold text-lg">Tasks</h3>
                <Badge className="ml-auto bg-white/20 text-white border-white/30">
                  {intentResult.tasks.length}
                </Badge>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {intentResult.tasks.map((task: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-700 font-medium">{task.name}</span>
                    <Badge className={`${
                      task.priority === 'high' 
                        ? 'bg-red-100 text-red-700 border-red-200' 
                        : 'bg-amber-100 text-amber-700 border-amber-200'
                    }`}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
              <div className="text-sm font-semibold text-blue-600 mb-2">Complexity</div>
              <div className="text-3xl font-bold text-blue-900">{intentResult.complexity}</div>
            </Card>
            <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-6">
              <div className="text-sm font-semibold text-green-600 mb-2">Confidence Score</div>
              <div className="text-3xl font-bold text-green-900">{(intentResult.confidence * 100).toFixed(0)}%</div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // SOURCES VIEW
  if (currentView === 'sources') {
    return (
      <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
        <div className="max-w-6xl mx-auto px-8 py-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 mb-4 shadow-xl shadow-blue-500/20">
              <Database className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
              Select Data Sources
            </h1>
            <p className="text-sm text-slate-600">
              Choose the data sources your agent will use
            </p>
          </div>

          {isDiscoveringInputs ? (
            <div className="text-center py-12">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-ping opacity-20" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 flex items-center justify-center">
                  <Search className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Discovering Data Sources</h3>
              <p className="text-sm text-slate-600">Scanning available databases, APIs, and files...</p>
            </div>
          ) : discoveredInputs ? (
            <>
              {/* Selection Summary */}
              <div className="mb-6">
                <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 p-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs opacity-90">Selected Sources</div>
                        <div className="text-xl font-bold">{selectedSources.length} / {
                          (discoveredInputs.databases?.length || 0) + 
                          (discoveredInputs.apis?.length || 0) + 
                          (discoveredInputs.files?.length || 0) +
                          (discoveredInputs.knowledge?.length || 0)
                        }</div>
                      </div>
                    </div>
                    <Button
                      onClick={handleProceed}
                      disabled={selectedSources.length === 0}
                      className="bg-white text-blue-600 hover:bg-white/90 font-semibold px-6 py-2 text-sm rounded-lg shadow-md disabled:opacity-50"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Source Categories */}
              <div className="space-y-4">
                {/* Databases */}
                {discoveredInputs.databases?.length > 0 && (
                  <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-white" />
                        <h3 className="text-white font-bold text-sm">Databases</h3>
                        <Badge className="ml-auto bg-white/20 text-white border-white/30 text-xs">
                          {discoveredInputs.databases.length}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {discoveredInputs.databases.map((db: any) => (
                          <button
                            key={db.id}
                            onClick={() => toggleSource(db.id)}
                            className={`p-3 rounded-xl border-2 transition-all text-left ${
                              selectedSources.includes(db.id)
                                ? 'border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10'
                                : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  selectedSources.includes(db.id) 
                                    ? 'bg-blue-500' 
                                    : 'bg-slate-100'
                                }`}>
                                  <Database className={`w-4 h-4 ${
                                    selectedSources.includes(db.id) ? 'text-white' : 'text-slate-600'
                                  }`} />
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-900 text-sm">{db.name}</div>
                                  <div className="text-[10px] text-slate-500">{db.type}</div>
                                </div>
                              </div>
                              {selectedSources.includes(db.id) && (
                                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                              <TrendingUp className="w-3 h-3" />
                              <span>{db.records} records</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                )}

                {/* APIs */}
                {discoveredInputs.apis?.length > 0 && (
                  <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-white" />
                        <h3 className="text-white font-bold text-sm">APIs</h3>
                        <Badge className="ml-auto bg-white/20 text-white border-white/30 text-xs">
                          {discoveredInputs.apis.length}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {discoveredInputs.apis.map((api: any) => (
                          <button
                            key={api.id}
                            onClick={() => toggleSource(api.id)}
                            className={`p-3 rounded-xl border-2 transition-all text-left ${
                              selectedSources.includes(api.id)
                                ? 'border-green-500 bg-green-50 shadow-md shadow-green-500/10'
                                : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  selectedSources.includes(api.id) 
                                    ? 'bg-green-500' 
                                    : 'bg-slate-100'
                                }`}>
                                  <Globe className={`w-4 h-4 ${
                                    selectedSources.includes(api.id) ? 'text-white' : 'text-slate-600'
                                  }`} />
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-900 text-sm">{api.name}</div>
                                  <div className="text-[10px] text-slate-500">{api.type}</div>
                                </div>
                              </div>
                              {selectedSources.includes(api.id) && (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                              <Zap className="w-3 h-3" />
                              <span>{api.endpoints} endpoints</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                )}

                {/* Files */}
                {discoveredInputs.files?.length > 0 && (
                  <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden">
                    <div className="bg-gradient-to-r from-violet-500 to-purple-500 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-white" />
                        <h3 className="text-white font-bold text-sm">Files</h3>
                        <Badge className="ml-auto bg-white/20 text-white border-white/30 text-xs">
                          {discoveredInputs.files.length}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {discoveredInputs.files.map((file: any) => (
                          <button
                            key={file.id}
                            onClick={() => toggleSource(file.id)}
                            className={`p-3 rounded-xl border-2 transition-all text-left ${
                              selectedSources.includes(file.id)
                                ? 'border-violet-500 bg-violet-50 shadow-md shadow-violet-500/10'
                                : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  selectedSources.includes(file.id) 
                                    ? 'bg-violet-500' 
                                    : 'bg-slate-100'
                                }`}>
                                  <FileText className={`w-4 h-4 ${
                                    selectedSources.includes(file.id) ? 'text-white' : 'text-slate-600'
                                  }`} />
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-900 text-sm">{file.name}</div>
                                  <div className="text-[10px] text-slate-500">{file.type}</div>
                                </div>
                              </div>
                              {selectedSources.includes(file.id) && (
                                <CheckCircle2 className="w-5 h-5 text-violet-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                              <Activity className="w-3 h-3" />
                              <span>{file.size}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                )}

                {/* Knowledge Bases */}
                {discoveredInputs.knowledge?.length > 0 && (
                  <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-white" />
                        <h3 className="text-white font-bold text-sm">Knowledge Bases</h3>
                        <Badge className="ml-auto bg-white/20 text-white border-white/30 text-xs">
                          {discoveredInputs.knowledge.length}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {discoveredInputs.knowledge.map((kb: any) => (
                          <button
                            key={kb.id}
                            onClick={() => toggleSource(kb.id)}
                            className={`p-3 rounded-xl border-2 transition-all text-left ${
                              selectedSources.includes(kb.id)
                                ? 'border-amber-500 bg-amber-50 shadow-md shadow-amber-500/10'
                                : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  selectedSources.includes(kb.id) 
                                    ? 'bg-amber-500' 
                                    : 'bg-slate-100'
                                }`}>
                                  <Brain className={`w-4 h-4 ${
                                    selectedSources.includes(kb.id) ? 'text-white' : 'text-slate-600'
                                  }`} />
                                </div>
                                <div>
                                  <div className="font-semibold text-slate-900 text-sm">{kb.name}</div>
                                  <div className="text-[10px] text-slate-500">{kb.type}</div>
                                </div>
                              </div>
                              {selectedSources.includes(kb.id) && (
                                <CheckCircle2 className="w-5 h-5 text-amber-500" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                              <FileText className="w-3 h-3" />
                              <span>{kb.articles} articles</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                )}

                {/* Live Preview Section */}
                {selectedTablePreview && (
                  <div className="mt-6">
                    <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden border border-slate-200">
                      {/* Live Preview Header */}
                      <div className="px-6 py-4 border-b border-slate-200 bg-white">
                        <div className="flex items-center gap-2.5">
                          <Eye className="w-5 h-5 text-slate-700" />
                          <h3 className="text-slate-900 font-bold text-base">Live Preview</h3>
                        </div>
                      </div>

                      {/* Table Name */}
                      <div className="px-6 py-3 bg-slate-50/50 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <Table className="w-4 h-4 text-slate-500" />
                          <span className="text-slate-700 font-mono text-sm">
                            {selectedTablePreview.tableName}
                          </span>
                        </div>
                      </div>

                      {/* Column Metadata */}
                      <div className="px-6 py-6">
                        <h4 className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-4">
                          Column Metadata
                        </h4>
                        <div className="space-y-3">
                          {selectedTablePreview.columns.map((column: any, idx: number) => (
                            <div 
                              key={idx} 
                              className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all"
                            >
                              <div className="flex items-start gap-3">
                                {/* Icon */}
                                <div className="w-9 h-9 rounded-lg bg-slate-50 group-hover:bg-slate-100 flex items-center justify-center flex-shrink-0 transition-colors">
                                  <span className="text-slate-700 font-mono text-base font-bold">
                                    {column.icon}
                                  </span>
                                </div>
                                
                                {/* Column Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="font-mono text-sm font-semibold text-slate-900 mb-1">
                                    {column.name}
                                  </div>
                                  <div className="text-xs text-slate-500 mb-3">
                                    {column.type}
                                  </div>
                                  
                                  {/* AI-Generated Description */}
                                  <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-lg px-3 py-2.5 border border-slate-100">
                                    <div className="flex items-start gap-2">
                                      <HelpCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                                      <p>{column.description}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sample Data */}
                      <div className="px-6 pb-6">
                        <h4 className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-4">
                          Sample Data ({selectedTablePreview.sampleData.length} rows)
                        </h4>
                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200">
                                {selectedTablePreview.columns.map((column: any, idx: number) => (
                                  <th 
                                    key={idx} 
                                    className="px-4 py-3 text-left font-semibold text-slate-700 font-mono text-xs whitespace-nowrap"
                                  >
                                    {column.name}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="bg-white">
                              {selectedTablePreview.sampleData.map((row: any, rowIdx: number) => (
                                <tr 
                                  key={rowIdx} 
                                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors"
                                >
                                  {selectedTablePreview.columns.map((column: any, colIdx: number) => (
                                    <td 
                                      key={colIdx} 
                                      className="px-4 py-3 text-slate-700 font-mono text-xs whitespace-nowrap"
                                    >
                                      {row[column.name]}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      </div>
    );
  }

  // REVIEW VIEW
  if (currentView === 'review') {
    return (
      <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
        <div className="max-w-5xl mx-auto px-8 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-green-500 to-emerald-500 mb-6 shadow-2xl shadow-green-500/25">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Review Configuration
            </h1>
            <p className="text-lg text-slate-600">
              Confirm your settings before proceeding to Blueprint Planning
            </p>
          </div>

          {/* Summary Card */}
          <Card className="border-0 shadow-2xl rounded-3xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 p-8 mb-8 text-white">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-sm opacity-80 mb-2">Goals</div>
                <div className="text-4xl font-bold">{intentResult.goals.length}</div>
              </div>
              <div>
                <div className="text-sm opacity-80 mb-2">Data Sources</div>
                <div className="text-4xl font-bold">{selectedSources.length}</div>
              </div>
              <div>
                <div className="text-sm opacity-80 mb-2">Confidence</div>
                <div className="text-4xl font-bold">{(intentResult.confidence * 100).toFixed(0)}%</div>
              </div>
            </div>
          </Card>

          {/* Quick Summary */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Agent Summary</h3>
            <p className="text-slate-700 text-lg leading-relaxed">{intentResult.summary}</p>
          </Card>

          {/* Goals Preview */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Key Goals</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {intentResult.goals.slice(0, 4).map((goal: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{goal}</span>
                </div>
              ))}
            </div>
            {intentResult.goals.length > 4 && (
              <p className="text-sm text-slate-500 mt-4 text-center">
                +{intentResult.goals.length - 4} more goals
              </p>
            )}
          </Card>

          {/* Selected Sources */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Selected Data Sources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedSources.map((sourceId: string) => {
                const allSources = [
                  ...(discoveredInputs?.databases || []),
                  ...(discoveredInputs?.apis || []),
                  ...(discoveredInputs?.files || []),
                  ...(discoveredInputs?.knowledge || [])
                ];
                const source = allSources.find((s: any) => s.id === sourceId);
                
                return source ? (
                  <div key={sourceId} className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-900 truncate">{source.name}</div>
                      <div className="text-xs text-slate-500">{source.type}</div>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentView('sources')}
              className="px-8 py-6 text-base border-2 border-slate-300 hover:bg-slate-100"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Back to Sources
            </Button>

            <Button
              onClick={handleConfirmAndProceed}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-12 py-6 text-base font-bold rounded-xl shadow-2xl shadow-green-500/30 transition-all hover:shadow-3xl hover:scale-105"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Confirm & Proceed
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}