import { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { GitCommit, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { aiAgentApi } from '../../api/services/ai-ml/aiAgentApi';

// Cycling messages for "Proceeding to Build & Deploy..." (one at a time)
const BUILD_DEPLOY_MESSAGES = [
  'Getting your project ready to go live…',
  "We're building and deploying your app…",
  'Almost there—deploying your project…',
  'Your app is on its way to deployment…',
  'Making everything ready for launch…',
];

interface SCMScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onProceedingToNext?: () => void;
}

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  return false;
}

export function SCMScreen({ agentData, onComplete, onProceedingToNext }: SCMScreenProps) {
  const scmResponse = agentData?.scmResponse;
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildMessageIndex, setBuildMessageIndex] = useState(0);

  useEffect(() => {
    if (!isBuilding) return;
    setBuildMessageIndex(0);
    const interval = setInterval(() => {
      setBuildMessageIndex((prev) => (prev + 1) % BUILD_DEPLOY_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isBuilding]);

  const handleContinue = async () => {
    const commitHash = scmResponse?.commit_hash ?? (scmResponse as any)?.commit_metadata?.commit_hash;
    const agentId = agentData?.codegenResponse?.agent_id ?? agentData?.agentId ?? scmResponse?.agent_id;

    if (!commitHash) {
      toast.error('Missing commit_hash from SCM. Cannot proceed to build.');
      return;
    }
    if (!agentId) {
      toast.error('Missing agent_id. Cannot proceed to build.');
      return;
    }

    setIsBuilding(true);
    onProceedingToNext?.();
    try {
      // Do not pass tenant_id: build API uses getIntentRequestContext() (same as SCM commit), so payload gets "23" not "ip-tenant-001"
      const buildResponse = await aiAgentApi.build({
        agent_id: agentId,
        commit_hash: commitHash,
      });
      toast.success('Build triggered successfully');
      onComplete({ scmData: scmResponse, buildResponse });
    } catch (error) {
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Build failed. Please try again.');
    } finally {
      setIsBuilding(false);
    }
  };

  // Lottie overlay when "Proceed to Build & Deploy" is clicked
  if (isBuilding) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
        <div className="w-[400px] h-[400px] flex items-center justify-center">
          <DotLottieReact
            src="https://lottie.host/9a494468-0d22-4c47-81a3-537419b106a9/KDkDndKsNc.lottie"
            loop
            autoplay
            className="w-full h-full"
          />
        </div>
        <p className="mt-4 text-gray-600 font-medium">Proceeding to Build & Deploy...</p>
        <div className="mt-2 w-full max-w-xl mx-auto min-h-12 flex items-center justify-center  px-5 py-4 ">
          <p key={buildMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
            {BUILD_DEPLOY_MESSAGES[buildMessageIndex]}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Source Control Management</h2>
          <p className="text-gray-600 text-sm">
            Code committed to version control
          </p>
        </div>

        {!scmResponse ? (
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <GitCommit className="w-12 h-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-gray-600">No SCM data available</p>
                <p className="text-gray-400 text-sm mt-1">Complete Code Generation and click Commit to SCM first</p>
              </div>
            </div>
          </Card>
        ) : (
          <>
            {/* Branch only */}
            {(() => {
              const branch = scmResponse.branch ?? scmResponse.commit_metadata?.branch;
              return branch ? (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-3">Branch</h3>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-600 text-sm">Branch</span>
                    <span className="text-gray-900 font-mono text-sm font-medium">{branch}</span>
                  </div>
                </Card>
              ) : null;
            })()}

            {/* Files Committed only (from files_committed or commit_metadata.files) */}
            {(() => {
              const files = scmResponse.files_committed ?? scmResponse.commit_metadata?.files;
              if (isEmpty(files)) return null;
              return (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-3">Files Committed</h3>
                  <div className="flex flex-wrap gap-2">
                    {(files as string[]).map((file: string, i: number) => (
                      <Badge key={i} className="bg-gray-100 text-gray-700 border-gray-300 font-mono text-xs">
                        {file}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })()}

            <Button
              onClick={handleContinue}
              disabled={isBuilding}
              className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-70"
            >
              {isBuilding ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Building...
                </>
              ) : (
                <>
                  Proceed to Build & Deploy
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
