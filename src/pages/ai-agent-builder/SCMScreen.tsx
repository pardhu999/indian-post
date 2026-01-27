import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { GitBranch, GitCommit, Upload, ChevronRight, Loader2, CheckCircle2, Github } from 'lucide-react';
import { toast } from 'sonner';

interface SCMScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

type SCMStep = 'commit' | 'version' | 'push' | 'complete';

export function SCMScreen({ agentData, onComplete }: SCMScreenProps) {
  const [currentStep, setCurrentStep] = useState<SCMStep>('commit');
  const [githubRepo, setGithubRepo] = useState('');
  const [isRepoSubmitted, setIsRepoSubmitted] = useState(false);
  const [scmData, setSCMData] = useState({
    commitHash: '',
    version: '',
    branch: 'main',
    remoteUrl: 'https://github.com/india-post/ai-agents.git'
  });

  const executeCommit = async () => {
    toast.info('Committing code to local repository...');
    
    setTimeout(() => {
      const commitHash = `${Math.random().toString(36).substring(2, 9)}`;
      setSCMData(prev => ({ ...prev, commitHash }));
      setCurrentStep('version');
      toast.success(`Committed: ${commitHash}`);
    }, 1500);
  };

  const executeVersion = async () => {
    toast.info('Tagging version...');
    
    setTimeout(() => {
      const version = `v1.0.${Math.floor(Math.random() * 100)}`;
      setSCMData(prev => ({ ...prev, version }));
      setCurrentStep('push');
      toast.success(`Version tagged: ${version}`);
    }, 1000);
  };

  const executePush = async () => {
    toast.info('Pushing to remote repository...');
    
    setTimeout(() => {
      setCurrentStep('complete');
      toast.success('Successfully pushed to remote');
    }, 2000);
  };

  useEffect(() => {
    if (currentStep === 'commit') executeCommit();
  }, []);

  useEffect(() => {
    if (currentStep === 'version') executeVersion();
    if (currentStep === 'push') executePush();
  }, [currentStep]);

  const handleContinue = () => {
    onComplete({ scmData });
  };

  const handleSubmitGithubRepo = () => {
    if (!githubRepo.trim()) {
      toast.error('Please enter a valid GitHub repository URL');
      return;
    }
    
    setIsRepoSubmitted(true);
    setSCMData(prev => ({ ...prev, remoteUrl: githubRepo }));
    toast.success('GitHub repository submitted successfully!');
  };

  const steps = [
    { id: 'commit', label: 'Commit', icon: GitCommit, status: currentStep === 'commit' ? 'active' : scmData.commitHash ? 'complete' : 'pending' },
    { id: 'version', label: 'Version Tag', icon: GitBranch, status: currentStep === 'version' ? 'active' : scmData.version ? 'complete' : 'pending' },
    { id: 'push', label: 'Push to Remote', icon: Upload, status: currentStep === 'push' ? 'active' : currentStep === 'complete' ? 'complete' : 'pending' }
  ];

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Source Control Management</h2>
          <p className="text-gray-600 text-sm">
            Committing code to version control and pushing to remote repository
          </p>
        </div>

        {/* SCM Pipeline */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="grid grid-cols-3 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.status === 'active';
              const isComplete = step.status === 'complete';
              
              return (
                <div key={step.id} className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    isComplete 
                      ? 'bg-green-500/20 border-2 border-green-500'
                      : isActive
                      ? 'bg-[#3B82F6]/20 border-2 border-[#3B82F6]'
                      : 'bg-gray-100 border-2 border-gray-300'
                  }`}>
                    {isComplete ? (
                      <CheckCircle2 className="w-7 h-7 text-green-600" />
                    ) : isActive ? (
                      <Loader2 className="w-7 h-7 text-[#3B82F6] animate-spin" />
                    ) : (
                      <Icon className="w-7 h-7 text-gray-400" />
                    )}
                  </div>

                  <div className="mt-4 space-y-2">
                    <h3 className={`font-semibold text-sm ${
                      isActive ? 'text-[#3B82F6]' : isComplete ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono">
                      {isComplete ? 'COMPLETE' : isActive ? 'IN PROGRESS...' : 'PENDING'}
                    </p>
                    
                    {isComplete && (
                      <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                        Done
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Repository Details */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4">Repository Details</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Commit Hash</span>
              <span className="text-[#3B82F6] font-mono text-sm">
                {scmData.commitHash || '—'}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Version Tag</span>
              <span className="text-green-600 font-mono text-sm">
                {scmData.version || '—'}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Branch</span>
              <span className="text-gray-900 font-mono text-sm">{scmData.branch}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Remote URL</span>
              <span className="text-gray-700 font-mono text-xs truncate max-w-md">
                {scmData.remoteUrl}
              </span>
            </div>
          </div>
        </Card>

        {/* Publish to GitHub */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gray-900 flex items-center justify-center">
              <Github className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Publish to GitHub</h3>
              <p className="text-gray-500 text-xs">Connect your GitHub repository</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-gray-700 text-sm font-medium block">
              GitHub Repository URL
            </label>
            <Input
              value={githubRepo}
              onChange={(e) => setGithubRepo(e.target.value)}
              placeholder="https://github.com/username/repository-name"
              className="bg-gray-50 border-gray-300 text-gray-900 font-mono text-sm focus:border-[#3B82F6] focus:ring-[#3B82F6]"
            />
            <p className="text-xs text-gray-500">
              Enter the URL of your GitHub repository to publish your AI agent code
            </p>
          </div>

          {githubRepo && (
            <div className="mt-4 p-3 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-[#3B82F6] font-medium">Repository configured</span>
              </div>
              <p className="text-xs text-gray-600 mt-1 ml-6">
                Code will be pushed to: <span className="font-mono">{githubRepo}</span>
              </p>
            </div>
          )}

          {githubRepo && !isRepoSubmitted && (
            <Button
              onClick={handleSubmitGithubRepo}
              className="w-full mt-4 bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-11 font-medium"
            >
              <Github className="w-4 h-4 mr-2" />
              Submit GitHub Repository
            </Button>
          )}

          {isRepoSubmitted && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-700 font-semibold">Repository Submitted Successfully!</span>
              </div>
              <p className="text-sm text-green-600 mt-1 ml-7">
                Your code will be published to <span className="font-mono font-semibold">{githubRepo}</span>
              </p>
            </div>
          )}
        </Card>

        {/* Commit Timeline */}
        {currentStep === 'complete' && (
          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            <h3 className="text-gray-900 font-semibold mb-4">Recent Commits</h3>
            <div className="space-y-3">
              {[
                { hash: scmData.commitHash, message: 'feat: AI agent initial implementation', time: 'Just now' },
                { hash: '3f7a2bc', message: 'chore: setup project structure', time: '2 hours ago' },
                { hash: '9e1d4af', message: 'docs: add README and setup guide', time: '5 hours ago' }
              ].map((commit) => (
                <div key={commit.hash} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <GitCommit className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-900 text-sm font-mono truncate">{commit.message}</div>
                    <div className="text-xs text-gray-500 font-mono">{commit.hash}</div>
                  </div>
                  <div className="text-xs text-gray-500">{commit.time}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {currentStep === 'complete' && (
          <Button
            onClick={handleContinue}
            className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
          >
            Proceed to Build & Deploy
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}