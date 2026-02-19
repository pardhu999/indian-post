import { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  ExternalLink,
  Box,
  Globe,
  Activity,
  CheckCircle2,
  ChevronRight,
  Server,
  Cpu,
  HardDrive,
} from 'lucide-react';

interface DeploymentDetailsScreenProps {
  agentData: any;
}

const URL_LOADING_DURATION_SEC = 30;

export function DeploymentDetailsScreen({ agentData }: DeploymentDetailsScreenProps) {
  const deployResponse = agentData?.deployResponse;
  const deploymentStatus = agentData?.deploymentStatus;
  const [urlToOpen, setUrlToOpen] = useState<string | null>(null);
  const [urlCountdown, setUrlCountdown] = useState(0);

  useEffect(() => {
    if (!urlToOpen) return;
    setUrlCountdown(URL_LOADING_DURATION_SEC);
    const timer = setTimeout(() => {
      window.open(urlToOpen, '_blank', 'noopener,noreferrer');
      setUrlToOpen(null);
    }, URL_LOADING_DURATION_SEC * 1000);
    const interval = setInterval(() => {
      setUrlCountdown((c) => (c <= 1 ? 0 : c - 1));
    }, 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [urlToOpen]);

  const handlePublicUrlClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    setUrlCountdown(URL_LOADING_DURATION_SEC);
    setUrlToOpen(url);
  };

  const handleViewObservability = () => {
    window.open('/observability-dashboard', '_blank');
  };

  const status = deployResponse?.deployment_status ?? deploymentStatus?.deployment_status ?? deployResponse?.provisioning_state;
  const isSuccess = status === 'deployed' || status === 'Succeeded' || status === 'deploy';

  const publicUrl = deployResponse?.public_url;
  const displayUrl = publicUrl
    ? (publicUrl.startsWith('http') ? publicUrl : `https://${publicUrl}`)
    : deploymentStatus?.application_url ?? deploymentStatus?.url;

  const resourceConfig = deployResponse?.resource_configuration;
  const deploymentMetadata = deployResponse?.deployment_metadata;

  // Full-screen 30s loading overlay when Public URL is clicked
  if (urlToOpen) {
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
        <p className="mt-4 text-gray-600 font-medium">Opening your app...</p>
        <p className="mt-2 text-gray-500 text-sm">Opening in {urlCountdown} seconds</p>
      </div>
    );
  }

  if (!deployResponse && !deploymentStatus) {
    return (
      <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <Box className="w-12 h-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-gray-600">No deployment data available</p>
                <p className="text-gray-400 text-sm mt-1">Complete Build & Deploy and click View Deployment Details first</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className={`w-6 h-6 ${isSuccess ? 'text-green-600' : 'text-amber-600'}`} />
            <h2 className="text-gray-900 text-2xl font-semibold">Deployment Details</h2>
          </div>
          <p className="text-gray-600 text-sm">
            {isSuccess ? 'Your AI agent has been successfully deployed and is now live' : 'Deployment information'}
          </p>
        </div>

        {/* Status Banner */}
        <Card className={`bg-gradient-to-br ${isSuccess ? 'from-green-50 to-emerald-50 border-green-200' : 'from-amber-50 to-orange-50 border-amber-200'} p-6 shadow-sm`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-500' : 'bg-amber-500'}`}>
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className={`font-semibold text-lg mb-1 ${isSuccess ? 'text-green-900' : 'text-amber-900'}`}>
                {isSuccess ? 'Deployment Successful' : 'Deployment'}
              </h3>
              <p className={`text-sm mb-3 ${isSuccess ? 'text-green-700' : 'text-amber-700'}`}>
                {deployResponse?.provisioning_state === 'Succeeded' ? 'Container app is provisioned and running' : 'Your deployment details are below'}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <div className={`w-2 h-2 rounded-full animate-pulse ${isSuccess ? 'bg-green-500' : 'bg-amber-500'}`} />
                <span className={`text-xs font-medium ${isSuccess ? 'text-green-700' : 'text-amber-700'}`}>
                  {String(deployResponse?.deployment_status ?? deployResponse?.provisioning_state ?? status ?? '—').toUpperCase()}
                </span>
                {deployResponse?.deployment_timestamp && (
                  <>
                    <span className="text-gray-400 text-xs">•</span>
                    <span className="text-gray-600 text-xs">{deployResponse.deployment_timestamp}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* URLs */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-gray-600" />
            URLs
          </h3>
          <div className="space-y-3">
            {displayUrl && (
              <div className="p-4 bg-[#3B82F6]/5 rounded-lg border border-[#3B82F6]/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 text-sm font-medium flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#3B82F6]" />
                    Public URL
                  </span>
                  <Badge className="bg-green-500/20 text-green-600 border-green-500/30">Live</Badge>
                </div>
                <a
                  href={displayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handlePublicUrlClick(e, displayUrl)}
                  className="text-[#3B82F6] font-mono text-sm hover:underline flex items-center gap-2 group break-all cursor-pointer"
                >
                  {displayUrl}
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Deployment info */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
            <Box className="w-5 h-5 text-gray-600" />
            Deployment Information
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {deployResponse?.deployment_id && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Deployment ID</div>
                <div className="text-sm font-mono text-gray-900 break-all">{deployResponse.deployment_id}</div>
              </div>
            )}
            {deployResponse?.container_app_name && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Container App</div>
                <div className="text-sm font-mono text-gray-900">{deployResponse.container_app_name}</div>
              </div>
            )}
            {deployResponse?.agent_id && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Agent ID</div>
                <div className="text-sm font-mono text-gray-900 truncate" title={deployResponse.agent_id}>{deployResponse.agent_id}</div>
              </div>
            )}
            {deployResponse?.tenant_id != null && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Tenant ID</div>
                <div className="text-sm text-gray-900">{deployResponse.tenant_id}</div>
              </div>
            )}
            {deployResponse?.app_id && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">App ID</div>
                <div className="text-sm text-gray-900">{deployResponse.app_id}</div>
              </div>
            )}
          </div>
        </Card>

        {/* Resource configuration */}
        {resourceConfig && (
          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            <h3 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-gray-600" />
              Resource Configuration
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {resourceConfig.cpu != null && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <Cpu className="w-4 h-4 text-gray-500" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">CPU</div>
                    <div className="text-sm font-medium text-gray-900">{resourceConfig.cpu} cores</div>
                  </div>
                </div>
              )}
              {resourceConfig.memory && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <HardDrive className="w-4 h-4 text-gray-500" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Memory</div>
                    <div className="text-sm font-medium text-gray-900">{resourceConfig.memory}</div>
                  </div>
                </div>
              )}
              {resourceConfig.min_replicas != null && (
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Min Replicas</div>
                  <div className="text-sm text-gray-900">{resourceConfig.min_replicas}</div>
                </div>
              )}
              {resourceConfig.max_replicas != null && (
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Max Replicas</div>
                  <div className="text-sm text-gray-900">{resourceConfig.max_replicas}</div>
                </div>
              )}
              {resourceConfig.app_type && (
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">App Type</div>
                  <div className="text-sm text-gray-900">{resourceConfig.app_type}</div>
                </div>
              )}
              {resourceConfig.ingress_type && (
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Ingress</div>
                  <div className="text-sm text-gray-900">{resourceConfig.ingress_type}</div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Deployment metadata */}
        {deploymentMetadata && (
          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            <h3 className="text-gray-900 font-semibold mb-4">Deployment Metadata</h3>
            <div className="space-y-3">
              {deploymentMetadata.latest_revision && (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="text-gray-600 text-sm">Latest Revision</span>
                  <span className="text-gray-900 font-mono text-sm">{deploymentMetadata.latest_revision}</span>
                </div>
              )}
              {deploymentMetadata.app_type_config && (() => {
                const config = deploymentMetadata.app_type_config as Record<string, unknown>;
                const envVars = config.environment_variables as Record<string, string> | undefined;
                const scalarKeys = ['cpu', 'memory', 'min_replicas', 'max_replicas', 'target_port', 'ingress_type', 'deployment_type'];
                const labels: Record<string, string> = {
                  cpu: 'CPU',
                  memory: 'Memory',
                  min_replicas: 'Min Replicas',
                  max_replicas: 'Max Replicas',
                  target_port: 'Target Port',
                  ingress_type: 'Ingress Type',
                  deployment_type: 'Deployment Type',
                };
                return (
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">App type config</div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {scalarKeys.map((key) => {
                        const val = config[key];
                        if (val === undefined) return null;
                        return (
                          <div key={key} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                            <span className="text-gray-600 text-sm">{labels[key] ?? key}</span>
                            <span className="text-gray-900 text-sm font-medium">{String(val)}</span>
                          </div>
                        );
                      })}
                    </div>
                    {envVars && typeof envVars === 'object' && Object.keys(envVars).length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Environment variables</div>
                        <div className="space-y-2">
                          {Object.entries(envVars).map(([k, v]) => (
                            <div key={k} className="flex items-center justify-between py-2 px-3 bg-white rounded border border-gray-200">
                              <span className="text-gray-600 text-sm font-mono">{k}</span>
                              <span className="text-gray-900 text-sm">{String(v)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </Card>
        )}

        {/* Observability */}
        <Card className="bg-gradient-to-br from-[#3B82F6]/5 to-[#2563EB]/5 border-[#3B82F6]/20 p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6] flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 font-semibold mb-1">Monitor Your Deployment</h3>
              <p className="text-gray-600 text-sm">
                Track real-time metrics, logs, and performance analytics in the Observability Dashboard
              </p>
            </div>
          </div>
          <Button
            onClick={handleViewObservability}
            className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
          >
            <Activity className="w-4 h-4 mr-2" />
            View Observability Dashboard
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </Card>
      </div>
    </div>
  );
}
