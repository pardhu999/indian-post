import { Check } from 'lucide-react';

interface WorkflowStepperProps {
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  /**
   * Highest step the user is allowed to navigate to (for back navigation).
   * Defaults to currentStep if not provided.
   */
  maxStep?: number;
}

export function WorkflowStepper({ currentStep, onStepClick, maxStep }: WorkflowStepperProps) {
  const steps = [
    { id: 1, name: 'Intent Understanding', status: 'IN PROGRESS' },
    { id: 2, name: 'Blueprint Planning', status: 'PENDING' },
    { id: 3, name: 'Policy Validation', status: 'PENDING' },
    { id: 4, name: 'Code Generation', status: 'PENDING' },
    { id: 5, name: 'SCM Operations', status: 'PENDING' },
    { id: 6, name: 'Build & Deploy', status: 'PENDING' },
    { id: 7, name: 'Deployment Details', status: 'PENDING' },
  ];

  const allowedStep = maxStep ?? currentStep;

  return (
    <div className="bg-white border-b border-gray-200 px-18 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCurrent = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            const isClickable = !!onStepClick && step.id <= allowedStep;

            const circle = (
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCurrent
                    ? 'border-[#3B82F6] bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
                    : isCompleted
                    ? 'border-[#10B981] bg-[#10B981] text-white'
                    : 'border-gray-300 bg-white text-gray-400'
                } ${isClickable ? 'cursor-pointer hover:scale-105' : ''}`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{step.id}</span>
                )}
              </div>
            );

            return (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center gap-2 relative">
                  {/* Step Circle (clickable for visited steps) */}
                  {isClickable ? (
                    <button
                      type="button"
                      onClick={() => onStepClick(step.id)}
                      className="focus:outline-none"
                    >
                      {circle}
                    </button>
                  ) : (
                    circle
                  )}

                  {/* Step Label */}
                  <div className="absolute top-12 w-32 text-center">
                    <div
                      className={`text-xs font-medium mb-0.5 ${
                        isCurrent ? 'text-[#3B82F6]' : 'text-gray-600'
                      }`}
                    >
                      {step.name}
                    </div>
                    <div
                      className={`text-[10px] uppercase tracking-wider ${
                        isCurrent ? 'text-[#3B82F6]' : 'text-gray-400'
                      }`}
                    >
                      {step.status}
                    </div>
                  </div>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-2 bg-gray-200 relative top-px">
                    <div
                      className={`h-full transition-all ${
                        step.id < currentStep ? 'bg-[#10B981]' : 'bg-gray-200'
                      }`}
                      style={{ width: step.id < currentStep ? '100%' : '0%' }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

