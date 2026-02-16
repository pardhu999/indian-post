import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  Sparkles, 
  CheckCircle2, 
  Database, 
  ArrowRight, 
  Zap,
  Target,
  Shield,
  List,
  Brain,
  ChevronLeft,
  Eye,
  Building2,
  Palette
} from 'lucide-react';
import { toast } from 'sonner';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { aiAgentApi, IntentUnderstandingResponse, RecommendedSource, RequiredSection } from '../../api/services/ai-ml/aiAgentApi';

interface IntentUnderstandingScreenProps {
  onComplete: (data: any) => void;
  onBack?: () => void;
}

// One message shown at a time while analyzing (cycle, don't show all)
const ANALYZING_MESSAGES = [
  'Reading your description and understanding your goals...',
  'Identifying sections and content structure for your agent...',
  'Checking business context and target audience...',
  'Mapping design preferences and technical constraints...',
  'Preparing recommendations — almost there!',
  'This usually takes a few seconds. Thanks for your patience.',
];

// Cycling messages for "Proceeding to Blueprint Planning" (one at a time)
const BLUEPRINT_MESSAGES = [
  'Getting things ready for you… just a moment.',
  'Setting up your agent. This won\'t take long.',
  'Preparing the next step… hang tight.',
  'Almost there! We\'re organizing everything.',
  'Loading the essentials… just a few seconds.',
  'Your intelligent agent is on the way.',
];

export function IntentUnderstandingScreen({ onComplete, onBack }: IntentUnderstandingScreenProps) {
  const [prompt, setPrompt] = useState('');
  const [intentResult, setIntentResult] = useState<IntentUnderstandingResponse | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [discoveredInputs, setDiscoveredInputs] = useState<RecommendedSource[] | null>(null);
  const [currentView, setCurrentView] = useState<'input' | 'analysis' | 'sources' | 'review'>('input');
  const [selectedSourcePreview, setSelectedSourcePreview] = useState<RecommendedSource | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAgentType, setSelectedAgentType] = useState<'app' | 'static' | 'agent' | 'ai-powered'>('static');
  const [showConfirmProceedAnimation, setShowConfirmProceedAnimation] = useState(false);
  const [analyzingMessageIndex, setAnalyzingMessageIndex] = useState(0);
  const [blueprintMessageIndex, setBlueprintMessageIndex] = useState(0);

  // Cycle one message at a time while analyzing (only one visible, next replaces current)
  useEffect(() => {
    if (currentView !== 'analysis' || intentResult) return;
    const interval = setInterval(() => {
      setAnalyzingMessageIndex((prev) => (prev + 1) % ANALYZING_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [currentView, intentResult]);

  // Cycle messages while "Proceeding to Blueprint Planning" is shown
  useEffect(() => {
    if (!showConfirmProceedAnimation) return;
    const interval = setInterval(() => {
      setBlueprintMessageIndex((prev) => (prev + 1) % BLUEPRINT_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [showConfirmProceedAnimation]);

  const handleAnalyze = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for your agent');
      return;
    }

    setIsProcessing(true);
    setAnalyzingMessageIndex(0);
    setCurrentView('analysis');
    toast.info('Analyzing your requirements...');

    try {
      const response = await aiAgentApi.understandIntent({
        natural_language_input: prompt,
        tenant_id: '23',
        user_id: '5',
        app_type: selectedAgentType,
      });
      
      setIntentResult(response);
      setIsProcessing(false);
      toast.success('Analysis complete!');
    } catch {
      toast.error('Failed to analyze requirements. Please try again.');
      setIsProcessing(false);
      setCurrentView('input');
    }
  };

  const handleDiscoverInputs = () => {
    const recommended = intentResult?.ai_suggested_inputs?.recommended_sources ?? [];
    setDiscoveredInputs(recommended.length > 0 ? recommended : null);
    setSelectedSources([]);
    setSelectedSourcePreview(null);
    setCurrentView('sources');
    if (recommended.length > 0) toast.success('Select data sources from the analysis');
  };

  const toggleSource = (sourceId: string) => {
    const isCurrentlySelected = selectedSources.includes(sourceId);
    setSelectedSources(prev =>
      prev.includes(sourceId) ? prev.filter(id => id !== sourceId) : [...prev, sourceId]
    );
    const source = discoveredInputs?.find(s => s.id === sourceId);
    if (source && !isCurrentlySelected) setSelectedSourcePreview(source);
    else if (isCurrentlySelected) setSelectedSourcePreview(null);
  };

  const handleProceed = () => {
    const hasSources = discoveredInputs && discoveredInputs.length > 0;
    if (hasSources && selectedSources.length === 0) {
      toast.error('Please select at least one data source');
      return;
    }
    setCurrentView('review');
  };

  const handleConfirmAndProceed = async () => {
    if (!intentResult) return;
    setIsSubmitting(true);
    setBlueprintMessageIndex(0);
    setShowConfirmProceedAnimation(true);
    try {
      const user_provided_inputs = (discoveredInputs ?? []).filter((s) => selectedSources.includes(s.id));
      const planningResponse = await aiAgentApi.generatePlanning({
        agent_id: intentResult.agent_id,
        user_provided_inputs,
        app_type: selectedAgentType,
      });
      setShowConfirmProceedAnimation(false);
      toast.success('Configuration confirmed! Proceeding to Blueprint Planning');
      const summary = intentResult.website_objective?.website_purpose ?? intentResult.website_purpose ?? intentResult.description;
      onComplete({
        intentId: intentResult.agent_id,
        agentId: intentResult.agent_id,
        summary: summary ?? '',
        goals: intentResult.success_criteria || [],
        constraints: intentResult.constraints || [],
        tasks: intentResult.requirements || [],
        complexity: intentResult.estimated_complexity,
        selectedInputs: selectedSources,
        planningResponse,
        app_type: selectedAgentType,
      });
    } catch (error) {
      setShowConfirmProceedAnimation(false);
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Failed to generate planning. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // CONFIRM & PROCEED — Lottie animation while generating planning
  if (showConfirmProceedAnimation) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
        <div className="w-[500px] h-[500px] flex items-center justify-center">
          <DotLottieReact
            src="https://lottie.host/bf4f54b9-97c5-4993-bb3a-769a0c5aee19/Zru0dyPG9g.lottie"
            loop
            autoplay
            className="w-full h-full"
          />
        </div>
        <div className="mt-3 w-full max-w-xl mx-auto min-h-[3.5rem] flex items-center justify-center  px-5 py-4 ">
          <p key={blueprintMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
            {BLUEPRINT_MESSAGES[blueprintMessageIndex]}
          </p>
        </div>
      </div>
    );
  }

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
                <div className="flex items-center gap-2 flex-wrap">
                 
                  {[
                    { id: 'app' as const, label: 'App' },
                    { id: 'static' as const, label: 'Static' },
                    { id: 'agent' as const, label: 'Agent' },
                  ].map((opt) => {
                    const isStatic = opt.id === 'static';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => isStatic && setSelectedAgentType('static')}
                        title={isStatic ? 'app_type: static (selected)' : 'Only Static site is available'}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border-2 transition-all ${
                          isStatic
                            ? 'bg-blue-50 text-blue-600 border-blue-200 cursor-default'
                            : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-70'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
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
                  disabled={isProcessing || prompt.length < 10}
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

  // ANALYSIS VIEW — Lottie animation when analyzing (replaces brain/mindi animation)
  if (currentView === 'analysis') {
    if (!intentResult) {
      return (
        <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
          <div className="w-[500px] h-[500px] flex items-center justify-center">
            <DotLottieReact
              src="https://lottie.host/4a7d63d3-ff52-439c-88bf-8ae0201f5e64/F8q5HCPbk5.lottie"
              loop
              autoplay
              className="w-full h-full"
            />
          </div>
          <p className="mt-4 text-slate-600 font-medium">Analyzing your requirements...</p>
          {/* Only one message visible at a time; cycles every ~2.8s */}
          <div className="mt-2 w-full max-w-xl mx-auto min-h-[3rem] flex items-center justify-center  bg-white border-slate-200/60 px-4 py-3">
            <p key={analyzingMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
              {ANALYZING_MESSAGES[analyzingMessageIndex]}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="h-full overflow-y-auto bg-white">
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
              {intentResult.required_sections?.length != null
                ? `We've identified ${intentResult.required_sections.length} sections and key insights from your description`
                : `We've extracted ${(intentResult.success_criteria?.length || 0) + (intentResult.requirements?.length || 0)} requirements from your description`}
            </p>
          </div>

          {/* Website Purpose / Agent Summary — from website_objective or flat */}
          {(intentResult.website_objective?.website_purpose ?? intentResult.website_purpose ?? intentResult.description) && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
              <div className="bg-linear-to-r from-blue-500 to-indigo-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Website Purpose / Agent Summary</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  {intentResult.website_objective?.website_purpose ?? intentResult.website_purpose ?? intentResult.description ?? '—'}
                </p>
                {intentResult.website_objective?.content_depth_level && (
                  <p className="mt-3 text-sm text-slate-500">
                    Content depth: <span className="font-medium text-slate-700">{intentResult.website_objective.content_depth_level}</span>
                  </p>
                )}
              </div>
            </Card>
          )}

          {/* Business Context — from API business_context */}
          {intentResult.business_context && (intentResult.business_context.company_name || intentResult.business_context.industry || (intentResult.business_context.target_audience?.length ?? 0) > 0) && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
              <div className="bg-linear-to-r from-slate-600 to-slate-700 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Business Context</h3>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {intentResult.business_context.company_name && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Company</div>
                      <p className="text-slate-800 font-medium">{intentResult.business_context.company_name}</p>
                    </div>
                  )}
                  {intentResult.business_context.industry && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Industry</div>
                      <p className="text-slate-800 font-medium">{intentResult.business_context.industry}</p>
                    </div>
                  )}
                  {intentResult.business_context.sub_domain && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Sub-domain</div>
                      <p className="text-slate-800 font-medium">{intentResult.business_context.sub_domain}</p>
                    </div>
                  )}
                  {intentResult.business_context.business_model_type && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Business model</div>
                      <p className="text-slate-800 font-medium">{intentResult.business_context.business_model_type}</p>
                    </div>
                  )}
                </div>
                {intentResult.business_context.target_audience && intentResult.business_context.target_audience.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Target audience</div>
                    <ul className="space-y-1.5">
                      {intentResult.business_context.target_audience.map((aud: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-slate-400 mt-0.5">•</span>
                          <span>{aud}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Target Audience (flat fallback when no business_context) */}
          {!intentResult.business_context?.target_audience?.length && intentResult.target_audience && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
              <div className="bg-linear-to-r from-slate-600 to-slate-700 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Target Audience</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-700 text-lg leading-relaxed">{intentResult.target_audience}</p>
              </div>
            </Card>
          )}

          {/* Primary Value Proposition — from website_objective or flat */}
          {(intentResult.website_objective?.primary_value_proposition ?? intentResult.primary_value_proposition) && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
              <div className="bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Primary Value Proposition</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  {intentResult.website_objective?.primary_value_proposition ?? intentResult.primary_value_proposition}
                </p>
              </div>
            </Card>
          )}

          {/* Design Preferences — from API design_preferences */}
          {intentResult.design_preferences && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white mb-6 overflow-hidden">
              <div className="bg-linear-to-r from-violet-600 to-purple-600 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Palette className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Design Preferences</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(intentResult.design_preferences.tone ?? intentResult.desired_tone) && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Tone</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.tone ?? intentResult.desired_tone}</p>
                    </div>
                  )}
                  {intentResult.design_preferences.style_direction && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Style</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.style_direction}</p>
                    </div>
                  )}
                  {intentResult.design_preferences.visual_theme && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Visual theme</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.visual_theme}</p>
                    </div>
                  )}
                  {intentResult.design_preferences.color_suggestion && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Color suggestion</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.color_suggestion}</p>
                    </div>
                  )}
                  {intentResult.design_preferences.layout_preference && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Layout</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.layout_preference}</p>
                    </div>
                  )}
                  {intentResult.design_preferences.visual_density && (
                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Visual density</div>
                      <p className="text-slate-800 font-medium">{intentResult.design_preferences.visual_density}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )}

          {/* Legacy Desired Tone (only when no design_preferences) & Technical expectations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {intentResult.desired_tone && !intentResult.design_preferences && (
              <Card className="border-0 shadow-lg rounded-2xl bg-white p-6">
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Desired Tone</div>
                <p className="text-slate-800 font-medium">{intentResult.desired_tone}</p>
              </Card>
            )}
           
          </div>

          {/* Required Sections from API */}
          {intentResult.required_sections && intentResult.required_sections.length > 0 && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden mb-6">
              <div className="bg-linear-to-r from-violet-500 to-purple-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <List className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Required Sections</h3>
                  <Badge className="ml-auto bg-white/20 text-white border-white/30">
                    {intentResult.required_sections.length}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {[...intentResult.required_sections]
                    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                    .map((section: RequiredSection, idx: number) => (
                    <div key={section.section_id ?? idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-white text-xs font-bold">
                        {section.order ?? (section.priority === 'critical' ? '!' : section.priority === 'high' ? 'H' : section.priority === 'medium' ? 'M' : 'L')}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-sm text-violet-700 mb-1">{section.section_id}</div>
                        <p className="text-slate-700 leading-relaxed">{section.purpose}</p>
                        {section.layout_hint && (
                          <p className="mt-2 text-xs text-slate-500 italic">{section.layout_hint}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Success Criteria & Constraints (legacy API) — only when present */}
          {((intentResult.success_criteria?.length ?? 0) > 0 || (intentResult.constraints?.length ?? 0) > 0) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {intentResult.success_criteria && intentResult.success_criteria.length > 0 && (
                <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden">
                  <div className="bg-linear-to-r from-green-500 to-emerald-500 px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-white" />
                      <h3 className="text-white font-bold text-lg">Success Criteria</h3>
                      <Badge className="ml-auto bg-white/20 text-white border-white/30">
                        {intentResult.success_criteria.length}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {intentResult.success_criteria.map((criteria: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100">
                          <div className="w-6 h-6 rounded-lg bg-green-500 flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-slate-700 leading-relaxed">{criteria}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              )}
              {intentResult.constraints && intentResult.constraints.length > 0 && (
                <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden">
                  <div className="bg-linear-to-r from-amber-500 to-orange-500 px-6 py-4">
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
                          <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                            <Shield className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-slate-700 leading-relaxed">{constraint}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* Requirements (legacy API) — only when present */}
          {intentResult.requirements && intentResult.requirements.length > 0 && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden mb-6">
              <div className="bg-linear-to-r from-violet-500 to-purple-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <List className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">Requirements</h3>
                  <Badge className="ml-auto bg-white/20 text-white border-white/30">
                    {intentResult.requirements.length}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {intentResult.requirements.map((requirement: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 shrink-0" />
                      <span className="text-slate-700 leading-relaxed">{requirement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Metrics from API response */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {intentResult.extraction_confidence != null && (
              <Card className="border-0 shadow-lg rounded-2xl bg-linear-to-br from-blue-50 to-indigo-50 p-6">
                <div className="text-sm font-semibold text-blue-600 mb-2">Extraction Confidence</div>
                <div className="text-3xl font-bold text-blue-900">{Math.round((intentResult.extraction_confidence ?? 0) * 100)}%</div>
              </Card>
            )}
            {intentResult.validation_status && (
              <Card className="border-0 shadow-lg rounded-2xl bg-linear-to-br from-green-50 to-emerald-50 p-6">
                <div className="text-sm font-semibold text-green-600 mb-2">Validation Status</div>
                <div className="text-3xl font-bold text-green-900">{intentResult.validation_status}</div>
              </Card>
            )}
            {intentResult.estimated_complexity && (
              <Card className="border-0 shadow-lg rounded-2xl bg-linear-to-br from-slate-50 to-slate-100 p-6">
                <div className="text-sm font-semibold text-slate-600 mb-2">Complexity</div>
                <div className="text-3xl font-bold text-slate-900">{intentResult.estimated_complexity}</div>
              </Card>
            )}
          </div>
          {intentResult.resource_requirements && (
            <Card className="border-0 shadow-lg rounded-2xl bg-slate-50 border border-slate-200 p-6 mb-6">
              <div className="text-sm font-semibold text-slate-700 mb-3">Resource Requirements</div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><span className="text-slate-500">CPU:</span> <span className="font-semibold text-slate-900">{intentResult.resource_requirements.cpu_cores} cores</span></div>
                <div><span className="text-slate-500">Memory:</span> <span className="font-semibold text-slate-900">{intentResult.resource_requirements.memory_gb} GB</span></div>
                <div><span className="text-slate-500">Storage:</span> <span className="font-semibold text-slate-900">{intentResult.resource_requirements.storage_gb} GB</span></div>
              </div>
            </Card>
          )}
          {intentResult.gaps_identified && intentResult.gaps_identified.length > 0 && (
            <Card className="border-0 shadow-lg rounded-2xl bg-amber-50 border border-amber-200 p-6 mb-6">
              <div className="text-sm font-semibold text-amber-800 mb-2">Gaps Identified</div>
              <ul className="list-disc list-inside text-slate-700 text-sm space-y-1">
                {intentResult.gaps_identified.map((gap: string, idx: number) => (
                  <li key={idx}>{gap}</li>
                ))}
              </ul>
            </Card>
          )}

          {/* AI Suggested Inputs from API response */}
          {intentResult.ai_suggested_inputs && (
            <Card className="border-0 shadow-xl rounded-3xl bg-white overflow-hidden mb-6">
              <div className="bg-linear-to-r from-indigo-500 to-violet-500 px-6 py-4">
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-white" />
                  <h3 className="text-white font-bold text-lg">AI Suggested Inputs</h3>
                  {intentResult.ai_suggested_inputs.recommended_sources?.length > 0 && (
                    <Badge className="ml-auto bg-white/20 text-white border-white/30">
                      {intentResult.ai_suggested_inputs.recommended_sources.length} sources
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-6">
                {intentResult.ai_suggested_inputs.reasoning && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Reasoning</h4>
                    <p className="text-slate-700 text-sm leading-relaxed">{intentResult.ai_suggested_inputs.reasoning}</p>
                  </div>
                )}
                {intentResult.ai_suggested_inputs.recommended_sources && intentResult.ai_suggested_inputs.recommended_sources.length > 0 ? (
                  <div className="space-y-4">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recommended Sources</h4>
                    <div className="grid gap-4">
                      {intentResult.ai_suggested_inputs.recommended_sources.map((source: RecommendedSource) => (
                        <div
                          key={source.id}
                          className="p-4 rounded-xl border-2 border-slate-200 bg-slate-50/50 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-mono text-slate-500">ID: {source.id}</span>
                                <Badge variant="secondary" className="text-xs">
                                  Relevance: {Math.round((source.relevance_score ?? 0) * 100)}%
                                </Badge>
                              </div>
                              <div className="font-semibold text-slate-900 mb-1">{source.title}</div>
                              <p className="text-sm text-slate-600 leading-relaxed mb-3">{source.description}</p>
                              {source.use_cases && source.use_cases.length > 0 && (
                                <div className="mb-2">
                                  <span className="text-xs font-semibold text-slate-500 uppercase">Use cases: </span>
                                  <span className="text-sm text-slate-700">{source.use_cases.join(', ')}</span>
                                </div>
                              )}
                              {source.technical_requirements && source.technical_requirements.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {source.technical_requirements.map((req: string, idx: number) => (
                                    <Badge key={idx} variant="outline" className="text-xs">{req}</Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No recommended sources from analysis.</p>
                )}
              </div>
            </Card>
          )}

          {/* Continue to Select Data Sources */}
          <div className="flex justify-center">
            <Button
              onClick={handleDiscoverInputs}
              className="bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500 hover:from-blue-600 hover:via-indigo-600 hover:to-violet-600 text-white px-8 py-6 text-base font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl"
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // SOURCES VIEW
  if (currentView === 'sources') {
    return (
      <div className="h-full overflow-y-auto bg-white">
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

          {!discoveredInputs || discoveredInputs.length === 0 ? (
            <div className="text-center py-12">
              <Database className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No recommended sources</h3>
              <p className="text-sm text-slate-600">The analysis did not return any data sources. You can still continue to the next step.</p>
              <Button
                onClick={handleProceed}
                className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
              >
                Continue without sources
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ) : (
            <>
              {/* Selection Summary - from API recommended_sources */}
              <div className="mb-6">
                <Card className="border-0 shadow-lg rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 p-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs opacity-90">Selected Sources</div>
                        <div className="text-xl font-bold">{selectedSources.length} / {discoveredInputs.length}</div>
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

              {/* Recommended sources from API response */}
              <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-white" />
                    <h3 className="text-white font-bold text-sm">Recommended Data Sources</h3>
                    <Badge className="ml-auto bg-white/20 text-white border-white/30 text-xs">
                      {discoveredInputs.length}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <div className="space-y-3">
                    {discoveredInputs.map((source) => (
                      <button
                        key={source.id}
                        onClick={() => toggleSource(source.id)}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          selectedSources.includes(source.id)
                            ? 'border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              selectedSources.includes(source.id) ? 'bg-blue-500' : 'bg-slate-100'
                            }`}>
                              <Database className={`w-5 h-5 ${
                                selectedSources.includes(source.id) ? 'text-white' : 'text-slate-600'
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-slate-900 text-sm">{source.title}</div>
                              <div className="text-xs text-slate-600 mt-1 line-clamp-2">{source.description}</div>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="text-[10px]">
                                  Relevance: {Math.round((source.relevance_score ?? 0) * 100)}%
                                </Badge>
                                {source.use_cases?.length > 0 && (
                                  <span className="text-[10px] text-slate-500">
                                    Use cases: {source.use_cases.join(', ')}
                                  </span>
                                )}
                              </div>
                            </div>
                            {selectedSources.includes(source.id) && (
                              <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Preview: selected source details from API response */}
              {selectedSourcePreview && (
                <Card className="border-0 shadow-lg rounded-2xl bg-white overflow-hidden border border-slate-200">
                  <div className="px-6 py-4 border-b border-slate-200 bg-white">
                    <div className="flex items-center gap-2.5">
                      <Eye className="w-5 h-5 text-slate-700" />
                      <h3 className="text-slate-900 font-bold text-base">Source Details</h3>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-200">
                    <div className="font-semibold text-slate-900">{selectedSourcePreview.title}</div>
                    <div className="text-xs text-slate-500 mt-1">ID: {selectedSourcePreview.id}</div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <h4 className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">Description</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedSourcePreview.description}</p>
                    </div>
                    {selectedSourcePreview.use_cases && selectedSourcePreview.use_cases.length > 0 && (
                      <div>
                        <h4 className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">Use Cases</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedSourcePreview.use_cases.map((uc: string, idx: number) => (
                            <Badge key={idx} variant="secondary" className="text-xs">{uc}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedSourcePreview.technical_requirements && selectedSourcePreview.technical_requirements.length > 0 && (
                      <div>
                        <h4 className="text-slate-500 font-semibold text-xs uppercase tracking-wider mb-2">Technical Requirements</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedSourcePreview.technical_requirements.map((req: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="text-xs">{req}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  // REVIEW VIEW
  if (currentView === 'review') {
    return (
      <div className="h-full overflow-y-auto bg-white">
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
            <div className="grid grid-cols-3 gap-6 ">
              <div>
                {/* <div className="text-sm opacity-80 mb-2">Goals</div> */}
                {/* <div className="text-4xl font-bold">{intentResult?.success_criteria?.length || 0}</div> */}
              </div>
              <div>
                <div className="text-sm opacity-80  mb-2">Data Sources</div>
                <div className="text-4xl font-bold">{selectedSources.length}</div>
              </div>
              <div>
                <div className="text-sm opacity-80 mb-2">Complexity</div>
                <div className="text-4xl font-bold">{intentResult?.estimated_complexity || 'N/A'}</div>
              </div>
            </div>
          </Card>

          {/* Quick Summary */}
          {/* <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8"> */}
            {/* <h3 className="text-xl font-bold text-slate-900 mb-4">Agent Summary</h3> */}
            {/* <p className="text-slate-700 text-lg leading-relaxed">{intentResult?.description || 'No description available'}</p> */}
          {/* </Card> */}

          {/* Goals Preview */}
          {/* <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Key Goals</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(intentResult?.success_criteria || []).slice(0, 4).map((goal: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{goal}</span>
                </div>
              ))}
            </div>
            {(intentResult?.success_criteria?.length || 0) > 4 && (
              <p className="text-sm text-slate-500 mt-4 text-center">
                +{(intentResult?.success_criteria?.length || 0) - 4} more goals
              </p>
            )}
          </Card> */}

          {/* Selected Sources - full card details from API recommended_sources */}
          <Card className="border-0 shadow-xl rounded-3xl bg-white p-8 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Selected Data Sources</h3>
            <div className="space-y-6">
              {selectedSources.map((sourceId: string) => {
                const source = discoveredInputs?.find((s) => s.id === sourceId);
                return source ? (
                  <div key={sourceId} className="p-5 rounded-xl border-2 border-blue-200 bg-blue-50/50 hover:border-blue-300 transition-all">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-slate-500">ID: {source.id}</span>
                          <Badge variant="secondary" className="text-xs">
                            Relevance: {Math.round((source.relevance_score ?? 0) * 100)}%
                          </Badge>
                        </div>
                        <div className="font-semibold text-slate-900 mb-2">{source.title}</div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-3">{source.description}</p>
                        {source.use_cases && source.use_cases.length > 0 && (
                          <div className="mb-2">
                            <span className="text-xs font-semibold text-slate-500 uppercase">Use cases: </span>
                            <span className="text-sm text-slate-700">{source.use_cases.join(', ')}</span>
                          </div>
                        )}
                        {source.technical_requirements && source.technical_requirements.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            <span className="text-xs font-semibold text-slate-500 uppercase self-center mr-1">Technical: </span>
                            {source.technical_requirements.map((req: string, idx: number) => (
                              <Badge key={idx} variant="outline" className="text-xs">{req}</Badge>
                            ))}
                          </div>
                        )}
                      </div>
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
              disabled={isSubmitting}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-12 py-6 text-base font-bold rounded-xl shadow-2xl shadow-green-500/30 transition-all hover:shadow-3xl hover:scale-105 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Confirm & Proceed
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}