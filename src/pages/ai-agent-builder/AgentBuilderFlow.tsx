import { useState } from 'react';
import { IntentUnderstandingScreen } from './IntentUnderstandingScreen';
import { BlueprintPlanningScreen } from './BlueprintPlanningScreen';
import { PolicyValidationScreen } from './PolicyValidationScreen';
import { CodeGenerationScreen } from './CodeGenerationScreen';
import { SCMScreen } from './SCMScreen';
import { BuildDeployScreen } from './BuildDeployScreen';
import { DeploymentDetailsScreen } from './DeploymentDetailsScreen';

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

  const advance = (step: AgentBuilderStep, data: any) => {
    setAgentData((prev) => ({
      ...prev,
      ...data,
    }));
    setCurrentStep(step);
  };

  if (currentStep === 'intent') {
    return (
      <IntentUnderstandingScreen
        onComplete={(data) => advance('blueprint', { ...agentData, ...data })}
      />
    );
  }

  if (currentStep === 'blueprint') {
    return (
      <BlueprintPlanningScreen
        agentData={agentData}
        onComplete={(data) => advance('policy', { ...agentData, ...data })}
      />
    );
  }

  if (currentStep === 'policy') {
    return (
      <PolicyValidationScreen
        agentData={agentData}
        onComplete={(data) => advance('code', { ...agentData, ...data })}
      />
    );
  }

  if (currentStep === 'code') {
    return (
      <CodeGenerationScreen
        agentData={agentData}
        onComplete={(data) => advance('scm', { ...agentData, ...data })}
      />
    );
  }

  if (currentStep === 'scm') {
    return (
      <SCMScreen
        agentData={agentData}
        onComplete={(data) => advance('build', { ...agentData, ...data })}
      />
    );
  }

  if (currentStep === 'build') {
    return (
      <BuildDeployScreen
        agentData={agentData}
        onComplete={(data) => advance('deployment', { ...agentData, ...data })}
      />
    );
  }

  return <DeploymentDetailsScreen agentData={agentData} />;
}


