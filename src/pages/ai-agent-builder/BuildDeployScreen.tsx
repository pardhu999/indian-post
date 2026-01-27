import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { 
  Box, 
  Shield, 
  FileCheck, 
  Upload as UploadIcon, 
  Rocket, 
  ChevronRight, 
  Loader2,
  CheckCircle2,
  Terminal,
  Edit3
} from 'lucide-react';
import { toast } from 'sonner';

interface BuildDeployScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

type BuildStep = {
  id: string;
  label: string;
  icon: any;
  status: 'pending' | 'running' | 'complete' | 'error';
  logs: string[];
};

export function BuildDeployScreen({ agentData, onComplete }: BuildDeployScreenProps) {
  const [appName, setAppName] = useState('');
  const [isAppNameSaved, setIsAppNameSaved] = useState(false);
  const [steps, setSteps] = useState<BuildStep[]>([
    { id: 'build', label: 'Build Container Image', icon: Box, status: 'pending', logs: [] },
    { id: 'scan', label: 'Security Scan', icon: Shield, status: 'pending', logs: [] },
    { id: 'sign', label: 'Sign Image', icon: FileCheck, status: 'pending', logs: [] },
    { id: 'push', label: 'Push to Registry', icon: UploadIcon, status: 'pending', logs: [] },
    { id: 'deploy', label: 'Deploy to Azure', icon: Rocket, status: 'pending', logs: [] }
  ]);

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [deploymentUrl, setDeploymentUrl] = useState('');

  const handleSaveAppName = () => {
    if (appName.trim()) {
      setIsAppNameSaved(true);
      toast.success('App name saved successfully!');
    }
  };

  const executeStep = async (index: number) => {
    if (index >= steps.length) {
      const url = `https://agent-${agentData.agentId.slice(-8)}.azurecontainerapps.io`;
      setDeploymentUrl(url);
      toast.success('Deployment complete!');
      return;
    }

    const step = steps[index];
    
    setSteps(prev => prev.map((s, i) => 
      i === index ? { ...s, status: 'running' as const } : s
    ));

    setTimeout(() => {
      const mockLogs = {
        build: [
          '[1/5] FROM docker.io/library/python:3.11-slim',
          '[2/5] COPY requirements.txt .',
          '[3/5] RUN pip install -r requirements.txt',
          '[4/5] COPY . .',
          '[5/5] CMD ["python", "main.py"]',
          'Successfully built image: agent-builder:latest'
        ],
        scan: [
          'Running Trivy security scan...',
          'Scanning OS packages...',
          'Scanning application dependencies...',
          'Found 0 CRITICAL, 0 HIGH vulnerabilities',
          'Security scan PASSED'
        ],
        sign: [
          'Signing image with Azure Key Vault...',
          'Using certificate: prod-signing-cert',
          'Image signature: sha256:abc123...',
          'Image signed successfully'
        ],
        push: [
          'Pushing to indiapost.azurecr.io...',
          'The push refers to repository [indiapost.azurecr.io/agent-builder]',
          'latest: digest: sha256:def456... size: 2841',
          'Push complete'
        ],
        deploy: [
          'Creating Azure Container App...',
          'Configuring auto-scaling (2-10 instances)...',
          'Setting up health probes...',
          'Deploying to Central India region...',
          'Container app is live and healthy'
        ]
      };

      setSteps(prev => prev.map((s, i) => 
        i === index 
          ? { ...s, status: 'complete' as const, logs: mockLogs[s.id as keyof typeof mockLogs] || [] }
          : s
      ));

      toast.success(`${step.label} complete`);
      
      setCurrentStepIndex(index + 1);
    }, 2000 + Math.random() * 1000);
  };

  useEffect(() => {
    executeStep(currentStepIndex);
  }, [currentStepIndex]);

  const handleContinue = () => {
    onComplete({ 
      deploymentStatus: {
        url: deploymentUrl,
        status: 'live',
        timestamp: new Date().toISOString()
      }
    });
  };

  const allComplete = steps.every(s => s.status === 'complete');

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Build</h2>
          <p className="text-gray-600 text-sm">
            Building container image and deploying to Azure Container Apps
          </p>
        </div>

        {/* App/Agent Name Input */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
              <Edit3 className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Name Your Agent</h3>
              <p className="text-gray-500 text-xs">Choose a memorable name for your AI agent</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-gray-700 text-sm font-medium block">
              App/Agent Name
            </label>
            <div className="flex gap-3">
              <Input
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="e.g., Customer Support Agent, Order Tracker Bot"
                className="flex-1 bg-gray-50 border-gray-300 text-gray-900 text-sm focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                disabled={isAppNameSaved}
              />
              {!isAppNameSaved && (
                <Button
                  onClick={handleSaveAppName}
                  disabled={!appName.trim()}
                  className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 px-6"
                >
                  Save
                </Button>
              )}
            </div>
            {!isAppNameSaved && (
              <p className="text-xs text-gray-500">
                This name will be used to identify your agent in the dashboard
              </p>
            )}
          </div>

          {isAppNameSaved && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-700 font-semibold">Agent name saved successfully!</span>
              </div>
              <p className="text-sm text-green-600 mt-1 ml-7">
                Your agent is now registered as <span className="font-semibold">"{appName}"</span>
              </p>
            </div>
          )}
        </Card>

        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-gray-900 font-semibold">Deployment Pipeline</h3>
            <Badge className={allComplete 
              ? 'bg-green-500/20 text-green-600 border-green-500/30'
              : 'bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30'
            }>
              {allComplete ? 'Complete' : `Step ${currentStepIndex + 1} of ${steps.length}`}
            </Badge>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isRunning = step.status === 'running';
              const isComplete = step.status === 'complete';
              const isPending = step.status === 'pending';

              return (
                <div key={step.id} className="space-y-2">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isComplete 
                        ? 'bg-green-500/20 border-2 border-green-500'
                        : isRunning
                        ? 'bg-[#3B82F6]/20 border-2 border-[#3B82F6]'
                        : 'bg-gray-100 border-2 border-gray-300'
                    }`}>
                      {isComplete ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : isRunning ? (
                        <Loader2 className="w-5 h-5 text-[#3B82F6] animate-spin" />
                      ) : (
                        <Icon className="w-5 h-5 text-gray-400" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium ${
                          isRunning ? 'text-[#3B82F6]' : isComplete ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </h4>
                        <span className="text-xs text-gray-400 font-mono">
                          {isComplete ? 'DONE' : isRunning ? 'RUNNING...' : 'PENDING'}
                        </span>
                      </div>

                      {isRunning && (
                        <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] animate-pulse w-3/4" />
                        </div>
                      )}
                    </div>
                  </div>

                  {step.logs.length > 0 && (
                    <div className="ml-14 bg-gray-900 border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Terminal className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400 font-mono">BUILD LOGS</span>
                      </div>
                      <div className="space-y-1">
                        {step.logs.map((log, i) => (
                          <div key={i} className="text-xs font-mono text-gray-300">
                            <span className="text-gray-600 mr-2">{i + 1}</span>
                            {log}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {allComplete && (
          <>
            <Button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
            >
              View Deployment Details
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}