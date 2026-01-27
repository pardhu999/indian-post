import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  ExternalLink,
  Box,
  Globe,
  TrendingUp,
  Activity,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface DeploymentDetailsScreenProps {
  agentData: any;
}

export function DeploymentDetailsScreen({ agentData }: DeploymentDetailsScreenProps) {
  const deploymentUrl = agentData.deploymentStatus?.url || `https://agent-${agentData.agentId?.slice(-8) || 'demo'}.azurecontainerapps.io`;
  const containerRegistry = 'indiapost.azurecr.io';
  const region = 'Central India';
  const autoScaling = '2-10 instances';

  const handleViewObservability = () => {
    // This would navigate to the observability dashboard
    window.open('/observability-dashboard', '_blank');
  };

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            <h2 className="text-gray-900 text-2xl font-semibold">Deployment Details</h2>
          </div>
          <p className="text-gray-600 text-sm">
            Your AI agent has been successfully deployed and is now live
          </p>
        </div>

        {/* Deployment Status Banner */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-green-900 font-semibold text-lg mb-1">
                Deployment Successful
              </h3>
              <p className="text-green-700 text-sm mb-3">
                Your AI agent is now live and accepting requests
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-green-700 text-xs font-medium">ACTIVE</span>
                <span className="text-green-600 text-xs">•</span>
                <span className="text-green-600 text-xs">Deployed just now</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Deployment Details */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
            <Box className="w-5 h-5 text-gray-600" />
            Deployment Information
          </h3>
          <div className="space-y-3">
            {/* Deployment URL */}
            <div className="p-4 bg-gradient-to-r from-[#3B82F6]/5 to-[#2563EB]/5 rounded-lg border border-[#3B82F6]/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 text-sm font-medium flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#3B82F6]" />
                  Deployment URL
                </span>
                <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                  Live
                </Badge>
              </div>
              <a 
                href={deploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3B82F6] font-mono text-sm hover:underline flex items-center gap-2 group"
              >
                {deploymentUrl}
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            {/* Container Registry */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Container Registry</span>
              <span className="text-gray-900 font-mono text-sm">{containerRegistry}</span>
            </div>

            {/* Region */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm">Region</span>
              <span className="text-gray-900 text-sm flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-500" />
                {region}
              </span>
            </div>

            {/* Auto-Scaling */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-gray-600 text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-gray-500" />
                Auto-Scaling
              </span>
              <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30">
                {autoScaling}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Container Details */}
        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4">Container Configuration</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">Image Tag</span>
              <span className="text-gray-900 font-mono text-xs">latest</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">CPU Allocation</span>
              <span className="text-gray-900 text-sm">0.5 cores</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">Memory Allocation</span>
              <span className="text-gray-900 text-sm">1 GB</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600 text-sm">Health Check</span>
              <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                Enabled
              </Badge>
            </div>
          </div>
        </Card>

        {/* View Observability Button */}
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