import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../components/ui/accordion';
import { ChevronRight, ChevronLeft, Loader2, FileText, List, Zap, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { aiAgentApi } from '../../api/services/ai-ml/aiAgentApi';

// Cycling messages for "Generating Code..." (one at a time, like blueprint)
const CODE_GEN_MESSAGES = [
  'AI is generating your code...',
  'Understanding your requirements...',
  'Building smart components for you...',
  'Setting everything up smoothly...',
  'Adding the final touches...',
  'Your project is almost ready!',
  'Just a few more seconds...',
];

/** One section contract from the blueprint (section_id, purpose, required_content_elements, etc.) */
interface SectionContract {
  section_id?: string;
  purpose?: string;
  required_content_elements?: string[];
  heading_requirements?: { level?: number; text?: string; required?: boolean };
  animation_rules?: { allowed?: boolean; type?: string; reduced_motion_fallback?: boolean };
  accessibility_rules?: {
    aria_labels?: string[];
    keyboard_navigation?: boolean;
    screen_reader_text?: string;
  };
  [key: string]: unknown;
}

function parseSectionContracts(value: unknown): SectionContract[] | null {
  if (Array.isArray(value) && value.length > 0) {
    const first = value[0];
    if (typeof first === 'object' && first !== null && 'section_id' in first) {
      return value as SectionContract[];
    }
    if (typeof first === 'string') {
      const parsed: SectionContract[] = [];
      for (const item of value) {
        try {
          const obj = JSON.parse(item as string) as SectionContract;
          if (obj && typeof obj === 'object' && 'section_id' in obj) parsed.push(obj);
        } catch {
          // skip invalid JSON
        }
      }
      return parsed.length > 0 ? parsed : null;
    }
  }
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    const entries = Object.values(value);
    if (entries.length > 0 && entries.some((v) => typeof v === 'object' && v !== null && 'section_id' in v)) {
      return entries as SectionContract[];
    }
  }
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return parseSectionContracts(parsed);
    } catch {
      return null;
    }
  }
  return null;
}

function SectionContractsAccordion({ contracts }: { contracts: SectionContract[] }) {
  return (
    <Accordion type="multiple" className="w-full" defaultValue={[]}>
      {contracts.map((section, idx) => {
        const id = section.section_id ?? `section-${idx}`;
        const title = section.section_id ? formatKey(section.section_id) : `Section ${idx + 1}`;
        return (
          <AccordionItem key={id} value={id} className="border border-gray-200 rounded-lg mb-2 overflow-hidden">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 data-[state=open]:bg-gray-50">
              <span className="font-semibold text-gray-900">{title}</span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 pt-0">
              <div className="space-y-4 text-sm">
                {section.purpose && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      <FileText className="w-3.5 h-3.5" /> Purpose
                    </div>
                    <p className="text-gray-700 leading-relaxed">{section.purpose}</p>
                  </div>
                )}
                {section.required_content_elements && section.required_content_elements.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      <List className="w-3.5 h-3.5" /> Required content elements
                    </div>
                    <ul className="space-y-1.5 pl-4 list-disc text-gray-700">
                      {section.required_content_elements.slice(0, 15).map((el: string, i: number) => (
                        <li key={i} className="leading-relaxed wrap-break-word">{el}</li>
                      ))}
                      {section.required_content_elements.length > 15 && (
                        <li className="text-gray-500">+{section.required_content_elements.length - 15} more</li>
                      )}
                    </ul>
                  </div>
                )}
                {section.heading_requirements && (
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Heading</div>
                    <p className="text-gray-700">
                      Level {section.heading_requirements.level} — {section.heading_requirements.text ?? '—'}
                      {section.heading_requirements.required && ' (required)'}
                    </p>
                  </div>
                )}
                {section.animation_rules && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      <Zap className="w-3.5 h-3.5" /> Animation
                    </div>
                    <p className="text-gray-700 wrap-break-word">
                      {section.animation_rules.type ?? (section.animation_rules.allowed ? 'Allowed' : 'Not specified')}
                    </p>
                  </div>
                )}
                {section.accessibility_rules && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      <Shield className="w-3.5 h-3.5" /> Accessibility
                    </div>
                    {section.accessibility_rules.screen_reader_text && (
                      <p className="text-gray-700 wrap-break-word mb-2">
                        {section.accessibility_rules.screen_reader_text}
                      </p>
                    )}
                    {section.accessibility_rules.aria_labels && section.accessibility_rules.aria_labels.length > 0 && (
                      <ul className="space-y-1 pl-4 list-disc text-gray-600">
                        {section.accessibility_rules.aria_labels.slice(0, 5).map((label: string, i: number) => (
                          <li key={i}>{label}</li>
                        ))}
                        {section.accessibility_rules.aria_labels.length > 5 && (
                          <li className="text-gray-500">+{section.accessibility_rules.aria_labels.length - 5} more</li>
                        )}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

interface BlueprintPlanningScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onBack?: () => void;
  onProceedingToNext?: () => void;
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(value).map(([k, v]) => {
          if (v === null || v === undefined) return null;
          const formatted = typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v)
            ? new Date(v).toLocaleString()
            : formatValue(v);
          const isLongString = typeof formatted === 'string' && formatted.length > 50;
          return (
            <div
              key={k}
              className={`min-w-0 ${isLongString ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{formatKey(k)}</div>
              <div className="text-gray-900 text-sm font-medium wrap-break-word break-all min-w-0">
                {formatted}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  const str = formatValue(value);
  return str ? <p className="text-gray-700 text-sm">{str}</p> : null;
}

export function BlueprintPlanningScreen({ agentData, onComplete, onBack, onProceedingToNext }: BlueprintPlanningScreenProps) {
  const blueprint = agentData?.planningResponse || null;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showBlueprintLottie, setShowBlueprintLottie] = useState(false);
  const [codeGenMessageIndex, setCodeGenMessageIndex] = useState(0);

  useEffect(() => {
    if (!showBlueprintLottie) return;
    const interval = setInterval(() => {
      setCodeGenMessageIndex((prev) => (prev + 1) % CODE_GEN_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [showBlueprintLottie]);

  const handleApprove = async () => {
    if (!blueprint?.agent_id || !blueprint?.blueprint_id) {
      toast.error('Missing agent_id or blueprint_id. Cannot generate code.');
      return;
    }
    setIsSubmitting(true);
    setCodeGenMessageIndex(0);
    setShowBlueprintLottie(true);
    onProceedingToNext?.();
    try {
      const codegenResponse = await aiAgentApi.generateCode({
        agent_id: blueprint.agent_id,
        blueprint_id: blueprint.blueprint_id,
        app_type: agentData?.app_type,
      });
      setShowBlueprintLottie(false);
      toast.success('Code generation complete! Proceeding to Code Generation');
      onComplete({ blueprint: agentData?.planningResponse, codegenResponse });
    } catch (error) {
      setShowBlueprintLottie(false);
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Failed to generate code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const skipKeys = new Set([
    'agent_id', 'blueprint_id', 'blueprint_version', 'validation_status',
    'intent_id', 'immutability_hash', 'intentId', 'immutabilityHash',
    'global_constraints', 'tech_stack_lock', 'file_system_map',
    'globalConstraints', 'techStackLock', 'fileSystemMap',
    'next_stage', 'nextStage',
  ]);
  const topLevelKeys = blueprint ? Object.keys(blueprint).filter((k) => !skipKeys.has(k) && !isEmpty(blueprint[k])) : [];

  // Lottie animation when "Approve Blueprint & Continue" is clicked
  if (showBlueprintLottie) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
        <div className="w-[500px] h-[500px] flex items-center justify-center">
          <DotLottieReact
            src="https://lottie.host/228f9131-da52-48b5-95d4-12952811462c/nJMBN9V01E.lottie"
            loop
            autoplay
            className="w-full h-full"
          />
        </div>
        <p className="mt-4 text-gray-600 font-medium">Generating Code...</p>
        <div className="mt-2 w-full max-w-xl mx-auto min-h-[3rem] flex items-center justify-center  px-5 py-4 ">
          <p key={codeGenMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
            {CODE_GEN_MESSAGES[codeGenMessageIndex]}
          </p>
        </div>
      </div>
    );
  }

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
                const isSectionContractsKey =
                  key === 'section_contracts' || key === 'sectionContracts';
                const sectionContracts = isSectionContractsKey ? parseSectionContracts(value) : null;
                const content =
                  sectionContracts && sectionContracts.length > 0 ? (
                    <SectionContractsAccordion contracts={sectionContracts} />
                  ) : (
                    renderValue(value)
                  );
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
                className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-70"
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