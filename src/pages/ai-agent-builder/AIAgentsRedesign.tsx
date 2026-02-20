import { useState } from 'react';
import { 
  Sparkles,
  CheckCircle2,
  Circle,
  ArrowRight,
  ChevronLeft,
  Zap,
  Shield,
  Rocket,
  Database,
  Settings,
  Code2,
  Package,
  Play
} from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { IntentUnderstandingScreen } from './IntentUnderstandingScreen';
import { BlueprintPlanningScreen } from './BlueprintPlanningScreen';
import { CodeGenerationScreen } from './CodeGenerationScreen';
import { SCMScreen } from './SCMScreen';
import { BuildDeployScreen } from './BuildDeployScreen';
import { DeploymentDetailsScreen } from './DeploymentDetailsScreen';

type Step = {
  id: string;
  label: string;
  description: string;
  icon: any;
  status: 'pending' | 'active' | 'completed';
  duration?: string;
};

export default function AIAgentsRedesign() {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<Step[]>([
    { 
      id: 'intent', 
      label: 'Intent Understanding', 
      description: 'Define agent purpose',
      icon: Sparkles,
      status: 'pending',
      duration: '~2 min'
    },
    { 
      id: 'blueprint', 
      label: 'Blueprint Planning', 
      description: 'Design architecture',
      icon: Settings,
      status: 'pending',
      duration: '~3 min'
    },
    { 
      id: 'codegen', 
      label: 'Code Generation', 
      description: 'Generate agent code',
      icon: Code2,
      status: 'pending',
      duration: '~4 min'
    },
    { 
      id: 'scm', 
      label: 'SCM Operations', 
      description: 'Version control setup',
      icon: Database,
      status: 'pending',
      duration: '~1 min'
    },
    { 
      id: 'build', 
      label: 'Build & Deploy', 
      description: 'Package and deploy',
      icon: Package,
      status: 'pending',
      duration: '~5 min'
    },
    { 
      id: 'deployment', 
      label: 'Deployment', 
      description: 'Live monitoring',
      icon: Rocket,
      status: 'pending',
      duration: '~1 min'
    },
  ]);

  const [agentData, setAgentData] = useState({
    intentId: '',
    agentId: '',
    tenantId: 'ip-tenant-001',
    summary: '',
    constraints: [],
    tasks: [],
    complexity: '',
    selectedInputs: [],
    blueprint: null,
    codeFiles: [],
    scmData: null,
    deploymentStatus: null,
  });

  const handleStepComplete = (stepId: string, data: any) => {
    setAgentData((prev) => ({ ...prev, ...data }));

    const currentIndex = steps.findIndex((s) => s.id === stepId);
    const updatedSteps = [...steps];
    updatedSteps[currentIndex].status = 'completed';
    
    if (currentIndex < steps.length - 1) {
      updatedSteps[currentIndex + 1].status = 'active';
      setCurrentStep(currentIndex + 1);
    }
    
    setSteps(updatedSteps);
  };

  const handleGoBack = () => {
    if (currentStep > 0) {
      const updatedSteps = [...steps];
      updatedSteps[currentStep].status = 'pending';
      updatedSteps[currentStep - 1].status = 'active';
      
      setSteps(updatedSteps);
      setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentScreen = () => {
    const currentStepData = steps[currentStep];
    
    switch (currentStepData.id) {
      case 'intent':
        return (
          <IntentUnderstandingScreen
            onComplete={(data: any) => handleStepComplete('intent', data)}
            onBack={currentStep > 0 ? handleGoBack : undefined}
            onStepStarted={() => {
              setSteps((prev) => {
                if (prev[0].status !== 'pending') return prev;
                const next = [...prev];
                next[0].status = 'active';
                return next;
              });
            }}
            onProceedingToNext={() => {
              setSteps((prev) => {
                const next = [...prev];
                next[0].status = 'completed';
                if (next[1]) next[1].status = 'active';
                return next;
              });
            }}
          />
        );
      case 'blueprint':
        return (
          <BlueprintPlanningScreen
            agentData={agentData}
            onComplete={(data: any) => handleStepComplete('blueprint', data)}
            onBack={undefined}
            onProceedingToNext={() => {
              setSteps((prev) => {
                const next = [...prev];
                next[1].status = 'completed';
                if (next[2]) next[2].status = 'active';
                return next;
              });
            }}
          />
        );
      case 'codegen':
        return (
          <CodeGenerationScreen
            agentData={agentData}
            onComplete={(data: any) => handleStepComplete('codegen', data)}
            onBack={undefined}
            onProceedingToNext={() => {
              setSteps((prev) => {
                const next = [...prev];
                next[2].status = 'completed';
                if (next[3]) next[3].status = 'active';
                return next;
              });
            }}
          />
        );
      case 'scm':
        return (
          <SCMScreen
            agentData={agentData}
            onComplete={(data: any) => handleStepComplete('scm', data)}
            onProceedingToNext={() => {
              setSteps((prev) => {
                const next = [...prev];
                next[3].status = 'completed';
                if (next[4]) next[4].status = 'active';
                return next;
              });
            }}
          />
        );
      case 'build':
        return (
          <BuildDeployScreen
            agentData={agentData}
            onComplete={(data: any) => handleStepComplete('build', data)}
            onProceedingToNext={() => {
              setSteps((prev) => {
                const next = [...prev];
                next[4].status = 'completed';
                if (next[5]) next[5].status = 'active';
                return next;
              });
            }}
          />
        );
      case 'deployment':
        return (
          <DeploymentDetailsScreen
            agentData={agentData}
            onDeploymentStepComplete={() => {
              setSteps((prev) => {
                const next = [...prev];
                if (next[5]) next[5].status = 'completed';
                return next;
              });
            }}
          />
        );
      default:
        return null;
    }
  };

  const completedSteps = steps.filter(s => s.status === 'completed').length;
  const progressPercentage = (completedSteps / steps.length) * 100;

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex overflow-hidden">
      {/* Left Sidebar - Step Progress */}
      <div className="w-80 bg-white border-r border-slate-200 flex flex-col">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-80 h-0.5 bg-slate-100 z-10">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 transition-all duration-700 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Sidebar Header */}
        <div className="px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white">
                <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="text-slate-900 font-bold text-lg tracking-tight">AI Agent Builder</h1>
              <p className="text-slate-500 text-xs">Production-ready agents</p>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-sm">
                  <span className="text-white text-xs font-bold">{completedSteps}</span>
                </div>
                <span className="text-slate-400 text-sm font-medium">/</span>
                <span className="text-slate-700 text-sm font-semibold">{steps.length}</span>
              </div>
              <div className="h-4 w-px bg-slate-300" />
              <span className="text-slate-600 text-xs font-medium">Steps</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 border border-green-200">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-700 text-xs font-semibold">Ready</span>
            </div>
          </div>
        </div>

        {/* Vertical Step List */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="space-y-3 relative">
            {/* Vertical Connector Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200" />
            
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.status === 'active';
              const isCompleted = step.status === 'completed';
              const isCurrentPending = index === currentStep && step.status === 'pending';

              return (
                <div key={step.id} className="relative">
                  {/* Connector Progress */}
                  {index < steps.length - 1 && isCompleted && (
                    <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-emerald-500 z-0" />
                  )}

                  {/* Step Item: only allow clicking current (active) step; no back — cannot go to completed or pending steps */}
                  <div 
                    onClick={() => {
                      const canGoToStep = step.status === 'active';
                      if (!canGoToStep) return;
                      setCurrentStep(index);
                      setSteps(prevSteps => prevSteps.map((s, i) => ({
                        ...s,
                        status: i < index ? 'completed' : i === index ? 'active' : 'pending'
                      })));
                    }}
                    className={`relative flex items-start gap-4 p-4 rounded-xl transition-all ${
                      step.status === 'active' ? 'cursor-pointer' : 'cursor-not-allowed opacity-90'
                    } ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 shadow-md shadow-blue-500/10' 
                        : isCompleted
                        ? 'bg-green-50/50 border-2 border-green-200/50 hover:bg-green-50'
                        : isCurrentPending
                        ? 'bg-slate-50 border-2 border-slate-300'
                        : 'bg-white border-2 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {/* Step Icon */}
                    <div className="relative z-10">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isCompleted
                            ? 'bg-gradient-to-br from-green-500 to-emerald-500 shadow-md shadow-green-500/20'
                            : isActive
                            ? 'bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25'
                            : 'bg-slate-100 border-2 border-slate-200'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        ) : (
                          <Icon 
                            className={`w-5 h-5 transition-colors ${
                              isActive ? 'text-white' : 'text-slate-400'
                            }`}
                          />
                        )}
                      </div>
                      
                      {/* Active Pulse Ring */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-xl bg-blue-500/20 animate-ping" />
                      )}
                    </div>

                    {/* Step Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3
                          className={`font-semibold text-sm transition-colors truncate ${
                            isActive ? 'text-blue-700' : isCompleted ? 'text-green-700' : 'text-slate-600'
                          }`}
                        >
                          {step.label}
                        </h3>
                        <Badge 
                          className={`text-[10px] py-0.5 px-2 ml-2 ${
                            isActive 
                              ? 'bg-blue-100 text-blue-700 border-blue-300' 
                              : isCompleted 
                              ? 'bg-green-100 text-green-700 border-green-300'
                              : 'bg-slate-100 text-slate-500 border-slate-300'
                          }`}
                        >
                          {step.duration}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {renderCurrentScreen()}
      </div>
    </div>
  );
}