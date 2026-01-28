import { useEffect, useState } from 'react';
import { IntentUnderstandingScreen } from './IntentUnderstandingScreen';
import { BlueprintPlanningScreen } from './BlueprintPlanningScreen';
import { PolicyValidationScreen } from './PolicyValidationScreen';
import { CodeGenerationScreen } from './CodeGenerationScreen';
import { SCMScreen } from './SCMScreen';
import { BuildDeployScreen } from './BuildDeployScreen';
import { DeploymentDetailsScreen } from './DeploymentDetailsScreen';
import { WorkflowStepper } from './WorkflowStepper';

type AgentBuilderStep =
  | 'intent'
  | 'blueprint'
  | 'policy'
  | 'code'
  | 'scm'
  | 'build'
  | 'deployment';

interface AgentBuilderState {
  [key: string]: any;
}

export function AgentBuilderFlow() {
  const [currentStep, setCurrentStep] = useState<AgentBuilderStep>('intent');
  const [agentData, setAgentData] = useState<AgentBuilderState>({});
  const [maxVisitedStep, setMaxVisitedStep] = useState<number>(1);

  // Load persisted state on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('agentBuilderState');
      if (!raw) return;

      const parsed = JSON.parse(raw) as {
        currentStep?: AgentBuilderStep;
        agentData?: AgentBuilderState;
        maxVisitedStep?: number;
      };

      if (parsed.currentStep) {
        setCurrentStep(parsed.currentStep);
      }
      if (parsed.agentData) {
        setAgentData(parsed.agentData);
      }
      if (typeof parsed.maxVisitedStep === 'number') {
        setMaxVisitedStep(parsed.maxVisitedStep);
      }
    } catch (e) {
      // ignore corrupted storage
      console.error('Failed to load agent builder state from storage', e);
    }
  }, []);

  const stepOrder: AgentBuilderStep[] = [
    'intent',
    'blueprint',
    'policy',
    'code',
    'scm',
    'build',
    'deployment',
  ];

  const getStepNumber = (step: AgentBuilderStep) =>
    stepOrder.indexOf(step) + 1;

  const goToStepNumber = (stepId: number) => {
    const index = stepId - 1;
    if (index < 0 || index >= stepOrder.length) return;

    // Allow navigation only to visited steps (backward navigation)
    if (stepId <= maxVisitedStep) {
      setCurrentStep(stepOrder[index]);
    }
  };

  const advance = (step: AgentBuilderStep, data: any) => {
    setAgentData((prev) => {
      const nextData = {
        ...prev,
        ...data,
      };
      return nextData;
    });
    setCurrentStep(step);
    const stepNum = getStepNumber(step);
    setMaxVisitedStep((prev) => Math.max(prev, stepNum));
  };

  // Persist wizard state whenever it changes
  useEffect(() => {
    try {
      const toStore = JSON.stringify({
        currentStep,
        agentData,
        maxVisitedStep,
      });
      window.localStorage.setItem('agentBuilderState', toStore);
    } catch (e) {
      console.error('Failed to persist agent builder state', e);
    }
  }, [currentStep, agentData, maxVisitedStep]);

  const currentStepNumber = getStepNumber(currentStep);

  return (
    <div className="h-full flex flex-col bg-linear-to-br from-gray-50 via-white to-blue-50/30">
      <WorkflowStepper
        currentStep={currentStepNumber}
        maxStep={maxVisitedStep}
        onStepClick={goToStepNumber}
      />
      <div className="flex-1">
        {currentStep === 'intent' && (
          <IntentUnderstandingScreen
            initialIntent={agentData.intent}
            initialPrompt={agentData.prompt}
            initialSelectedSources={agentData.selectedSources}
            onComplete={(data) => advance('blueprint', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'blueprint' && (
          <BlueprintPlanningScreen
            agentData={agentData}
            onComplete={(data) => advance('policy', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'policy' && (
          <PolicyValidationScreen
            agentData={agentData}
            onComplete={(data) => advance('code', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'code' && (
          <CodeGenerationScreen
            agentData={agentData}
            onComplete={(data) => advance('scm', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'scm' && (
          <SCMScreen
            agentData={agentData}
            onComplete={(data) => advance('build', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'build' && (
          <BuildDeployScreen
            agentData={agentData}
            onComplete={(data) => advance('deployment', { ...agentData, ...data })}
          />
        )}

        {currentStep === 'deployment' && (
          <DeploymentDetailsScreen agentData={agentData} />
        )}
      </div>
    </div>
  );
}

