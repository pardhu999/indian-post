import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Sparkles, CheckCircle2, AlertCircle, Database, FileText, Globe, Activity, ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';

interface IntentUnderstandingScreenProps {
  onComplete: (data: any) => void;
}

// Workflow Steps Component
function WorkflowStepper({ currentStep }: { currentStep: number }) {
  const steps = [
    { id: 1, name: 'Intent Understanding', status: 'IN PROGRESS' },
    { id: 2, name: 'Blueprint Planning', status: 'PENDING' },
    { id: 3, name: 'Policy Validation', status: 'PENDING' },
    { id: 4, name: 'Code Generation', status: 'PENDING' },
    { id: 5, name: 'SCM Operations', status: 'PENDING' },
    { id: 6, name: 'Build & Deploy', status: 'PENDING' },
    { id: 7, name: 'Deployment Details', status: 'PENDING' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-18 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-2 relative">
                {/* Step Circle */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    step.id === currentStep
                      ? 'border-[#3B82F6] bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
                      : step.id < currentStep
                      ? 'border-[#10B981] bg-[#10B981] text-white'
                      : 'border-gray-300 bg-white text-gray-400'
                  }`}
                >
                  {step.id < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>
                
                {/* Step Label */}
                <div className="absolute top-12 w-32 text-center">
                  <div
                    className={`text-xs font-medium mb-0.5 ${
                      step.id === currentStep ? 'text-[#3B82F6]' : 'text-gray-600'
                    }`}
                  >
                    {step.name}
                  </div>
                  <div
                    className={`text-[10px] uppercase tracking-wider ${
                      step.id === currentStep ? 'text-[#3B82F6]' : 'text-gray-400'
                    }`}
                  >
                    {step.status}
                  </div>
                </div>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 bg-gray-200 relative top-[1px]">
                  <div
                    className={`h-full transition-all ${
                      step.id < currentStep ? 'bg-[#10B981]' : 'bg-gray-200'
                    }`}
                    style={{ width: step.id < currentStep ? '100%' : '0%' }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function IntentUnderstandingScreen({ onComplete }: IntentUnderstandingScreenProps) {
  const [prompt, setPrompt] = useState('');
  const [intentResult, setIntentResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [isDiscoveringInputs, setIsDiscoveringInputs] = useState(false);
  const [discoveredInputs, setDiscoveredInputs] = useState<any>(null);
  const [inputMode, setInputMode] = useState<'standard' | 'interactive'>('standard');

  const handleStandardMode = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for your agent');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing intent...');

    // Simulate API call to /intent/understand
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
        confidence: 0.92
      };

      setIntentResult(mockResult);
      setIsProcessing(false);
      toast.success('Intent understood successfully');
      
      // Auto-discover input sources after intent is understood
      setTimeout(() => {
        handleDiscoverInputs();
      }, 500);
    }, 2000);
  };

  const handleDiscoverInputs = () => {
    setIsDiscoveringInputs(true);
    toast.info('Discovering input sources...');

    // Simulate API call to /inputs/discover
    setTimeout(() => {
      const mockInputs = {
        databases: [
          { id: 'db1', name: 'India Post CRM Database', type: 'PostgreSQL', status: 'available' },
          { id: 'db2', name: 'Shipment Tracking DB', type: 'MongoDB', status: 'available' }
        ],
        apis: [
          { id: 'api1', name: 'India Post API', type: 'REST', status: 'available' },
          { id: 'api2', name: 'Payment Gateway API', type: 'REST', status: 'available' }
        ],
        files: [
          { id: 'file1', name: 'Postal Rates CSV', type: 'CSV', status: 'available' },
          { id: 'file2', name: 'Customer Data JSON', type: 'JSON', status: 'available' }
        ],
        others: [
          { id: 'other1', name: 'Email Support Inbox', type: 'Email', status: 'available' },
          { id: 'other2', name: 'Customer Calendar', type: 'Calendar', status: 'available' }
        ]
      };

      setDiscoveredInputs(mockInputs);
      setIsDiscoveringInputs(false);
      toast.success('Input sources discovered');
    }, 1500);
  };

  const toggleSource = (sourceId: string) => {
    setSelectedSources(prev => 
      prev.includes(sourceId) 
        ? prev.filter(id => id !== sourceId)
        : [...prev, sourceId]
    );
  };

  const handleProceedToConfirmation = () => {
    setShowConfirmation(true);
    toast.info('Review your configuration before proceeding');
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

  const handleBackToIntent = () => {
    setShowConfirmation(false);
  };

  const handlePreview = () => {
    setShowPreview(true);
    toast.info('Previewing your configuration');
  };

  const handleBackToSources = () => {
    setShowPreview(false);
  };

  // Confirmation Page View
  if (showConfirmation) {
    return (
      <div className="h-full overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          <div>
            <h2 className="text-gray-900 text-3xl font-semibold mb-2">Configuration Review</h2>
            <p className="text-gray-600">
              Please review and confirm your agent configuration before proceeding to Blueprint Planning
            </p>
          </div>

          <div className="space-y-4">
            {/* Agent ID & Intent ID */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Intent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.intent_id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Agent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.agent_id}</div>
                </div>
              </div>
            </Card>

            {/* Summary */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Summary</div>
              <p className="text-gray-900 leading-relaxed">{intentResult.summary}</p>
            </Card>

            {/* Goals */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Goals</div>
              <div className="space-y-3">
                {intentResult.goals.map((goal: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{goal}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Constraints */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Constraints</div>
              <div className="space-y-3">
                {intentResult.constraints.map((constraint: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{constraint}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tasks */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Tasks</div>
              <div className="space-y-3">
                {intentResult.tasks.map((task: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-700 font-medium">{task.name}</span>
                    <Badge className={`${
                      task.priority === 'high' 
                        ? 'bg-red-500/20 text-red-600 border-red-500/30' 
                        : 'bg-amber-500/20 text-amber-600 border-amber-500/30'
                    }`}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Complexity & Confidence */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Complexity</div>
                  <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30 text-base px-4 py-2">
                    {intentResult.complexity}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Confidence</div>
                  <div className="text-gray-900 font-semibold text-2xl">{(intentResult.confidence * 100).toFixed(0)}%</div>
                </div>
              </div>
            </Card>

            {/* Selected Input Sources */}
            {selectedSources.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Selected Input Sources ({selectedSources.length})</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedSources.map((sourceId: string) => {
                    const allSources = [
                      ...(discoveredInputs?.databases || []),
                      ...(discoveredInputs?.apis || []),
                      ...(discoveredInputs?.files || []),
                      ...(discoveredInputs?.others || [])
                    ];
                    const source = allSources.find(s => s.id === sourceId);
                    
                    return source ? (
                      <div key={sourceId} className="flex items-center gap-3 px-4 py-3 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                        <CheckCircle2 className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{source.name}</div>
                          <div className="text-xs text-gray-600">{source.type}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-6 sticky bottom-0 bg-gray-50 pb-6">
              <Button
                onClick={handleBackToIntent}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 h-12 px-8"
              >
                Back to Intent
              </Button>
              <Button
                onClick={handleConfirmAndProceed}
                className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 px-8"
              >
                Confirm & Proceed to Blueprint
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Preview Page View
  if (showPreview) {
    return (
      <div className="h-full overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          <div>
            <h2 className="text-gray-900 text-3xl font-semibold mb-2">Configuration Preview</h2>
            <p className="text-gray-600">
              Preview your agent configuration before confirming
            </p>
          </div>

          <div className="space-y-4">
            {/* Agent ID & Intent ID */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Intent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.intent_id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Agent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.agent_id}</div>
                </div>
              </div>
            </Card>

            {/* Summary */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Summary</div>
              <p className="text-gray-900 leading-relaxed">{intentResult.summary}</p>
            </Card>

            {/* Goals */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Goals</div>
              <div className="space-y-3">
                {intentResult.goals.map((goal: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{goal}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Constraints */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Constraints</div>
              <div className="space-y-3">
                {intentResult.constraints.map((constraint: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{constraint}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tasks */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Tasks</div>
              <div className="space-y-3">
                {intentResult.tasks.map((task: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-700 font-medium">{task.name}</span>
                    <Badge className={`${
                      task.priority === 'high' 
                        ? 'bg-red-500/20 text-red-600 border-red-500/30' 
                        : 'bg-amber-500/20 text-amber-600 border-amber-500/30'
                    }`}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Complexity & Confidence */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Complexity</div>
                  <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30 text-base px-4 py-2">
                    {intentResult.complexity}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Confidence</div>
                  <div className="text-gray-900 font-semibold text-2xl">{(intentResult.confidence * 100).toFixed(0)}%</div>
                </div>
              </div>
            </Card>

            {/* Selected Input Sources */}
            {selectedSources.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Selected Input Sources ({selectedSources.length})</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedSources.map((sourceId: string) => {
                    const allSources = [
                      ...(discoveredInputs?.databases || []),
                      ...(discoveredInputs?.apis || []),
                      ...(discoveredInputs?.files || []),
                      ...(discoveredInputs?.others || [])
                    ];
                    const source = allSources.find(s => s.id === sourceId);
                    
                    return source ? (
                      <div key={sourceId} className="flex items-center gap-3 px-4 py-3 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                        <CheckCircle2 className="w-5 h-5 text-[#3B82F6] flex-shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{source.name}</div>
                          <div className="text-xs text-gray-600">{source.type}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-6 sticky bottom-0 bg-gray-50 pb-6">
              <Button
                onClick={handleBackToSources}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 h-12 px-8"
              >
                Back to Sources
              </Button>
              <Button
                onClick={handleConfirmAndProceed}
                className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 px-8"
              >
                Confirm & Proceed to Blueprint
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Intent Understanding View
  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
      {/* Workflow Stepper */}
      <WorkflowStepper currentStep={1} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
      {/* Left Panel - Prompt Input */}
      <div className="lg:w-1/2 border-b lg:border-b-0 lg:border-r border-gray-200 p-6 lg:p-10 overflow-y-auto bg-white/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header with Icon */}
          <div className="relative">
            <div className="absolute -left-3 top-0 w-1 h-16 bg-gradient-to-b from-[#3B82F6] to-[#2563EB] rounded-full" />
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#2563EB] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-gray-900 text-2xl font-bold mb-1">Intent Understanding</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Describe your AI agent's purpose and our system will extract all requirements automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Prompt Input */}
          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            {/* Mode Toggle */}
            <div className="flex items-center justify-between mb-4">
              <label className="text-gray-900 text-sm font-medium">
                Agent Description
              </label>
              <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setInputMode('standard')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    inputMode === 'standard'
                      ? 'bg-white text-[#3B82F6] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Standard
                </button>
                <button
                  onClick={() => setInputMode('interactive')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    inputMode === 'interactive'
                      ? 'bg-white text-[#3B82F6] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Interactive
                </button>
              </div>
            </div>

            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Example: Create an intelligent customer support agent for India Post that can handle queries, track shipments, provide rate information, and escalate complex issues to human agents. It should support English and Hindi, respond within 2 seconds, and comply with data policies."
              className="min-h-[240px] bg-gray-50 border-gray-300 text-gray-900 placeholder:text-gray-400 resize-none font-mono text-sm focus:border-[#3B82F6] focus:ring-[#3B82F6]"
            />

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Sparkles className="w-4 h-4" />
                <span>{prompt.length} characters</span>
              </div>
              {prompt.length > 50 && (
                <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                  Ready to process
                </Badge>
              )}
            </div>
          </Card>

          {/* Mode Selection */}
          <div className="space-y-3">
            <label className="text-gray-900 text-sm font-medium block">Processing Mode</label>
            
            <Button
              onClick={handleStandardMode}
              disabled={isProcessing || !prompt.trim()}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 justify-center font-medium"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-3" />
                  Start
                </>
              )}
            </Button>
          </div>

          {/* Quick Templates */}
          <div>
            <label className="text-gray-500 text-xs font-medium mb-2 block uppercase tracking-wider">
              Quick Templates
            </label>
            <div className="space-y-2">
              {[
                'Customer support agent for India Post',
                'Banking transaction assistant with fraud detection',
                'Document processing and classification agent'
              ].map((template, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(template)}
                  className="w-full px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-left text-gray-700 text-xs transition-all"
                >
                  {template}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Intent Output & Input Sources */}
      <div className="lg:w-1/2 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
        <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
          <div>
            <h2 className="text-gray-900 text-2xl font-semibold mb-2">Intent Analysis</h2>
            <p className="text-gray-600 text-sm">
              AI-extracted requirements and agent configuration
            </p>
          </div>

          {!intentResult ? (
            <Card className="bg-white border-gray-200 p-12 shadow-sm">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-600">No intent processed yet</p>
                  <p className="text-gray-400 text-sm mt-1">Enter a description and click Start</p>
                </div>
              </div>
            </Card>
          ) : (
            <>
              <div className="space-y-4">
                {/* Agent ID & Intent ID */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Intent ID</div>
                    <div className="text-[#3B82F6] font-mono text-sm">{intentResult.intent_id}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Agent ID</div>
                    <div className="text-[#3B82F6] font-mono text-sm">{intentResult.agent_id}</div>
                  </div>
                </div>
              </Card>

              {/* Summary */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Summary</div>
                <p className="text-gray-900 text-sm leading-relaxed">{intentResult.summary}</p>
              </Card>

              {/* Goals */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Goals</div>
                <div className="space-y-2">
                  {intentResult.goals.map((goal: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{goal}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Constraints */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Constraints</div>
                <div className="space-y-2">
                  {intentResult.constraints.map((constraint: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{constraint}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Tasks */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Tasks</div>
                <div className="space-y-2">
                  {intentResult.tasks.map((task: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded border border-gray-200">
                      <span className="text-gray-700 text-sm">{task.name}</span>
                      <Badge className={`${
                        task.priority === 'high' 
                          ? 'bg-red-500/20 text-red-600 border-red-500/30' 
                          : 'bg-amber-500/20 text-amber-600 border-amber-500/30'
                      }`}>
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Complexity & Confidence */}
              <Card className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Complexity</div>
                    <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                      {intentResult.complexity}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Confidence</div>
                    <div className="text-gray-900 font-semibold">{(intentResult.confidence * 100).toFixed(0)}%</div>
                  </div>
                </div>
              </Card>

              {/* Input Sources Section - Only show when not in preview mode */}
              {!showPreview && (
                <div className="pt-6 border-t-2 border-gray-200">
                  <div className="mb-4">
                    <h3 className="text-gray-900 text-xl font-semibold mb-1">Input Sources</h3>
                    <p className="text-gray-600 text-sm">
                      Select data sources for your agent to access
                    </p>
                  </div>

                {isDiscoveringInputs ? (
                  <Card className="bg-white border-gray-200 p-8 shadow-sm">
                    <div className="text-center space-y-3">
                      <div className="w-12 h-12 border-4 border-[#3B82F6]/30 border-t-[#3B82F6] rounded-full animate-spin mx-auto" />
                      <p className="text-gray-600 text-sm">Discovering input sources...</p>
                    </div>
                  </Card>
                ) : !discoveredInputs ? (
                  <Card className="bg-white border-gray-200 p-8 shadow-sm">
                    <div className="text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                        <Database className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-gray-600 text-sm">Waiting for input discovery...</p>
                    </div>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {/* Databases */}
                    {discoveredInputs.databases.length > 0 && (
                      <Card className="bg-white border-gray-200 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <Database className="w-4 h-4 text-[#3B82F6]" />
                          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                            Databases ({discoveredInputs.databases.length})
                          </span>
                        </div>
                        <div className="space-y-2">
                          {discoveredInputs.databases.map((db: any) => (
                            <button
                              key={db.id}
                              onClick={() => toggleSource(db.id)}
                              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                selectedSources.includes(db.id)
                                  ? 'border-[#3B82F6] bg-[#3B82F6]/5'
                                  : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{db.name}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{db.type}</div>
                                </div>
                                {selectedSources.includes(db.id) && (
                                  <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </Card>
                    )}

                    {/* APIs */}
                    {discoveredInputs.apis.length > 0 && (
                      <Card className="bg-white border-gray-200 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <Globe className="w-4 h-4 text-[#3B82F6]" />
                          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                            APIs ({discoveredInputs.apis.length})
                          </span>
                        </div>
                        <div className="space-y-2">
                          {discoveredInputs.apis.map((api: any) => (
                            <button
                              key={api.id}
                              onClick={() => toggleSource(api.id)}
                              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                selectedSources.includes(api.id)
                                  ? 'border-[#3B82F6] bg-[#3B82F6]/5'
                                  : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{api.name}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{api.type}</div>
                                </div>
                                {selectedSources.includes(api.id) && (
                                  <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </Card>
                    )}

                    {/* Files */}
                    {discoveredInputs.files.length > 0 && (
                      <Card className="bg-white border-gray-200 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <FileText className="w-4 h-4 text-[#3B82F6]" />
                          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                            Files ({discoveredInputs.files.length})
                          </span>
                        </div>
                        <div className="space-y-2">
                          {discoveredInputs.files.map((file: any) => (
                            <button
                              key={file.id}
                              onClick={() => toggleSource(file.id)}
                              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                selectedSources.includes(file.id)
                                  ? 'border-[#3B82F6] bg-[#3B82F6]/5'
                                  : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{file.name}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{file.type}</div>
                                </div>
                                {selectedSources.includes(file.id) && (
                                  <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </Card>
                    )}

                    {/* Others */}
                    {discoveredInputs.others.length > 0 && (
                      <Card className="bg-white border-gray-200 p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <Activity className="w-4 h-4 text-[#3B82F6]" />
                          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                            Other Sources ({discoveredInputs.others.length})
                          </span>
                        </div>
                        <div className="space-y-2">
                          {discoveredInputs.others.map((other: any) => (
                            <button
                              key={other.id}
                              onClick={() => toggleSource(other.id)}
                              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                selectedSources.includes(other.id)
                                  ? 'border-[#3B82F6] bg-[#3B82F6]/5'
                                  : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{other.name}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{other.type}</div>
                                </div>
                                {selectedSources.includes(other.id) && (
                                  <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </Card>
                    )}

                    {/* Proceed Button */}
                    <div className="pt-4">
                      <Button
                        onClick={handlePreview}
                        disabled={selectedSources.length === 0}
                        className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Proceed to Next Step
                        {selectedSources.length > 0 && (
                          <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                            {selectedSources.length} selected
                          </span>
                        )}
                      </Button>
                      {selectedSources.length === 0 && (
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          Select at least one input source to proceed
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
          )}

              {/* Preview Section - Shows below Intent Analysis when active */}
              {showPreview && (
                <div className="pt-6 border-t-2 border-[#3B82F6]">
                  <div className="mb-4">
                    <h3 className="text-gray-900 text-xl font-semibold mb-1">Configuration Preview</h3>
                    <p className="text-gray-600 text-sm">
                      Review your configuration before confirming
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Summary Preview */}
                    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-[#3B82F6]/30 p-5 shadow-sm">
                      <div className="text-xs text-[#3B82F6] font-semibold uppercase tracking-wider mb-3">Summary</div>
                      <p className="text-gray-900 text-sm leading-relaxed">{intentResult.summary}</p>
                    </Card>

                    {/* Goals Preview */}
                    <Card className="bg-white border-gray-200 p-5 shadow-sm">
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Goals ({intentResult.goals.length})</div>
                      <div className="space-y-2">
                        {intentResult.goals.slice(0, 3).map((goal: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">{goal}</span>
                          </div>
                        ))}
                        {intentResult.goals.length > 3 && (
                          <p className="text-xs text-gray-500 ml-6">+{intentResult.goals.length - 3} more...</p>
                        )}
                      </div>
                    </Card>

                    {/* Tasks Preview */}
                    <Card className="bg-white border-gray-200 p-5 shadow-sm">
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Tasks ({intentResult.tasks.length})</div>
                      <div className="space-y-2">
                        {intentResult.tasks.slice(0, 3).map((task: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded border border-gray-200">
                            <span className="text-gray-700 text-sm">{task.name}</span>
                            <Badge className={`${
                              task.priority === 'high' 
                                ? 'bg-red-500/20 text-red-600 border-red-500/30' 
                                : 'bg-amber-500/20 text-amber-600 border-amber-500/30'
                            }`}>
                              {task.priority}
                            </Badge>
                          </div>
                        ))}
                        {intentResult.tasks.length > 3 && (
                          <p className="text-xs text-gray-500 ml-3">+{intentResult.tasks.length - 3} more...</p>
                        )}
                      </div>
                    </Card>

                    {/* Selected Sources Preview */}
                    <Card className="bg-white border-gray-200 p-5 shadow-sm">
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Selected Input Sources ({selectedSources.length})</div>
                      <div className="space-y-2">
                        {selectedSources.slice(0, 4).map((sourceId: string) => {
                          const allSources = [
                            ...(discoveredInputs?.databases || []),
                            ...(discoveredInputs?.apis || []),
                            ...(discoveredInputs?.files || []),
                            ...(discoveredInputs?.others || [])
                          ];
                          const source = allSources.find(s => s.id === sourceId);
                          
                          return source ? (
                            <div key={sourceId} className="flex items-center gap-2 px-3 py-2 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                              <CheckCircle2 className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                              <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">{source.name}</div>
                              </div>
                            </div>
                          ) : null;
                        })}
                        {selectedSources.length > 4 && (
                          <p className="text-xs text-gray-500 ml-3">+{selectedSources.length - 4} more...</p>
                        )}
                      </div>
                    </Card>

                    {/* Complexity & Confidence */}
                    <Card className="bg-white border-gray-200 p-5 shadow-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Complexity</div>
                          <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                            {intentResult.complexity}
                          </Badge>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Confidence</div>
                          <div className="text-gray-900 font-semibold">{(intentResult.confidence * 100).toFixed(0)}%</div>
                        </div>
                      </div>
                    </Card>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 pt-4 pb-4">
                      <Button
                        onClick={handleProceedToConfirmation}
                        className="w-full bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white h-12 font-semibold shadow-lg"
                      >
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Proceed to Confirm
                      </Button>
                      <Button
                        onClick={handleBackToSources}
                        className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300 h-10"
                      >
                        Back to Input Sources
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}