import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { FileJson, Layers, Database, Cloud, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface BlueprintPlanningScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

export function BlueprintPlanningScreen({ agentData, onComplete }: BlueprintPlanningScreenProps) {
  const [blueprint, setBlueprint] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    generateBlueprint();
  }, []);

  const generateBlueprint = async () => {
    setIsGenerating(true);
    toast.info('Generating architecture blueprint...');

    setTimeout(() => {
      const mockBlueprint = {
        architecture: 'Microservices with Event-Driven Architecture',
        services: [
          { name: 'Intent Service', type: 'API', port: 8001 },
          { name: 'Query Handler', type: 'Worker', replicas: 3 },
          { name: 'Tracking Service', type: 'API', port: 8002 },
          { name: 'Escalation Service', type: 'Worker', replicas: 2 }
        ],
        dataFlow: [
          'User Query → API Gateway',
          'API Gateway → Intent Service',
          'Intent Service → Query Handler',
          'Query Handler → Response Cache',
          'Response Cache → User'
        ],
        deployment: {
          platform: 'Azure Container Apps',
          region: 'Central India',
          scalingPolicy: 'Auto-scale (2-10 instances)',
          estimatedCost: '₹15,000/month'
        },
        dependencies: [
          'PostgreSQL 15',
          'Redis 7',
          'RabbitMQ 3.12',
          'OpenAI GPT-4'
        ]
      };

      setBlueprint(mockBlueprint);
      setIsGenerating(false);
      toast.success('Blueprint generated successfully');
    }, 2500);
  };

  const handleApprove = () => {
    onComplete({ blueprint });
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

        {isGenerating ? (
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 text-[#3B82F6] animate-spin mx-auto" />
              <div>
                <p className="text-gray-900 font-medium">Generating Blueprint...</p>
                <p className="text-gray-500 text-sm mt-1">Analyzing requirements and designing architecture</p>
              </div>
            </div>
          </Card>
        ) : blueprint ? (
          <div className="space-y-4">
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-5 h-5 text-[#3B82F6]" />
                <h3 className="text-gray-900 font-semibold">Architecture</h3>
              </div>
              <p className="text-gray-700">{blueprint.architecture}</p>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <h3 className="text-gray-900 font-semibold mb-4">Services</h3>
              <div className="grid grid-cols-2 gap-3">
                {blueprint.services.map((service: any, idx: number) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-900 text-sm font-medium">{service.name}</span>
                      <Badge className="bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30 text-xs">
                        {service.type}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500">
                      {service.port ? `Port: ${service.port}` : `Replicas: ${service.replicas}`}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <h3 className="text-gray-900 font-semibold mb-4">Data Flow</h3>
              <div className="space-y-2">
                {blueprint.dataFlow.map((flow: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm">
                    <ChevronRight className="w-4 h-4 text-[#3B82F6]" />
                    <span className="font-mono">{flow}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="w-5 h-5 text-[#3B82F6]" />
                <h3 className="text-gray-900 font-semibold">Deployment Configuration</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(blueprint.deployment).map(([key, value]) => (
                  <div key={key}>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-gray-900 text-sm">{value as string}</div>
                  </div>
                ))}
              </div>
            </Card>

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

            <Button
              onClick={handleApprove}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
            >
              Approve Blueprint & Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}