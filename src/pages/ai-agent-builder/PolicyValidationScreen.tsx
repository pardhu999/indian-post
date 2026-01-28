import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Shield, Database, Lock, Server, ChevronRight } from 'lucide-react';

interface PolicyValidationScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

export function PolicyValidationScreen({ agentData, onComplete }: PolicyValidationScreenProps) {
  const blueprintDetails = agentData?.blueprintDetails;
  const blueprintData = blueprintDetails?.blueprint_data;

  const handleContinue = () => {
    onComplete({
      policyResults: {
        blueprintDetails,
        timestamp: new Date().toISOString(),
      },
    });
  };

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Policy Validation</h2>
          <p className="text-gray-600 text-sm">
            Review blueprint security, resources, and deployment configuration
          </p>
        </div>

        {!blueprintDetails && (
          <Card className="bg-white border-gray-200 p-8 shadow-sm">
            <div className="text-center space-y-3">
              <p className="text-gray-900 font-medium">No blueprint details available</p>
              <p className="text-gray-500 text-sm">
                Please approve a blueprint in the previous step to run policy validation.
              </p>
            </div>
          </Card>
        )}

        {blueprintDetails && blueprintData && (
          <div className="space-y-4">
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-[#3B82F6]" />
                  <div>
                    <h3 className="text-gray-900 font-semibold">Blueprint Summary</h3>
                    <p className="text-gray-500 text-sm">{blueprintData.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Validation Status</div>
                  <Badge className="mt-1 bg-emerald-500/20 text-emerald-600 border-emerald-500/30">
                    {blueprintDetails.validation_status}
                  </Badge>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Blueprint ID
                  </div>
                  <div className="font-mono break-all">{blueprintDetails.blueprint_id}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Version
                  </div>
                  <div>{blueprintDetails.version}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Required Model Role
                  </div>
                  <div>{blueprintData.required_model_role}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Created At
                  </div>
                  <div>{blueprintDetails.created_at}</div>
                </div>
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-5 h-5 text-[#3B82F6]" />
                <h3 className="text-gray-900 font-semibold">Runtime & Deployment</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Runtime Environment
                  </div>
                  <div>{blueprintData.runtime_environment}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Entry Point
                  </div>
                  <div>{blueprintData.entry_point}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                    Deployment Strategy
                  </div>
                  <div>{blueprintData.deployment_strategy}</div>
                </div>
                {blueprintData.scaling_config && (
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      Scaling Config
                    </div>
                    <div>
                      {blueprintData.scaling_config.min_replicas}–{blueprintData.scaling_config.max_replicas}{' '}
                      replicas · Target {blueprintData.scaling_config.target_cpu_utilization}% CPU
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {blueprintData.dependencies && blueprintData.dependencies.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-5 h-5 text-[#3B82F6]" />
                  <h3 className="text-gray-900 font-semibold">Dependencies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {blueprintData.dependencies.map((dep: string, idx: number) => (
                    <Badge key={idx} className="bg-gray-100 text-gray-700 border-gray-300">
                      {dep}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {blueprintData.resource_requirements &&
              blueprintData.resource_requirements.length > 0 && (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <Server className="w-5 h-5 text-[#3B82F6]" />
                    <h3 className="text-gray-900 font-semibold">Resource Requirements</h3>
                  </div>
                  <div className="space-y-3 text-sm text-gray-700">
                    {blueprintData.resource_requirements.map((req: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-md bg-gray-50 border border-gray-200"
                      >
                        <div className="font-medium capitalize">{req.type}</div>
                        <div className="text-xs text-gray-600">
                          {req.cpu_cores != null && <span>{req.cpu_cores} CPU · </span>}
                          {req.memory_gb != null && <span>{req.memory_gb} GB RAM · </span>}
                          {req.storage_gb != null && <span>{req.storage_gb} GB Storage · </span>}
                          {req.network_bandwidth_mbps != null && (
                            <span>{req.network_bandwidth_mbps} Mbps</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

            {blueprintData.security_policy && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-5 h-5 text-[#3B82F6]" />
                  <h3 className="text-gray-900 font-semibold">Security Policy</h3>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  {Object.entries(blueprintData.security_policy).map(([key, value]) => (
                    <Badge
                      key={key}
                      className={
                        value as boolean
                          ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
                          : 'bg-red-500/10 text-red-700 border-red-500/30'
                      }
                    >
                      {key.replace(/_/g, ' ')}: {value ? 'Enabled' : 'Disabled'}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {blueprintData.environment_variables &&
              Object.keys(blueprintData.environment_variables).length > 0 && (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-4">Environment Variables</h3>
                  <div className="space-y-1 text-sm font-mono text-gray-700">
                    {Object.entries(blueprintData.environment_variables).map(
                      ([key, value]) => (
                        <div key={key}>
                          <span className="font-semibold">{key}</span>=
                          <span>{String(value)}</span>
                        </div>
                      )
                    )}
                  </div>
                </Card>
              )}

            {blueprintData.tags && Object.keys(blueprintData.tags).length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <h3 className="text-gray-900 font-semibold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2 text-sm">
                  {Object.entries(blueprintData.tags).map(([key, value]) => (
                    <Badge key={key} className="bg-gray-100 text-gray-700 border-gray-300">
                      {key}: {String(value)}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            <Button
              onClick={handleContinue}
              disabled={!blueprintDetails}
              className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Continue to Code Generation
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}