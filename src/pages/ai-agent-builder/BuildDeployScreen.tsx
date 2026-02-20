import { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import {
  Box,
  ChevronRight,
  Terminal,
  Edit3,
  FileCode2,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';
import { aiAgentApi } from '../../api/services/ai-ml/aiAgentApi';

// Cycling messages for "Loading deployment details..." (one at a time)
const DEPLOY_DETAILS_MESSAGES = [
  'Setting up your deployment view…',
  'Just a moment—loading details…',
  "We're getting your deployment ready…",
  'Almost there—loading deployment info…',
  'Preparing everything for you…',
];

interface BuildDeployScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onProceedingToNext?: () => void;
}

function slugifyAppId(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'ai-agent';
}

export function BuildDeployScreen({ agentData, onComplete, onProceedingToNext }: BuildDeployScreenProps) {
  const buildResponse = agentData?.buildResponse;
  const [appName, setAppName] = useState('');
  const [logsExpanded, setLogsExpanded] = useState(true);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployMessageIndex, setDeployMessageIndex] = useState(0);

  useEffect(() => {
    if (!isDeploying) return;
    setDeployMessageIndex(0);
    const interval = setInterval(() => {
      setDeployMessageIndex((prev) => (prev + 1) % DEPLOY_DETAILS_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isDeploying]);

  const handleContinue = async () => {
    const agentId = buildResponse?.agent_id ?? agentData?.codegenResponse?.agent_id ?? agentData?.agentId;
    const imageName = buildResponse?.image_name;
    const imageTag = buildResponse?.image_tag;
    const appType = agentData?.selectedAgentType ?? agentData?.app_type ?? 'static';

    if (!agentId || !imageName || !imageTag) {
      toast.error('Missing agent_id, image_name or image_tag from build response.');
      return;
    }
    if (!appName.trim()) {
      toast.error('Please enter App/Agent Name.');
      return;
    }

    const appId = slugifyAppId(appName);

    setIsDeploying(true);
    onProceedingToNext?.();
    try {
      const deployResponse = await aiAgentApi.deploy({
        agent_id: agentId,
        app_id: appId,
        app_type: appType,
        image_name: imageName,
        image_tag: imageTag,
      });
      toast.success('Deployment triggered successfully');
      onComplete({
        deploymentStatus: {
          build_id: buildResponse?.build_id,
          image_name: imageName,
          image_tag: imageTag,
          build_status: buildResponse?.build_status,
          application_url: (deployResponse as any)?.application_url ?? buildResponse?.application_url,
          deployment_status: (deployResponse as any)?.deployment_status ?? buildResponse?.deployment_status,
          timestamp: buildResponse?.build_metadata?.build_timestamp ?? new Date().toISOString(),
        },
        deployResponse,
      });
    } catch (error) {
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Deployment failed. Please try again.');
    } finally {
      setIsDeploying(false);
    }
  };

  const buildLogs = Array.isArray(buildResponse?.build_logs) ? buildResponse.build_logs : [];
  const buildMetadata = buildResponse?.build_metadata;

  // Lottie overlay when "View Deployment Details" is clicked (deploy in progress)
  if (isDeploying) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
        <div className="w-[400px] h-[400px] flex items-center justify-center">
          <DotLottieReact
            src="https://lottie.host/8ce825ac-859f-4731-a0a4-219b6f9c6220/zM0A9jp4Ww.lottie"
            loop
            autoplay
            className="w-full h-full"
          />
        </div>
        <p className="mt-4 text-gray-600 font-medium">Loading deployment details...</p>
        <div className="mt-6 w-full max-w-xl mx-auto min-h-12 flex items-center justify-center px-5 py-4 ">
          <p key={deployMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
            {DEPLOY_DETAILS_MESSAGES[deployMessageIndex]}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Build & Deploy</h2>
          <p className="text-gray-600 text-sm">
            Build result and deployment status from the pipeline
          </p>
        </div>

        {/* App/Agent Name — used as app_id for deployment */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
              <Edit3 className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold">Name Your Agent</h3>
              <p className="text-gray-500 text-xs">Use hyphenated format (e.g. app-name). Spaces and special characters are converted to hyphens for deployment.</p>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-gray-700 text-sm font-medium block">App/Agent Name</label>
            <Input
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder="e.g., customer-support-agent, order-tracker-bot"
              className="bg-gray-50 border-gray-300 text-gray-900 text-sm focus:border-[#3B82F6] focus:ring-[#3B82F6]"
            />
          </div>
        </Card>

        {!buildResponse ? (
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <Box className="w-12 h-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-gray-600">No build data available</p>
                <p className="text-gray-400 text-sm mt-1">Complete SCM Operations and click Proceed to Build & Deploy first</p>
              </div>
            </div>
          </Card>
        ) : (
          <>
            {/* Build logs */}
            {buildLogs.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <button
                  type="button"
                  onClick={() => setLogsExpanded((e) => !e)}
                  className="flex items-center justify-between w-full text-left mb-3"
                >
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-[#3B82F6]" />
                    <h3 className="text-gray-900 font-semibold">Build Logs</h3>
                    <span className="text-xs text-gray-500">({buildLogs.length} lines)</span>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${logsExpanded ? 'rotate-90' : ''}`} />
                </button>
                {logsExpanded && (
                  <div
                    className="bg-gray-900 border border-gray-200 rounded-lg p-4 max-h-80 overflow-y-auto select-none"
                    onContextMenu={(e) => e.preventDefault()}
                    onCopy={(e) => e.preventDefault()}
                  >
                    <div className="space-y-1 font-mono text-xs text-gray-300">
                      {buildLogs.map((log: string, i: number) => (
                        <div key={i} className="whitespace-pre-wrap break-words">
                          <span className="text-gray-500 mr-2">{i + 1}</span>
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            )}

            {/* Build metadata */}
            {buildMetadata && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <FileCode2 className="w-5 h-5 text-gray-500" />
                  <h3 className="text-gray-900 font-semibold">Build Metadata</h3>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {buildMetadata.commit_hash && (
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Commit hash</div>
                      <div className="text-sm font-mono text-gray-900 truncate">{buildMetadata.commit_hash}</div>
                    </div>
                  )}
                  {buildMetadata.build_timestamp && (
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Build time</div>
                      <div className="text-sm text-gray-900">{buildMetadata.build_timestamp}</div>
                    </div>
                  )}
                  {buildMetadata.kaniko_version && (
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 sm:col-span-2">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Kaniko</div>
                      <div className="text-sm font-mono text-gray-700">{buildMetadata.kaniko_version}</div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            <Button
              onClick={handleContinue}
              disabled={isDeploying}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-70"
            >
              {isDeploying ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deploying...
                </>
              ) : (
                <>
                  View Deployment Details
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
