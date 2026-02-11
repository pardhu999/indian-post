import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { aiAgentApi } from '../../api/services/ai-ml/aiAgentApi';

interface BlueprintPlanningScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onBack?: () => void;
}

function formatKey(key: string): string {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  return false;
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (value instanceof Date) return value.toLocaleString();
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function renderValue(value: unknown): ReactNode {
  if (isEmpty(value)) return null;
  if (Array.isArray(value)) {
    if (value.length === 0) return null;
    if (typeof value[0] === 'string') {
      return (
        <div className="flex flex-wrap gap-2">
          {value.map((item: string, idx: number) => (
            <Badge key={idx} className="bg-gray-100 text-gray-700 border-gray-300">
              {item}
            </Badge>
          ))}
        </div>
      );
    }
    return (
      <ul className="space-y-2">
        {value.map((item: unknown, idx: number) => (
          <li key={idx} className="flex items-start gap-2 text-gray-700 text-sm">
            <ChevronRight className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
            <span>{formatValue(item)}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (typeof value === 'object' && value !== null) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {Object.entries(value).map(([k, v]) => {
          if (v === null || v === undefined) return null;
          const formatted = typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v)
            ? new Date(v).toLocaleString()
            : formatValue(v);
          return (
            <div key={k}>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{formatKey(k)}</div>
              <div className="text-gray-900 text-sm font-medium">{formatted}</div>
            </div>
          );
        })}
      </div>
    );
  }
  const str = formatValue(value);
  return str ? <p className="text-gray-700 text-sm">{str}</p> : null;
}

export function BlueprintPlanningScreen({ agentData, onComplete, onBack }: BlueprintPlanningScreenProps) {
  const blueprint = agentData?.planningResponse || null;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApprove = async () => {
    if (!blueprint?.agent_id || !blueprint?.blueprint_id) {
      toast.error('Missing agent_id or blueprint_id. Cannot generate code.');
      return;
    }
    setIsSubmitting(true);
    try {
      const codegenResponse = await aiAgentApi.generateCode({
        agent_id: blueprint.agent_id,
        blueprint_id: blueprint.blueprint_id,
        app_type: agentData?.app_type,
      });
      toast.success('Code generation complete! Proceeding to Code Generation');
      onComplete({ blueprint: agentData?.planningResponse, codegenResponse });
    } catch (error) {
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Failed to generate code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const skipKeys = new Set(['agent_id', 'blueprint_id', 'blueprint_version', 'validation_status']);
  const topLevelKeys = blueprint ? Object.keys(blueprint).filter((k) => !skipKeys.has(k) && !isEmpty(blueprint[k])) : [];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Top Header with Back Button */}
      {onBack && (
        <div className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
          <div className="max-w-5xl mx-auto">
            <Button
              variant="outline"
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-gray-300 h-8 sm:h-9 text-xs sm:text-sm"
            >
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
              <span className="hidden xs:inline">Previous Step</span>
              <span className="xs:hidden">Back</span>
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-3 sm:space-y-4 md:space-y-6">
          <div>
            <h2 className="text-gray-900 text-xl sm:text-2xl font-semibold mb-1 sm:mb-2">Blueprint Planning</h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              AI-generated architecture and deployment configuration
            </p>
          </div>

          {blueprint ? (
            <div className="space-y-4">
              {(blueprint.blueprint_id || blueprint.blueprint_version || blueprint.validation_status) && (
                <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                  {blueprint.blueprint_id && (
                    <span>Blueprint ID: <span className="font-mono text-gray-700">{blueprint.blueprint_id}</span></span>
                  )}
                  {blueprint.blueprint_version && (
                    <span>Version: <span className="font-mono text-gray-700">{blueprint.blueprint_version}</span></span>
                  )}
                  {blueprint.validation_status && (
                    <Badge className={blueprint.validation_status === 'valid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
                      {blueprint.validation_status}
                    </Badge>
                  )}
                </div>
              )}

              {topLevelKeys.map((key) => {
                const value = blueprint[key];
                if (isEmpty(value)) return null;
                const content = renderValue(value);
                if (!content) return null;
                return (
                  <Card key={key} className="bg-white border-gray-200 p-6 shadow-sm">
                    <h3 className="text-gray-900 font-semibold mb-4">{formatKey(key)}</h3>
                    {content}
                  </Card>
                );
              })}

              <Button
                onClick={handleApprove}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Code...
                  </>
                ) : (
                  <>
                    Approve Blueprint & Continue
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          ) : (
            <Card className="bg-white border-gray-200 p-12 shadow-sm">
              <div className="text-center text-gray-500">
                <p className="font-medium">No blueprint data available</p>
                <p className="text-sm mt-1">Complete the Intent Understanding step and confirm to generate the blueprint</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}