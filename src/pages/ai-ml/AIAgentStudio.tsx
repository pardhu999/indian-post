import { useState } from 'react';
import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { ScrollArea } from '../../components/ui/scroll-area';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import {
  Bot,
  Sparkles,
  Send,
  CheckCircle2,
  Circle,
  FileJson,
  Code2,
  FileText,
  ChevronRight,
  Download,
  Copy,
  RefreshCw,
  AlertCircle,
  File,
  Terminal,
  Settings,
  Database,
  Activity,
  Package,
  Brain,
  Wrench,
} from 'lucide-react';
import { toast } from 'sonner';

// Local stub for disabled PYX Agent backend integration
const aiAgentService = {
  async extractRequirements() {
    throw new Error('PYX Agent backend integration is disabled');
  },
  async generatePromptTemplate() {
    throw new Error('PYX Agent backend integration is disabled');
  },
  async generateCode() {
    throw new Error('PYX Agent backend integration is disabled');
  },
};

interface PhaseStatus {
  id: number;
  name: string;
  description: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  icon: any;
}

interface AgentRequirement {
  agent_name: string;
  description: string;
  inputs: any[];
  outputs: any[];
  workflow_steps: string[];
  required_tools: string[];
  integrations: string[];
  data_dependencies: string[];
  validation_rules: string[];
  security_requirements: string[];
  performance_considerations: string[];
}

interface PromptTemplate {
  system_prompt: string;
  instruction_prompt: string;
  variables: Record<string, string | {
    description: string;
    type: string;
    required: boolean;
    example?: string;
  }>;
  tool_usage_policy: string[];
  error_handling_rules: string[];
  output_format_spec: string;
}

interface CodeFile {
  path: string;
  content: string;
  language: string;
}

const getLanguageFromPath = (path: string): string => {
  const ext = path.split('.').pop()?.toLowerCase();

  switch (ext) {
    case 'py':
      return 'python';
    case 'ts':
    case 'tsx':
      return 'typescript';
    case 'js':
    case 'jsx':
      return 'javascript';
    case 'json':
      return 'json';
    case 'md':
      return 'markdown';
    case 'txt':
    default:
      return 'text';
  }
};

interface BackendRequirements {
  libraries_required: {
    python_packages: string[];
    system_dependencies: string[];
  };
  models_required: {
    llm_models: string[];
    embedding_models: string[];
    other_ml_models: string[];
  };
  tools_required: {
    http_apis: string[];
    databases: string[];
    external_tools: string[];
  };
}

interface SelectedRequirements {
  libraries: string[];
  systemDependencies: string[];
  models: string[];
  tools: string[];
}

export function AIAgentStudio() {
  const [userRequest, setUserRequest] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'prompts' | 'code'>('overview');
  const [isRegeneratingPrompts, setIsRegeneratingPrompts] = useState(false);
  const [isSendingToPromptDesign, setIsSendingToPromptDesign] = useState(false);
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  
  // Phase outputs
  const [agentRequirements, setAgentRequirements] = useState<AgentRequirement | null>(null);
  const [backendRequirements, setBackendRequirements] = useState<BackendRequirements | null>(null);
  const [promptTemplate, setPromptTemplate] = useState<PromptTemplate | null>(null);
  const [generatedCode, setGeneratedCode] = useState<CodeFile[]>([]);

  const [selectedRequirements, setSelectedRequirements] = useState<SelectedRequirements>({
    libraries: [],
    systemDependencies: [],
    models: [],
    tools: [],
  });

  const [phases, setPhases] = useState<PhaseStatus[]>([
    {
      id: 1,
      name: 'Requirement Extraction',
      description: 'Convert natural language into structured agent requirements',
      status: 'pending',
      icon: FileJson,
    },
    {
      id: 2,
      name: 'Prompt Template Generation',
      description: 'Generate production-ready prompt templates for agent execution',
      status: 'pending',
      icon: FileText,
    },
    {
      id: 3,
      name: 'Agent Code Generation',
      description: 'Generate complete Python/FastAPI/LangGraph agent code',
      status: 'pending',
      icon: Code2,
    },
  ]);

  const handleBuildAgent = async () => {
    if (!userRequest.trim()) {
      toast.error('Please enter an agent request');
      return;
    }

    setIsBuilding(true);
    setActiveTab('requirements');
    
    // Reset all phases
    setPhases(phases.map(p => ({ ...p, status: 'pending' })));
    setAgentRequirements(null);
    setBackendRequirements(null);
    setSelectedRequirements({
      libraries: [],
      systemDependencies: [],
      models: [],
      tools: [],
    });
    setPromptTemplate(null);
    setGeneratedCode([]);

    // Phase 1: Requirement Extraction
    await executePhase(1, async () => {
      // Call backend PYX Agent API to extract requirements
      try {
        const apiResponse = await aiAgentService.extractRequirements({
          user_request: userRequest,
        });

        // Store raw backend requirements so UI can show exact structure
        setBackendRequirements(apiResponse.data as BackendRequirements);

        // Minimal agent metadata (no extra mock requirement arrays)
        const minimalRequirements: AgentRequirement = {
          agent_name: 'India Post AI Agent',
          description: userRequest,
          inputs: [],
          outputs: [],
          workflow_steps: [],
          required_tools: [],
          integrations: [],
          data_dependencies: [],
          validation_rules: [],
          security_requirements: [],
          performance_considerations: [],
        };

        setAgentRequirements(minimalRequirements);
      } catch (error: any) {
        toast.error(
          error?.message ||
            'Failed to extract requirements from PYX Agent backend'
        );
        throw error;
      }
    });

    setIsBuilding(false);
    toast.success('Phase 1 completed. Continue with Phase 2 and Phase 3 to finish the agent.');
  };

  const executePhase = async (phaseId: number, logic: () => Promise<void>) => {
    // Set phase as processing
    setPhases(prev => prev.map(p =>
      p.id === phaseId ? { ...p, status: 'processing' } : p
    ));

    try {
      // Execute phase logic
      await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate processing
      await logic();

      // Mark phase as completed
      setPhases(prev => prev.map(p =>
        p.id === phaseId ? { ...p, status: 'completed' } : p
      ));
      
      toast.success(`Phase ${phaseId} completed`);
    } catch (error) {
      // Mark phase as error
      setPhases(prev => prev.map(p =>
        p.id === phaseId ? { ...p, status: 'error' } : p
      ));
      toast.error(`Phase ${phaseId} failed`);
      throw error;
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}`);
  };

  const handleDownloadAll = () => {
    generatedCode.forEach(file => {
      const filename = file.path.split('/').pop() || 'file.txt';
      handleDownload(filename, file.content);
    });
    toast.success('All files downloaded');
  };

  const handleRegeneratePrompts = async () => {
    if (!backendRequirements) {
      toast.error('Requirements not available. Please complete Phase 1 again.');
      return;
    }

    setIsRegeneratingPrompts(true);

    try {
      // Reuse the same filtered requirements logic as "Send to Prompt Design"
    const requirements = {
        libraries_required: {
          python_packages:
            backendRequirements.libraries_required?.python_packages?.filter((pkg) =>
              selectedRequirements.libraries.includes(pkg)
            ) || [],
          system_dependencies:
            backendRequirements.libraries_required?.system_dependencies?.filter((dep) =>
              selectedRequirements.systemDependencies.includes(dep)
            ) || [],
        },
        models_required: {
          llm_models:
            backendRequirements.models_required?.llm_models?.filter((m) =>
              selectedRequirements.models.includes(m)
            ) || [],
          embedding_models:
            backendRequirements.models_required?.embedding_models?.filter((m) =>
              selectedRequirements.models.includes(m)
            ) || [],
          other_ml_models:
            backendRequirements.models_required?.other_ml_models?.filter((m) =>
              selectedRequirements.models.includes(m)
            ) || [],
        },
        tools_required: {
          http_apis:
            backendRequirements.tools_required?.http_apis?.filter((t) =>
              selectedRequirements.tools.includes(t)
            ) || [],
          databases:
            backendRequirements.tools_required?.databases?.filter((t) =>
              selectedRequirements.tools.includes(t)
            ) || [],
          external_tools:
            backendRequirements.tools_required?.external_tools?.filter((t) =>
              selectedRequirements.tools.includes(t)
            ) || [],
        },
    } as any;

      const resp = await aiAgentService.generatePromptTemplate({
        requirements,
        regenerate: true,
      });

      setPromptTemplate({
        system_prompt: resp.data.system_prompt ?? '',
        instruction_prompt: resp.data.instruction_prompt ?? '',
        variables: resp.data.variables ?? {},
        tool_usage_policy: resp.data.tool_usage_policy ?? [],
        error_handling_rules: resp.data.error_handling_rules ?? [],
        output_format_spec: resp.data.output_format_spec ?? '',
      });

      // Phase 2 is already completed, but keep it in sync
      setPhases(prev =>
        prev.map(p =>
          p.id === 2 ? { ...p, status: 'completed' as const } : p,
        ),
      );

      toast.success('Prompts regenerated successfully');
    } catch (error: any) {
      toast.error(error?.message || 'Failed to regenerate prompts');
    } finally {
      setIsRegeneratingPrompts(false);
    }
  };

  const handleGenerateCode = async () => {
    if (!backendRequirements) {
      toast.error('Please complete Phase 1: Requirements before generating code');
      return;
    }

    if (!promptTemplate) {
      toast.error('Please complete Phase 2: Prompts before generating code');
      return;
    }

    setIsGeneratingCode(true);

    try {
    const payload = {
        user_request: userRequest,
        requirements: backendRequirements,
        prompt_template: {
          system_prompt: promptTemplate.system_prompt,
          instruction_prompt: promptTemplate.instruction_prompt,
          variables: promptTemplate.variables as Record<string, string>,
          tool_usage_policy: promptTemplate.tool_usage_policy,
          error_handling_rules: promptTemplate.error_handling_rules,
          output_format_spec: promptTemplate.output_format_spec,
        },
      } as any;

      const resp = await aiAgentService.generateCode(payload);

      const rawFromApi: any = (resp.data as any) ?? {};
      const rawFiles: any = rawFromApi.files ?? rawFromApi.code_files;

      let files: CodeFile[] = [];

      if (Array.isArray(rawFiles)) {
        files = rawFiles as CodeFile[];
      } else if (rawFiles && typeof rawFiles === 'object') {
        files = Object.entries(rawFiles).map(([path, content]) => ({
          path,
          content: String(content),
          language: getLanguageFromPath(path),
        }));
      }
      if (!files.length) {
        toast.error('Code generation completed, but no files were returned from the backend');
        return;
      }

      setGeneratedCode(files);

      // Mark Phase 3 as completed
      setPhases(prev =>
        prev.map(p =>
          p.id === 3 ? { ...p, status: 'completed' as const } : p,
        ),
      );

      setActiveTab('code');
      toast.success('Agent code generated successfully (Phase 3)');
    } catch (error: any) {
      toast.error(error?.message || 'Failed to generate agent code');
      // Mark Phase 3 as error when generation fails
      setPhases(prev =>
        prev.map(p =>
          p.id === 3 ? { ...p, status: 'error' as const } : p,
        ),
      );
    } finally {
      setIsGeneratingCode(false);
    }
  };

  const getPhaseIcon = (phase: PhaseStatus) => {
    if (phase.status === 'completed') {
      return <CheckCircle2 className="w-6 h-6 text-[#2E7D32]" />;
    } else if (phase.status === 'processing') {
      return <RefreshCw className="w-6 h-6 text-[#1976D2] animate-spin" />;
    } else if (phase.status === 'error') {
      return <AlertCircle className="w-6 h-6 text-[#D32F2F]" />;
    } else {
      return <Circle className="w-6 h-6 text-[#A0A3A6]" />;
    }
  };

  const getPhaseProgress = () => {
    const completed = phases.filter(p => p.status === 'completed').length;
    return (completed / phases.length) * 100;
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] p-8">
      <PageHeader
        title="PYX Agent System"
        subtitle="Transform natural language into production-ready AI agents through 3-phase architecture"
        icon={Bot}
        actions={
          <div className="flex items-center gap-3">
            <Badge className="bg-[#C21807]/10 text-[#C21807] border-[#C21807]/20">
              <Sparkles className="w-3 h-3 mr-1" />
              4-Phase Pipeline
            </Badge>
            <Badge className="bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20">
              <Package className="w-3 h-3 mr-1" />
              Production Ready
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        {/* Left Panel - Input & Phases */}
        <div className="col-span-4 space-y-6">
          {/* Input Card */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-[#C21807]" />
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">Natural Language Input</h3>
            </div>
            
            <Textarea
              value={userRequest}
              onChange={(e) => setUserRequest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isBuilding && userRequest.trim()) {
                    handleBuildAgent();
                  }
                }
              }}
              placeholder="Describe your AI agent in natural language...&#10;&#10;Example:&#10;Create a customer support agent for India Post that can:&#10;- Answer tracking queries&#10;- Handle complaints with empathy&#10;- Provide information about postal services&#10;- Escalate complex issues to human agents&#10;- Integrate with our CRM and tracking systems"
              className="min-h-[240px] mb-4 text-sm"
              disabled={isBuilding}
            />

            <Button
              onClick={handleBuildAgent}
              disabled={isBuilding || !userRequest.trim()}
              className="w-full bg-gradient-to-r from-[#C21807] to-[#F5C518] hover:opacity-90 gap-2"
            >
              {isBuilding ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Building Agent...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Build Production Agent
                </>
              )}
            </Button>
          </Card>

          {/* 4-Phase Pipeline Progress */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">4-Phase Pipeline</h3>
              <Badge variant="outline" className="bg-[#0B1B34]/5">
                {Math.round(getPhaseProgress())}%
              </Badge>
            </div>
            
            <Progress value={getPhaseProgress()} className="mb-6" />

            <div className="space-y-4">
              {phases.map((phase, index) => (
                <div key={phase.id}>
                  <div className="flex items-start gap-3">
                    <div className="mt-1">{getPhaseIcon(phase)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-[#1A1A1A]">
                          Phase {phase.id}: {phase.name}
                        </p>
                        <Badge 
                          className={`text-xs ${
                            phase.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' :
                            phase.status === 'processing' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                            phase.status === 'error' ? 'bg-red-100 text-red-700 border-red-200' :
                            'bg-gray-100 text-gray-700 border-gray-200'
                          }`}
                        >
                          {phase.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-[#5C5F62]">{phase.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Panel - Output Tabs */}
        <div className="col-span-8 space-y-6 ">
          <Card className="bg-white rounded-xl shadow-sm border-none">
            <Tabs
              value={activeTab}
              onValueChange={(value) =>
                setActiveTab(value as 'overview' | 'requirements' | 'prompts' | 'code')
              }
              className="w-full"
            >
            <TabsList className="grid w-full grid-cols-4 bg-[#F5F7FA] p-1 rounded-lg">
              <TabsTrigger value="overview" className="data-[state=active]:bg-white">
                <div className="flex items-center gap-2 text-sm">
                  <Bot className="w-4 h-4" />
                  <span>Overview</span>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="requirements"
                disabled={!backendRequirements}
                className="data-[state=active]:bg-white"
              >
                <div className="flex items-center gap-2 text-sm">
                  <FileJson className="w-4 h-4" />
                  <span>Phase 1: Requirements</span>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="prompts"
                disabled={!promptTemplate}
                className="data-[state=active]:bg-white"
              >
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="w-4 h-4" />
                  <span>Phase 2: Prompts</span>
                </div>
              </TabsTrigger>
              <TabsTrigger
                value="code"
                disabled={generatedCode.length === 0}
                className="data-[state=active]:bg-white"
              >
                <div className="flex items-center gap-2 text-sm">
                  <Code2 className="w-4 h-4" />
                  <span>Phase 3: Code</span>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="p-6">
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-linear-to-br from-[#C21807] to-[#F5C518] rounded-full mb-6">
                  <Bot className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-3">
                  Welcome to PYX Agent System
                </h3>
                <p className="text-[#5C5F62] mb-8 max-w-2xl mx-auto leading-relaxed">
                  Transform a single natural language request into a fully functional, production-ready AI agent.
                  Our 4-phase pipeline extracts requirements, generates prompts, creates code, and prepares for deployment.
                </p>

                <div className="grid grid-cols-2 gap-6 max-w-3xl mx-auto">
                  <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#C21807] transition-all">
                    <div className="w-12 h-12 bg-[#C21807]/10 rounded-lg flex items-center justify-center mb-4">
                      <FileJson className="w-6 h-6 text-[#C21807]" />
                    </div>
                    <p className="font-semibold text-[#1A1A1A] mb-2">Requirement Extraction</p>
                    <p className="text-sm text-[#5C5F62] leading-relaxed">
                      Automatically infer complete technical and functional requirements from natural language.
                    </p>
                  </div>

                  <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#F5C518] transition-all">
                    <div className="w-12 h-12 bg-[#F5C518]/10 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-6 h-6 text-[#F5C518]" />
                    </div>
                    <p className="font-semibold text-[#1A1A1A] mb-2">Prompt Generation</p>
                    <p className="text-sm text-[#5C5F62] leading-relaxed">
                      Generate production-ready prompt templates with error handling, guardrails, and policies.
                    </p>
                  </div>

                  <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#2E7D32] transition-all">
                    <div className="w-12 h-12 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center mb-4">
                      <Code2 className="w-6 h-6 text-[#2E7D32]" />
                    </div>
                    <p className="font-semibold text-[#1A1A1A] mb-2">Code Generation</p>
                    <p className="text-sm text-[#5C5F62] leading-relaxed">
                      Produce complete Python/FastAPI/LangGraph code with modular, production-ready architecture.
                    </p>
                  </div>

                  <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#1976D2] transition-all">
                    <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-6 h-6 text-[#1976D2]" />
                    </div>
                    <p className="font-semibold text-[#1A1A1A] mb-2">Deployment Ready</p>
                    <p className="text-sm text-[#5C5F62] leading-relaxed">
                      Validated, tested, and packaged outputs ready for containerized deployment in production.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Requirements Tab */}
            <TabsContent value="requirements" className="p-0 "  >
                {backendRequirements && (
                  <ScrollArea className="h-[calc(100vh-(-285px))]">
                    <div className="p-6 space-y-6">
                      {/* libraries_required (python_packages) */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-[#C21807]" />
                          libraries_required ({backendRequirements?.libraries_required.python_packages.length ?? 0})
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {backendRequirements?.libraries_required.python_packages.map((pkg, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() =>
                                setSelectedRequirements((prev) => {
                                  const exists = prev.libraries.includes(pkg);
                                  return {
                                    ...prev,
                                    libraries: exists
                                      ? prev.libraries.filter((p) => p !== pkg)
                                      : [...prev.libraries, pkg],
                                  };
                                })
                              }
                              className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                selectedRequirements.libraries.includes(pkg)
                                  ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                  : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                              }`}
                            >
                              {pkg}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* system_dependencies (libraries_required.system_dependencies) */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Database className="w-5 h-5 text-[#C21807]" />
                          system_dependencies ({backendRequirements?.libraries_required?.system_dependencies?.length ?? 0})
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {backendRequirements?.libraries_required.system_dependencies.map((dep, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() =>
                                setSelectedRequirements((prev) => {
                                  const exists = prev.systemDependencies.includes(dep);
                                  return {
                                    ...prev,
                                    systemDependencies: exists
                                      ? prev.systemDependencies.filter((d) => d !== dep)
                                      : [...prev.systemDependencies, dep],
                                  };
                                })
                              }
                              className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                selectedRequirements.systemDependencies.includes(dep)
                                  ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                  : 'bg-[#0B1B34]/5 border-[#0B1B34]/10 text-[#1A1A1A] hover:bg-[#E0E3E6]'
                              }`}
                            >
                              {dep}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* models_required */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Brain className="w-5 h-5 text-[#C21807]" />
                          models_required
                        </h4>
                        <div className="space-y-4">
                          {/* LLM Models */}
                          {backendRequirements?.models_required?.llm_models && backendRequirements.models_required.llm_models.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">LLM:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.models_required.llm_models.map((model, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.models.includes(model);
                                        return {
                                          ...prev,
                                          models: exists
                                            ? prev.models.filter((m) => m !== model)
                                            : [...prev.models, model],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.models.includes(model)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {model}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Embedding Models */}
                          {backendRequirements?.models_required?.embedding_models && backendRequirements.models_required.embedding_models.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">Embedding:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.models_required.embedding_models.map((model, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.models.includes(model);
                                        return {
                                          ...prev,
                                          models: exists
                                            ? prev.models.filter((m) => m !== model)
                                            : [...prev.models, model],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.models.includes(model)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {model}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Other ML Models */}
                          {backendRequirements?.models_required?.other_ml_models && backendRequirements.models_required.other_ml_models.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">Other ML:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.models_required.other_ml_models.map((model, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.models.includes(model);
                                        return {
                                          ...prev,
                                          models: exists
                                            ? prev.models.filter((m) => m !== model)
                                            : [...prev.models, model],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.models.includes(model)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {model}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* tools_required */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Wrench className="w-5 h-5 text-[#C21807]" />
                          tools_required
                        </h4>
                        <div className="space-y-4">
                          {/* HTTP APIs */}
                          {backendRequirements?.tools_required?.http_apis && backendRequirements.tools_required.http_apis.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">HTTP API:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.tools_required.http_apis.map((tool, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.tools.includes(tool);
                                        return {
                                          ...prev,
                                          tools: exists
                                            ? prev.tools.filter((t) => t !== tool)
                                            : [...prev.tools, tool],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.tools.includes(tool)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {tool}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Databases */}
                          {backendRequirements?.tools_required?.databases && backendRequirements.tools_required.databases.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">Database:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.tools_required.databases.map((tool, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.tools.includes(tool);
                                        return {
                                          ...prev,
                                          tools: exists
                                            ? prev.tools.filter((t) => t !== tool)
                                            : [...prev.tools, tool],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.tools.includes(tool)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {tool}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* External Tools */}
                          {backendRequirements?.tools_required?.external_tools && backendRequirements.tools_required.external_tools.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-[#5C5F62] mb-2">External Tool:</h5>
                              <div className="grid grid-cols-2 gap-3">
                                {backendRequirements.tools_required.external_tools.map((tool, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setSelectedRequirements((prev) => {
                                        const exists = prev.tools.includes(tool);
                                        return {
                                          ...prev,
                                          tools: exists
                                            ? prev.tools.filter((t) => t !== tool)
                                            : [...prev.tools, tool],
                                        };
                                      })
                                    }
                                    className={`p-3 rounded-lg border text-left text-sm font-medium transition-colors ${
                                      selectedRequirements.tools.includes(tool)
                                        ? 'bg-[#C21807]/10 border-[#C21807] text-[#C21807]'
                                        : 'bg-[#F5F7FA] border-[#E0E3E6] text-[#1A1A1A] hover:bg-[#E0E3E6]'
                                    }`}
                                  >
                                    {tool}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Send to Prompt Design Button */}
                      <div className="pt-4 border-t border-[#E0E3E6]">
                        <Button
                          disabled={
                            isSendingToPromptDesign ||
                            !backendRequirements ||
                            (
                              selectedRequirements.libraries.length === 0 &&
                              selectedRequirements.systemDependencies.length === 0 &&
                              selectedRequirements.models.length === 0 &&
                              selectedRequirements.tools.length === 0
                            )
                          }
                          onClick={async () => {
                            if (!backendRequirements) {
                              toast.error('Requirements not loaded yet');
                              return;
                            }

                            const nothingSelected =
                              selectedRequirements.libraries.length === 0 &&
                              selectedRequirements.systemDependencies.length === 0 &&
                              selectedRequirements.models.length === 0 &&
                              selectedRequirements.tools.length === 0;

                            if (nothingSelected) {
                              toast.error('Please select at least one requirement before continuing');
                              return;
                            }

                            // Clear any existing prompt template to ensure fresh data
                            setPromptTemplate(null);

                            try {
                              setIsSendingToPromptDesign(true);
                              // Build requirements payload based on selected items
                          const requirements = {
                                libraries_required: {
                                  python_packages:
                                    backendRequirements.libraries_required?.python_packages?.filter((pkg) =>
                                      selectedRequirements.libraries.includes(pkg)
                                    ) || [],
                                  system_dependencies:
                                    backendRequirements.libraries_required?.system_dependencies?.filter((dep) =>
                                      selectedRequirements.systemDependencies.includes(dep)
                                    ) || [],
                                },
                                models_required: {
                                  llm_models:
                                    backendRequirements.models_required?.llm_models?.filter((m) =>
                                      selectedRequirements.models.includes(m)
                                    ) || [],
                                  embedding_models:
                                    backendRequirements.models_required?.embedding_models?.filter((m) =>
                                      selectedRequirements.models.includes(m)
                                    ) || [],
                                  other_ml_models:
                                    backendRequirements.models_required?.other_ml_models?.filter((m) =>
                                      selectedRequirements.models.includes(m)
                                    ) || [],
                                },
                                tools_required: {
                                  http_apis:
                                    backendRequirements.tools_required?.http_apis?.filter((t) =>
                                      selectedRequirements.tools.includes(t)
                                    ) || [],
                                  databases:
                                    backendRequirements.tools_required?.databases?.filter((t) =>
                                      selectedRequirements.tools.includes(t)
                                    ) || [],
                                  external_tools:
                                    backendRequirements.tools_required?.external_tools?.filter((t) =>
                                      selectedRequirements.tools.includes(t)
                                    ) || [],
                                },
                              } as any;

                              const resp = await aiAgentService.generatePromptTemplate({ requirements });

                              setPromptTemplate({
                                system_prompt: resp.data.system_prompt ?? '',
                                instruction_prompt: resp.data.instruction_prompt ?? '',
                                variables: resp.data.variables ?? {},
                                tool_usage_policy: resp.data.tool_usage_policy ?? [],
                                error_handling_rules: resp.data.error_handling_rules ?? [],
                                output_format_spec: resp.data.output_format_spec ?? '',
                              });

                              // Mark Phase 2 as completed
                              setPhases((prevPhases) =>
                                prevPhases.map((p) =>
                                  p.id === 2 ? { ...p, status: 'completed' as const } : p
                                )
                              );

                              setActiveTab('prompts');
                              toast.success('System Prompt generated from selected requirements');
                            } catch (error: any) {
                              toast.error(error?.message || 'Failed to generate system prompt');
                            } finally {
                              setIsSendingToPromptDesign(false);
                            }
                          }}
                        >
                          {isSendingToPromptDesign ? (
                            <>
                              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />
                              Send to Prompt Design
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </TabsContent>

              {/* Prompts Tab */}
              <TabsContent value="prompts" className="p-0">
                {promptTemplate && (
                  <ScrollArea className="  h-[calc(100vh-(-285px))]">
                    <div className="p-6 space-y-6">
                      {/* System Prompt */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <FileText className="w-5 h-5  text-[#C21807]" />
                            System Prompt
                          </h4>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleRegeneratePrompts}
                              disabled={isRegeneratingPrompts}
                            >
                              {isRegeneratingPrompts ? (
                                <>
                                  <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                                  Regenerating...
                                </>
                              ) : (
                                <>
                                  <RefreshCw className="w-4 h-4 mr-1" />
                                  Regenerate
                                </>
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopy(promptTemplate.system_prompt)}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.system_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Instruction Prompt */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <Terminal className="w-5 h-5 text-[#C21807]" />
                            Instruction Prompt (Execution Workflow)
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.instruction_prompt)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.instruction_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Variables */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Settings className="w-5 h-5 text-[#C21807]" />
                          Variables & Placeholders
                        </h4>
                        <div className="space-y-2">
                          {Object.entries(promptTemplate.variables).map(([key, value], idx) => {
                            const isObject = typeof value === 'object' && value !== null && !Array.isArray(value) && 'description' in value;
                            const varObj = isObject ? value as { description: string; type: string; required: boolean; example?: string } : null;
                            return (
                              <div key={idx} className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                                <code className="text-sm text-[#C21807] font-mono font-semibold">{key}</code>
                                {isObject && varObj ? (
                                  <div className="mt-2 space-y-1">
                                    <p className="text-sm text-[#5C5F62]">
                                      <span className="font-medium">Description:</span> {varObj.description || 'N/A'}
                                    </p>
                                    <p className="text-sm text-[#5C5F62]">
                                      <span className="font-medium">Type:</span> {varObj.type || 'N/A'}
                                    </p>
                                    <p className="text-sm text-[#5C5F62]">
                                      <span className="font-medium">Required:</span> {varObj.required ? 'Yes' : 'No'}
                                    </p>
                                    {varObj.example && (
                                      <p className="text-sm text-[#5C5F62]">
                                        <span className="font-medium">Example:</span> <code className="text-xs bg-[#E0E3E6] px-1 py-0.5 rounded">{varObj.example}</code>
                                      </p>
                                    )}
                                  </div>
                                ) : (
                                  <p className="text-sm text-[#5C5F62] mt-2">{typeof value === 'string' ? value : JSON.stringify(value)}</p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Tool Usage Policy */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Database className="w-5 h-5 text-[#C21807]" />
                          Tool Usage Policy
                        </h4>
                        <div className="space-y-2">
                          {promptTemplate.tool_usage_policy.map((policy, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                              <ChevronRight className="w-4 h-4 text-[#C21807] mt-0.5 shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{policy}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Error Handling Rules */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-[#C21807]" />
                          Error Handling Rules
                        </h4>
                        <div className="space-y-2">
                          {promptTemplate.error_handling_rules.map((rule, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{rule}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Output Format */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <FileJson className="w-5 h-5 text-[#C21807]" />
                            Output Format Specification
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.output_format_spec)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.output_format_spec}
                          </pre>
                        </div>
                      </div>

                      {/* Generate Code CTA */}
                      <div className="flex justify-end pt-4 border-t border-[#E0E3E6]">
                        <Button
                          type="button"
                          className="bg-gradient-to-r from-[#C21807] to-[#F5C518] hover:opacity-90 gap-2"
                          onClick={handleGenerateCode}
                          disabled={isGeneratingCode}
                        >
                          {isGeneratingCode ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              Generating Agent Code...
                            </>
                          ) : (
                            <>
                              <Code2 className="w-4 h-4" />
                              Generate Agent Code (Phase 3)
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </TabsContent>

              {/* Code Tab */}
              <TabsContent value="code" className="p-0">
                {generatedCode.length > 0 && (
                  <div className="flex h-[calc(100vh-(-285px))]">
                    {/* File Tree */}
                    <div className="w-72 border-r border-[#E0E3E6] overflow-y-auto">
                      <div className="p-4 border-b border-[#E0E3E6] bg-[#F5F7FA]">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-[#1A1A1A] text-sm flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            Project Files
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleDownloadAll}
                            className="h-8 px-2"
                          >
                            <Download className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-[#5C5F62]">{generatedCode.length} files generated</p>
                      </div>
                      <div className="p-2">
                        {generatedCode.map((file, idx) => {
                          const fileName = file.path.split('/').pop();
                          const folderPath = file.path.split('/').slice(0, -1).join('/');
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedFileIndex(idx)}
                              className={`w-full text-left p-3 rounded-lg text-sm transition-all mb-1 ${
                                selectedFileIndex === idx
                                  ? 'bg-[#C21807]/10 text-[#C21807] font-medium'
                                  : 'hover:bg-[#F5F7FA] text-[#1A1A1A]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <File className="w-4 h-4 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  {folderPath && (
                                    <p className="text-xs text-[#5C5F62] truncate">{folderPath}/</p>
                                  )}
                                  <p className="truncate font-medium">{fileName}</p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Code Viewer */}
                    <div className="flex-1 flex flex-col overflow-y-auto">
                      {selectedFileIndex !== null && generatedCode[selectedFileIndex] && (
                        <>
                          <div className="p-4 border-b border-[#E0E3E6] bg-[#F5F7FA] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <File className="w-4 h-4 text-[#C21807]" />
                              <code className="text-sm font-mono text-[#1A1A1A]">
                                {generatedCode[selectedFileIndex].path}
                              </code>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopy(generatedCode[selectedFileIndex].content)}
                                className="h-8 px-2"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  const filename = generatedCode[selectedFileIndex].path.split('/').pop() || 'file.txt';
                                  handleDownload(filename, generatedCode[selectedFileIndex].content);
                                }}
                                className="h-8 px-2"
                              >
                                <Download className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <ScrollArea className="flex-1">
                            <div className="p-6">
                              <pre className="text-sm font-mono text-[#1A1A1A] whitespace-pre-wrap leading-relaxed">
                                {generatedCode[selectedFileIndex].content}
                              </pre>
                            </div>
                          </ScrollArea>
                        </>
                      )}
                      {selectedFileIndex === null && (
                        <div className="flex-1 flex items-center justify-center text-[#5C5F62]">
                          Select a file to view its content
                        </div>
                      )}
                    </div>
                  </div>
                )}
                {generatedCode.length === 0 && (
                  <div className="flex items-center justify-center h-[calc(100vh-280px)] text-[#5C5F62]">
                    <div className="text-center">
                      <Code2 className="w-12 h-12 mx-auto mb-4 text-[#A0A3A6]" />
                      <p className="text-lg font-medium mb-2">No code generated yet</p>
                      <p className="text-sm">Complete Phase 3 to generate agent code</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
};


