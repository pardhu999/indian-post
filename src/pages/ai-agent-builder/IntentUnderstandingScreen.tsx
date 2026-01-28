import { useEffect, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  understandIntent,
  IntentUnderstandRequest,
  IntentUnderstandResponse,
  generatePlanningBlueprint,
  PlanningGenerateResponse,
} from '../../api/services/ai-ml/aiagent';

interface IntentUnderstandingScreenProps {
  onComplete: (data: any) => void;
  initialIntent?: IntentUnderstandResponse | null;
  initialPrompt?: string;
  initialSelectedSources?: string[];
}

export function IntentUnderstandingScreen({
  onComplete,
  initialIntent = null,
  initialPrompt = '',
  initialSelectedSources = [],
}: IntentUnderstandingScreenProps) {
  const [prompt, setPrompt] = useState(initialPrompt ?? '');
  const [intentResult, setIntentResult] = useState<IntentUnderstandResponse | null>(initialIntent ?? null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingBlueprint, setIsGeneratingBlueprint] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>(initialSelectedSources ?? []);
  const [inputMode, setInputMode] = useState<'standard' | 'interactive'>('standard');

  const recommendedSources = intentResult?.ai_suggested_inputs?.recommended_sources ?? [];

  // Sync with any updated initial data (e.g. after reload from storage)
  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    if (initialIntent) {
      setIntentResult(initialIntent);
    }
  }, [initialIntent]);

  useEffect(() => {
    if (initialSelectedSources && initialSelectedSources.length) {
      setSelectedSources(initialSelectedSources);
    }
  }, [initialSelectedSources]);

  const handleStandardMode = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for your agent');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing intent...');

    try {
      const payload: IntentUnderstandRequest = {
        natural_language_input: prompt,
        tenant_id: '1',
        user_id: '1',
        context: {
          additionalProp1: {},
        },
        interactive_mode: inputMode === 'interactive',
        session_id: 'string',
        step: 'string',
        selected_items: [],
        refinement_request: 'string',
        provided_services: [
          {
            additionalProp1: {},
          },
        ],
      };

      const apiResult = await understandIntent(payload);
      setIntentResult(apiResult);
      toast.success('Intent understood successfully');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.message || 'Failed to process intent');
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleSource = (sourceId: string) => {
    // In standard mode, sources are view-only and cannot be selected
    if (inputMode !== 'interactive') return;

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

  const handleConfirmAndProceed = async () => {
    if (!intentResult) return;

    try {
      setIsGeneratingBlueprint(true);
      toast.info('Generating blueprint planning...');

      const planningPayload = {
        agent_id: intentResult.agent_id,
        intent_document: {
          description: intentResult.description,
          requirements: intentResult.requirements,
          constraints: intentResult.constraints,
          success_criteria: intentResult.success_criteria,
          estimated_complexity: intentResult.estimated_complexity,
          resource_requirements: intentResult.resource_requirements,
        },
        tenant_id: '1',
        user_id: '1',
        preferences: {
          selected_sources: selectedSources,
        },
        session_id: intentResult.agent_id, // as requested: session_id = agent_id
        interactive_mode: false,
        user_provided_inputs: [
          {
            intent_session_id: intentResult.session_id,
            current_step: intentResult.current_step,
            next_step: intentResult.next_step,
          },
        ],
      };

      const planningResult: PlanningGenerateResponse = await generatePlanningBlueprint(
        planningPayload
      );

      toast.success('Configuration confirmed! Proceeding to Blueprint Planning');

      onComplete({
        prompt,
        intent: intentResult,
        planning: planningResult,
        selectedSources,
      });
    } catch (error: any) {
      console.error(error);
      toast.error(error?.message || 'Failed to generate blueprint planning');
    } finally {
      setIsGeneratingBlueprint(false);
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
  if (showConfirmation && intentResult) {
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
            {/* Agent ID & Intent Type */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Agent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.agent_id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Intent Type</div>
                  <div className="text-gray-900 font-medium">{intentResult.intent_type}</div>
                </div>
              </div>
            </Card>

            {/* Description */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Description</div>
              <p className="text-gray-900 leading-relaxed">{intentResult.description}</p>
            </Card>

            {/* Requirements */}
            {intentResult.requirements?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Requirements</div>
                <div className="space-y-3">
                  {intentResult.requirements.map((req: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#3B82F6] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Constraints */}
            {intentResult.constraints?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Constraints</div>
                <div className="space-y-3">
                  {intentResult.constraints.map((constraint: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                      <span className="text-gray-700">{constraint}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Success Criteria */}
            {intentResult.success_criteria?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Success Criteria</div>
                <div className="space-y-3">
                  {intentResult.success_criteria.map((criterion: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="text-gray-700">{criterion}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Estimated Complexity & Validation Status */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Estimated Complexity</div>
                  <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30 text-base px-4 py-2">
                    {intentResult.estimated_complexity}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Validation Status</div>
                  <Badge className={intentResult.validation_status === 'valid' ? 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30' : 'bg-amber-500/20 text-amber-600 border-amber-500/30'}>
                    {intentResult.validation_status}
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Resource Requirements */}
            {intentResult.resource_requirements && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Resource Requirements</div>
                <div className="flex flex-wrap gap-4 text-gray-700">
                  <span>{intentResult.resource_requirements.cpu_cores} CPU cores</span>
                  <span>{intentResult.resource_requirements.memory_gb} GB memory</span>
                  <span>{intentResult.resource_requirements.storage_gb} GB storage</span>
                </div>
              </Card>
            )}

            {/* Gaps Identified */}
            {intentResult.gaps_identified?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Gaps Identified</div>
                <div className="space-y-2">
                  {intentResult.gaps_identified.map((gap: any, idx: number) => (
                    <div key={idx} className="text-gray-700">{typeof gap === 'string' ? gap : JSON.stringify(gap)}</div>
                  ))}
                </div>
              </Card>
            )}

            {/* Selected Recommended Sources */}
            {selectedSources.length > 0 && recommendedSources.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Selected Recommended Sources ({selectedSources.length})</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedSources.map((sourceId: string) => {
                    const source = recommendedSources.find((s: { id: string }) => s.id === sourceId);
                    return source ? (
                      <div key={sourceId} className="flex items-center gap-3 px-4 py-3 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                        <CheckCircle2 className="w-5 h-5 text-[#3B82F6] shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{source.title}</div>
                          {source.description && <div className="text-xs text-gray-600 mt-0.5">{source.description}</div>}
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
                disabled={isGeneratingBlueprint}
                className="bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 px-8"
              >
                {isGeneratingBlueprint ? 'Generating Blueprint...' : 'Confirm & Proceed to Blueprint'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Preview Page View
  if (showPreview && intentResult) {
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
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Agent ID</div>
                  <div className="text-[#3B82F6] font-mono text-base">{intentResult.agent_id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Intent Type</div>
                  <div className="text-gray-900 font-medium">{intentResult.intent_type}</div>
                </div>
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Description</div>
              <p className="text-gray-900 leading-relaxed">{intentResult.description}</p>
            </Card>

            {intentResult.requirements?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Requirements</div>
                <div className="space-y-3">
                  {intentResult.requirements.map((req: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#3B82F6] mt-0.5 shrink-0" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {intentResult.constraints?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Constraints</div>
                <div className="space-y-3">
                  {intentResult.constraints.map((constraint: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                      <span className="text-gray-700">{constraint}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {intentResult.success_criteria?.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Success Criteria</div>
                <div className="space-y-3">
                  {intentResult.success_criteria.map((criterion: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="text-gray-700">{criterion}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Estimated Complexity</div>
                  <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30 text-base px-4 py-2">
                    {intentResult.estimated_complexity}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Validation Status</div>
                  <Badge className={intentResult.validation_status === 'valid' ? 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30' : 'bg-amber-500/20 text-amber-600 border-amber-500/30'}>
                    {intentResult.validation_status}
                  </Badge>
                </div>
              </div>
            </Card>

            {intentResult.resource_requirements && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Resource Requirements</div>
                <div className="flex flex-wrap gap-4 text-gray-700">
                  <span>{intentResult.resource_requirements.cpu_cores} CPU cores</span>
                  <span>{intentResult.resource_requirements.memory_gb} GB memory</span>
                  <span>{intentResult.resource_requirements.storage_gb} GB storage</span>
                </div>
              </Card>
            )}

            {selectedSources.length > 0 && recommendedSources.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-4">Selected Recommended Sources ({selectedSources.length})</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedSources.map((sourceId: string) => {
                    const source = recommendedSources.find((s: { id: string }) => s.id === sourceId);
                    return source ? (
                      <div key={sourceId} className="flex items-center gap-3 px-4 py-3 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                        <CheckCircle2 className="w-5 h-5 text-[#3B82F6] shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{source.title}</div>
                          {source.description && <div className="text-xs text-gray-600 mt-0.5">{source.description}</div>}
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </Card>
            )}

            <div className="flex items-center justify-between pt-6 sticky bottom-0 bg-gray-50 pb-6">
              <Button
                onClick={handleBackToSources}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 h-12 px-8"
              >
                Back to Sources
              </Button>
              <Button
                onClick={handleConfirmAndProceed}
                disabled={isGeneratingBlueprint}
                className="bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 px-8"
              >
                {isGeneratingBlueprint ? 'Generating Blueprint...' : 'Confirm & Proceed to Blueprint'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Intent Understanding View
  return (
    <div className="h-full flex flex-col bg-linear-to-br from-gray-50 via-white to-blue-50/30">
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
      {/* Left Panel - Prompt Input */}
      <div className="lg:w-1/2 border-b lg:border-b-0 lg:border-r border-gray-200 p-6 lg:p-10 overflow-y-auto bg-white/80 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header with Icon */}
          <div className="relative">
            <div className="absolute -left-3 top-0 w-1 h-16 bg-linear-to-b from-[#3B82F6] to-[#2563EB] rounded-full" />
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#3B82F6] to-[#2563EB] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30">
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
              className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 justify-center font-medium"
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
                {/* Agent ID & Intent Type */}
                <Card className="bg-white border-gray-200 p-5 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Agent ID</div>
                      <div className="text-[#3B82F6] font-mono text-sm">{intentResult.agent_id}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Intent Type</div>
                      <div className="text-gray-900 font-medium text-sm">{intentResult.intent_type}</div>
                    </div>
                  </div>
                </Card>

                {/* Description */}
                <Card className="bg-white border-gray-200 p-5 shadow-sm">
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Description</div>
                  <p className="text-gray-900 text-sm leading-relaxed">{intentResult.description}</p>
                </Card>

                {/* Requirements */}
                {intentResult.requirements?.length > 0 && (
                  <Card className="bg-white border-gray-200 p-5 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Requirements</div>
                    <div className="space-y-2">
                      {intentResult.requirements.map((req: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0" />
                          <span className="text-gray-700 text-sm">{req}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Constraints */}
                {intentResult.constraints?.length > 0 && (
                  <Card className="bg-white border-gray-200 p-5 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Constraints</div>
                    <div className="space-y-2">
                      {intentResult.constraints.map((constraint: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <span className="text-gray-700 text-sm">{constraint}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Success Criteria */}
                {intentResult.success_criteria?.length > 0 && (
                  <Card className="bg-white border-gray-200 p-5 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Success Criteria</div>
                    <div className="space-y-2">
                      {intentResult.success_criteria.map((criterion: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span className="text-gray-700 text-sm">{criterion}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Estimated Complexity & Validation Status & Resource Requirements */}
                <Card className="bg-white border-gray-200 p-5 shadow-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Estimated Complexity</div>
                      <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                        {intentResult.estimated_complexity}
                      </Badge>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Validation Status</div>
                      <Badge className={intentResult.validation_status === 'valid' ? 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30' : 'bg-amber-500/20 text-amber-600 border-amber-500/30'}>
                        {intentResult.validation_status}
                      </Badge>
                    </div>
                  </div>
                  {intentResult.resource_requirements && (
                    <div className="mt-3 pt-3 border-t border-gray-200 text-gray-700 text-sm">
                      {intentResult.resource_requirements.cpu_cores} CPU cores · {intentResult.resource_requirements.memory_gb} GB memory · {intentResult.resource_requirements.storage_gb} GB storage
                    </div>
                  )}
                </Card>

                {/* Gaps Identified */}
                {intentResult.gaps_identified?.length > 0 && (
                  <Card className="bg-white border-gray-200 p-5 shadow-sm">
                    <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Gaps Identified</div>
                    <div className="space-y-2">
                      {intentResult.gaps_identified.map((gap: any, idx: number) => (
                        <div key={idx} className="text-gray-700 text-sm">{typeof gap === 'string' ? gap : JSON.stringify(gap)}</div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Recommended Sources from API - only show what API passes */}
                {!showPreview && recommendedSources.length > 0 && (
                  <div className="pt-6 border-t-2 border-gray-200">
                    <div className="mb-4">
                      <h3 className="text-gray-900 text-xl font-semibold mb-1">Recommended Sources</h3>
                      <p className="text-gray-600 text-sm">
                        AI-suggested input sources from the API
                      </p>
                    </div>
                    <div className="space-y-4">
                      <Card className="bg-white border-gray-200 p-4 shadow-sm">
                        <div className="space-y-2">
                          {recommendedSources.map((source: { id: string; title: string; description?: string; relevance_score?: number }) => {
                            const isSelected =
                              inputMode === 'interactive' && selectedSources.includes(source.id);

                            return (
                              <button
                                key={source.id}
                                onClick={() => toggleSource(source.id)}
                                className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                                  isSelected
                                    ? 'border-[#3B82F6] bg-[#3B82F6]/5'
                                    : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <div className="text-sm font-medium text-gray-900">{source.title}</div>
                                    {source.description && (
                                      <div className="text-xs text-gray-500 mt-0.5">{source.description}</div>
                                    )}
                                    {source.relevance_score != null && (
                                      <div className="text-xs text-gray-400 mt-1">
                                        Relevance: {(source.relevance_score * 100).toFixed(0)}%
                                      </div>
                                    )}
                                  </div>
                                  {isSelected && <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <div className="pt-4">
                          <Button
                            onClick={handlePreview}
                            disabled={inputMode === 'interactive' && selectedSources.length === 0}
                            className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Proceed to Next Step
                            {inputMode === 'interactive' && selectedSources.length > 0 && (
                              <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                                {selectedSources.length} selected
                              </span>
                            )}
                          </Button>
                          {inputMode === 'interactive' && selectedSources.length === 0 && (
                            <p className="mt-2 text-center text-xs text-gray-500">
                              Select at least one source to proceed in Interactive mode
                            </p>
                          )}
                        </div>
                      </Card>
                    </div>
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
                  <Card className="bg-linear-to-br from-blue-50 to-indigo-50 border-[#3B82F6]/30 p-5 shadow-sm">
                      <div className="text-xs text-[#3B82F6] font-semibold uppercase tracking-wider mb-3">Description</div>
                      <p className="text-gray-900 text-sm leading-relaxed">{intentResult.description}</p>
                    </Card>

                    {intentResult.requirements?.length > 0 && (
                      <Card className="bg-white border-gray-200 p-5 shadow-sm">
                        <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Requirements ({intentResult.requirements.length})</div>
                        <div className="space-y-2">
                          {intentResult.requirements.slice(0, 3).map((req: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 shrink-0" />
                              <span className="text-gray-700 text-sm">{req}</span>
                            </div>
                          ))}
                          {intentResult.requirements.length > 3 && (
                            <p className="text-xs text-gray-500 ml-6">+{intentResult.requirements.length - 3} more...</p>
                          )}
                        </div>
                      </Card>
                    )}

                    {selectedSources.length > 0 && recommendedSources.length > 0 && (
                      <Card className="bg-white border-gray-200 p-5 shadow-sm">
                        <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">Selected Recommended Sources ({selectedSources.length})</div>
                        <div className="space-y-2">
                          {selectedSources.slice(0, 4).map((sourceId: string) => {
                            const source = recommendedSources.find((s: { id: string }) => s.id === sourceId);
                            return source ? (
                              <div key={sourceId} className="flex items-center gap-2 px-3 py-2 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/30">
                                <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{source.title}</div>
                                </div>
                              </div>
                            ) : null;
                          })}
                          {selectedSources.length > 4 && (
                            <p className="text-xs text-gray-500 ml-3">+{selectedSources.length - 4} more...</p>
                          )}
                        </div>
                      </Card>
                    )}

                    <Card className="bg-white border-gray-200 p-5 shadow-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Estimated Complexity</div>
                          <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                            {intentResult.estimated_complexity}
                          </Badge>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Validation Status</div>
                          <Badge className={intentResult.validation_status === 'valid' ? 'bg-emerald-500/20 text-emerald-600 border-emerald-500/30' : 'bg-amber-500/20 text-amber-600 border-amber-500/30'}>
                            {intentResult.validation_status}
                          </Badge>
                        </div>
                      </div>
                    </Card>

                    <div className="flex flex-col gap-3 pt-4 pb-4">
                      <Button
                        onClick={handleProceedToConfirmation}
                        className="w-full bg-linear-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white h-12 font-semibold shadow-lg"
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