import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Target, 
  Shield, 
  ListTodo,
  Gauge,
  CheckCircle2,
  Info
} from 'lucide-react';
import { toast } from 'sonner';

interface InteractiveModeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data: any) => void;
  initialPrompt: string;
}

type InteractiveStep = 'goals' | 'constraints' | 'tasks' | 'complexity' | 'review';

export function InteractiveModeDialog({ isOpen, onClose, onComplete, initialPrompt }: InteractiveModeDialogProps) {
  const [currentStep, setCurrentStep] = useState<InteractiveStep>('goals');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    summary: '',
    goals: ['', '', ''],
    constraints: ['', ''],
    tasks: [
      { name: '', priority: 'medium' as 'high' | 'medium' | 'low' }
    ],
    complexity: 'Medium' as 'Low' | 'Medium' | 'High' | 'Very High',
    estimatedTime: '2-4 weeks'
  });

  useEffect(() => {
    if (isOpen && initialPrompt) {
      // Auto-generate summary from initial prompt
      setFormData(prev => ({
        ...prev,
        summary: `AI-powered agent based on: ${initialPrompt.slice(0, 100)}...`
      }));
    }
  }, [isOpen, initialPrompt]);

  const steps: { id: InteractiveStep; label: string; icon: any; description: string }[] = [
    { id: 'goals', label: 'Define Goals', icon: Target, description: 'What should your agent accomplish?' },
    { id: 'constraints', label: 'Set Constraints', icon: Shield, description: 'Define limitations and requirements' },
    { id: 'tasks', label: 'Specify Tasks', icon: ListTodo, description: 'Break down into specific tasks' },
    { id: 'complexity', label: 'Complexity', icon: Gauge, description: 'Assess project complexity' },
    { id: 'review', label: 'Review', icon: CheckCircle2, description: 'Review and confirm' }
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1].id);
    }
  };

  const handleAddGoal = () => {
    setFormData(prev => ({
      ...prev,
      goals: [...prev.goals, '']
    }));
  };

  const handleRemoveGoal = (index: number) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
  };

  const handleGoalChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.map((g, i) => i === index ? value : g)
    }));
  };

  const handleAddConstraint = () => {
    setFormData(prev => ({
      ...prev,
      constraints: [...prev.constraints, '']
    }));
  };

  const handleRemoveConstraint = (index: number) => {
    setFormData(prev => ({
      ...prev,
      constraints: prev.constraints.filter((_, i) => i !== index)
    }));
  };

  const handleConstraintChange = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      constraints: prev.constraints.map((c, i) => i === index ? value : c)
    }));
  };

  const handleAddTask = () => {
    setFormData(prev => ({
      ...prev,
      tasks: [...prev.tasks, { name: '', priority: 'medium' }]
    }));
  };

  const handleRemoveTask = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index)
    }));
  };

  const handleTaskChange = (index: number, field: 'name' | 'priority', value: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((t, i) => 
        i === index ? { ...t, [field]: value } : t
      )
    }));
  };

  const handleConfirm = async () => {
    setIsProcessing(true);
    toast.info('Processing interactive configuration...');

    // Simulate API call to /intent/interactive/confirm
    setTimeout(() => {
      const filteredGoals = formData.goals.filter(g => g.trim());
      const filteredConstraints = formData.constraints.filter(c => c.trim());
      const filteredTasks = formData.tasks.filter(t => t.name.trim());

      if (filteredGoals.length === 0) {
        toast.error('Please add at least one goal');
        setIsProcessing(false);
        return;
      }

      const result = {
        intent_id: `intent_${Date.now()}`,
        agent_id: `agent_${Date.now()}`,
        summary: formData.summary,
        goals: filteredGoals,
        constraints: filteredConstraints,
        tasks: filteredTasks,
        complexity: formData.complexity,
        confidence: 0.95
      };

      onComplete({
        intentId: result.intent_id,
        agentId: result.agent_id,
        summary: result.summary,
        constraints: result.constraints,
        tasks: result.tasks,
        complexity: result.complexity
      });

      setIsProcessing(false);
      toast.success('Interactive configuration complete!');
      onClose();
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'goals':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Define Your Agent's Goals</h3>
              <p className="text-sm text-gray-600 mb-4">
                What do you want your AI agent to accomplish? Be specific and measurable.
              </p>
            </div>

            <div className="space-y-3">
              {formData.goals.map((goal, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={goal}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleGoalChange(index, e.target.value)}
                    placeholder={`Goal ${index + 1}: e.g., Handle 100+ customer queries per day`}
                    className="flex-1 bg-white border-gray-300"
                  />
                  {formData.goals.length > 1 && (
                    <Button
                      onClick={() => handleRemoveGoal(index)}
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Button
              onClick={handleAddGoal}
              variant="outline"
              size="sm"
              className="w-full border-gray-300 text-gray-700"
            >
              + Add Another Goal
            </Button>

            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                <div className="text-xs text-blue-700">
                  <strong>Tip:</strong> Good goals are specific, measurable, and aligned with business outcomes.
                </div>
              </div>
            </div>
          </div>
        );

      case 'constraints':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Set Constraints & Requirements</h3>
              <p className="text-sm text-gray-600 mb-4">
                Define technical, business, or regulatory constraints your agent must follow.
              </p>
            </div>

            <div className="space-y-3">
              {formData.constraints.map((constraint, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={constraint}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleConstraintChange(index, e.target.value)}
                    placeholder={`Constraint ${index + 1}: e.g., Response time < 2 seconds`}
                    className="flex-1 bg-white border-gray-300"
                  />
                  {formData.constraints.length > 1 && (
                    <Button
                      onClick={() => handleRemoveConstraint(index)}
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <Button
              onClick={handleAddConstraint}
              variant="outline"
              size="sm"
              className="w-full border-gray-300 text-gray-700"
            >
              + Add Another Constraint
            </Button>

            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 mt-0.5" />
                <div className="text-xs text-amber-700">
                  <strong>Examples:</strong> Compliance requirements, performance targets, language support, data privacy rules.
                </div>
              </div>
            </div>
          </div>
        );

      case 'tasks':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Break Down Into Tasks</h3>
              <p className="text-sm text-gray-600 mb-4">
                List the specific tasks your agent will perform and their priorities.
              </p>
            </div>

            <div className="space-y-3">
              {formData.tasks.map((task, index) => (
                <Card key={index} className="p-3 bg-white border-gray-200">
                  <div className="flex items-start gap-2">
                    <div className="flex-1 space-y-2">
                      <Input
                        value={task.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleTaskChange(index, 'name', e.target.value)}
                        placeholder={`Task ${index + 1}: e.g., Query Classification`}
                        className="bg-gray-50 border-gray-300"
                      />
                      <select
                        value={task.priority}
                        onChange={(e) => handleTaskChange(index, 'priority', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                    </div>
                    {formData.tasks.length > 1 && (
                      <Button
                        onClick={() => handleRemoveTask(index)}
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            <Button
              onClick={handleAddTask}
              variant="outline"
              size="sm"
              className="w-full border-gray-300 text-gray-700"
            >
              + Add Another Task
            </Button>
          </div>
        );

      case 'complexity':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Assess Project Complexity</h3>
              <p className="text-sm text-gray-600 mb-4">
                Help us understand the complexity level to estimate resources and timeline.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(['Low', 'Medium', 'High', 'Very High'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setFormData(prev => ({ ...prev, complexity: level }))}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.complexity === level
                      ? 'border-[#3B82F6] bg-[#3B82F6]/10'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-lg font-semibold ${
                      formData.complexity === level ? 'text-[#3B82F6]' : 'text-gray-900'
                    }`}>
                      {level}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {level === 'Low' && '< 2 weeks'}
                      {level === 'Medium' && '2-4 weeks'}
                      {level === 'High' && '1-2 months'}
                      {level === 'Very High' && '2+ months'}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Complexity Factors:</h4>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>• Number of integrations and data sources</li>
                <li>• Complexity of business logic and rules</li>
                <li>• Compliance and security requirements</li>
                <li>• Expected scale and performance needs</li>
              </ul>
            </div>
          </div>
        );

      case 'review':
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Review Your Configuration</h3>
              <p className="text-sm text-gray-600 mb-4">
                Please review your agent configuration before proceeding.
              </p>
            </div>

            <Card className="bg-white border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Summary</h4>
              <p className="text-sm text-gray-700">{formData.summary}</p>
            </Card>

            <Card className="bg-white border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">
                Goals ({formData.goals.filter(g => g.trim()).length})
              </h4>
              <ul className="space-y-1">
                {formData.goals.filter(g => g.trim()).map((goal, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" />
                    {goal}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-white border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">
                Constraints ({formData.constraints.filter(c => c.trim()).length})
              </h4>
              <ul className="space-y-1">
                {formData.constraints.filter(c => c.trim()).map((constraint, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <Shield className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    {constraint}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-white border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">
                Tasks ({formData.tasks.filter(t => t.name.trim()).length})
              </h4>
              <div className="space-y-2">
                {formData.tasks.filter(t => t.name.trim()).map((task, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{task.name}</span>
                    <Badge className={`${
                      task.priority === 'high' 
                        ? 'bg-red-500/20 text-red-600 border-red-500/30'
                        : task.priority === 'medium'
                        ? 'bg-amber-500/20 text-amber-600 border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-600 border-blue-500/30'
                    }`}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-900">Complexity</h4>
                <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                  {formData.complexity}
                </Badge>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4">
      <Card className="bg-white w-full max-w-3xl max-h-[95vh] sm:max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#2563EB] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Interactive Mode</h2>
                <p className="text-sm text-gray-600">Step-by-step agent configuration</p>
              </div>
            </div>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isComplete = index < currentStepIndex;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className={`flex items-center gap-2 flex-1 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isComplete
                        ? 'bg-green-500'
                        : isActive
                        ? 'bg-[#3B82F6]'
                        : 'bg-gray-200'
                    }`}>
                      {isComplete ? (
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      ) : (
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                      )}
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-0.5 ${isComplete ? 'bg-green-500' : 'bg-gray-200'}`} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 text-sm text-gray-600">
            Step {currentStepIndex + 1} of {steps.length}: {steps[currentStepIndex].description}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderStepContent()}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentStepIndex === 0}
            variant="outline"
            className="border-gray-300"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          {currentStep === 'review' ? (
            <Button
              onClick={handleConfirm}
              disabled={isProcessing}
              className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  Confirm & Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white"
            >
              Next Step
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}