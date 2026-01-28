import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Layers, Database, Cloud, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { BlueprintDetailsResponse, getBlueprintDetails } from '../../api/services/ai-ml/aiagent';

interface BlueprintPlanningScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

export function BlueprintPlanningScreen({ agentData, onComplete }: BlueprintPlanningScreenProps) {
  const blueprint = agentData?.planning;
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const handleApprove = async () => {
    if (!blueprint) {
      toast.error('No blueprint data available to continue');
      return;
    }

    if (!blueprint.blueprint_id) {
      toast.error('Blueprint ID is missing from planning response');
      return;
    }

    try {
      setIsLoadingDetails(true);
      toast.info('Fetching blueprint details...');

      const details: BlueprintDetailsResponse = await getBlueprintDetails(
        blueprint.blueprint_id,
        '1' // tenant_id
      );

      toast.success('Blueprint details loaded');

      onComplete({ blueprint, blueprintDetails: details });
    } catch (error: any) {
      console.error(error);
      toast.error(error?.message || 'Failed to fetch blueprint details');
    } finally {
      setIsLoadingDetails(false);
    }
  };

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Blueprint Planning</h2>
          <p className="text-gray-600 text-sm">
            AI-generated architecture and deployment configuration
          </p>
        </div>

        {!blueprint && (
          <Card className="bg-white border-gray-200 p-8 shadow-sm">
            <div className="text-center space-y-3">
              <p className="text-gray-900 font-medium">No blueprint data found</p>
              <p className="text-gray-500 text-sm">
                Complete the previous step to generate a blueprint from the planning API.
              </p>
            </div>
          </Card>
        )}

        {blueprint && (
          <div className="space-y-4">
            {blueprint.architecture_summary && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Layers className="w-5 h-5 text-[#3B82F6]" />
                  <h3 className="text-gray-900 font-semibold">Architecture</h3>
                </div>
                <p className="text-gray-700">{blueprint.architecture_summary}</p>
              </Card>
            )}

            {(blueprint.deployment_strategy ||
              blueprint.validation_status ||
              blueprint.resource_estimation) && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Cloud className="w-5 h-5 text-[#3B82F6]" />
                  <h3 className="text-gray-900 font-semibold">Deployment Configuration</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {blueprint.deployment_strategy && (
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Strategy
                      </div>
                      <div className="text-gray-900 text-sm">{blueprint.deployment_strategy}</div>
                    </div>
                  )}
                  {blueprint.validation_status && (
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Validation Status
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-600 border-emerald-500/30">
                        {blueprint.validation_status}
                      </Badge>
                    </div>
                  )}
                  {blueprint.resource_estimation && (
                    <>
                      {'cpu_cores' in blueprint.resource_estimation && (
                        <div>
                          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            CPU Cores
                          </div>
                          <div className="text-gray-900 text-sm">
                            {blueprint.resource_estimation.cpu_cores}
                          </div>
                        </div>
                      )}
                      {'memory_gb' in blueprint.resource_estimation && (
                        <div>
                          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            Memory (GB)
                          </div>
                          <div className="text-gray-900 text-sm">
                            {blueprint.resource_estimation.memory_gb}
                          </div>
                        </div>
                      )}
                      {'storage_gb' in blueprint.resource_estimation && (
                        <div>
                          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            Storage (GB)
                          </div>
                          <div className="text-gray-900 text-sm">
                            {blueprint.resource_estimation.storage_gb}
                          </div>
                        </div>
                      )}
                      {'estimated_cost_per_hour' in blueprint.resource_estimation && (
                        <div>
                          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            Est. Cost / Hour
                          </div>
                          <div className="text-gray-900 text-sm">
                            ${blueprint.resource_estimation.estimated_cost_per_hour}
                          </div>
                        </div>
                      )}
                      {'scaling_potential' in blueprint.resource_estimation && (
                        <div>
                          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            Scaling Potential
                          </div>
                          <div className="text-gray-900 text-sm">
                            {blueprint.resource_estimation.scaling_potential}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </Card>
            )}

            {blueprint.dependencies && blueprint.dependencies.length > 0 && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-5 h-5 text-[#3B82F6]" />
                  <h3 className="text-gray-900 font-semibold">Dependencies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {blueprint.dependencies.map((dep: string, idx: number) => (
                    <Badge key={idx} className="bg-gray-100 text-gray-700 border-gray-300">
                      {dep}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {blueprint.planning_metadata && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <h3 className="text-gray-900 font-semibold mb-4">Planning Metadata</h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                  {blueprint.planning_metadata.model_used && (
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Model Used
                      </div>
                      <div>{blueprint.planning_metadata.model_used}</div>
                    </div>
                  )}
                  {blueprint.planning_metadata.complexity && (
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Complexity
                      </div>
                      <div>{blueprint.planning_metadata.complexity}</div>
                    </div>
                  )}
                  {blueprint.planning_metadata.planning_time && (
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Planning Time
                      </div>
                      <div>{blueprint.planning_metadata.planning_time}</div>
                    </div>
                  )}
                </div>
                {blueprint.planning_metadata.ai_suggested_inputs != null && (
                  <div className="mt-4">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      AI Suggested Inputs
                    </div>
                    <pre className="text-xs text-gray-800 bg-gray-50 border border-gray-200 rounded-md p-3 overflow-x-auto">
                      {typeof blueprint.planning_metadata.ai_suggested_inputs === 'string'
                        ? blueprint.planning_metadata.ai_suggested_inputs
                        : JSON.stringify(blueprint.planning_metadata.ai_suggested_inputs, null, 2)}
                    </pre>
                  </div>
                )}
              </Card>
            )}

            <Button
              onClick={handleApprove}
              disabled={isLoadingDetails}
              className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoadingDetails ? 'Loading Blueprint Details...' : 'Approve Blueprint & Continue'}
              {!isLoadingDetails && <ChevronRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}