import { useState, useMemo, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { FileCode2, ChevronRight, CheckCircle2, Eye, ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { aiAgentApi, type CodeGenerateResponse } from '../../api/services/ai-ml/aiAgentApi';

// Cycling messages for "Committing to SCM..." (one at a time)
const SCM_COMMIT_MESSAGES = [
  'Saving everything for you…',
  'Your code is being stored safely…',
  'Securing your latest changes…',
  'Almost done—saving your work…',
  'Putting the final commit in place…',
];

interface CodeGenerationScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onBack?: () => void;
}

interface ApiFile {
  filename: string;
  content: string;
  type?: string;
}

interface CodeFile {
  path: string;
  content: string;
  type: string;
  lines: number;
  source: 'generated' | 'configuration' | 'deployment';
}

function mapFileTypeToSource(type: string | undefined): CodeFile['source'] {
  if (!type) return 'generated';
  const t = type.toLowerCase();
  if (t === 'config' || t === 'configuration') return 'configuration';
  if (t === 'deployment' || t === 'public') return 'deployment';
  return 'generated';
}

function buildFilesFromResponse(codegenResponse: any): CodeFile[] {
  if (!codegenResponse) return [];
  const files: CodeFile[] = [];

  // Dynamic API shape: files as Record<path, content> (e.g. /codegen/generate)
  const filesMap = codegenResponse.files;
  if (filesMap && typeof filesMap === 'object' && !Array.isArray(filesMap)) {
    for (const [path, content] of Object.entries(filesMap)) {
      const contentStr = typeof content === 'string' ? content : (content != null ? JSON.stringify(content) : '');
      const ext = path.split('.').pop()?.toLowerCase() || '';
      const type = ext === 'json' ? 'config' : ext === 'html' || ext === 'astro' ? 'generated' : ext;
      files.push({
        path,
        content: contentStr,
        type,
        lines: (contentStr || '').split('\n').length,
        source: mapFileTypeToSource(type),
      });
    }
    return files;
  }

  const add = (arr: ApiFile[] | undefined, source?: CodeFile['source']) => {
    if (!Array.isArray(arr)) return;
    for (const f of arr) {
      const raw = f?.content;
      const content = typeof raw === 'string' ? raw : (raw != null ? JSON.stringify(raw) : '');
      const inferredSource = source ?? mapFileTypeToSource(f?.type);
      files.push({
        path: f?.filename || 'unknown',
        content,
        type: f?.type || 'unknown',
        lines: (content || '').split('\n').length,
        source: inferredSource,
      });
    }
  };
  const fromResults = codegenResponse.generation_metadata?.results?.generated_files;
  if (Array.isArray(fromResults)) {
    add(fromResults);
  }
  add(codegenResponse.generated_files, 'generated');
  add(codegenResponse.configuration_files, 'configuration');
  add(codegenResponse.deployment_artifacts, 'deployment');
  return files;
}

export function CodeGenerationScreen({ agentData, onComplete, onBack }: CodeGenerationScreenProps) {
  const codegenFromParent = agentData?.codegenResponse;
  const [localCodegenResponse, setLocalCodegenResponse] = useState<CodeGenerateResponse | null>(null);
  const codegenResponse = codegenFromParent ?? localCodegenResponse;
  const files = useMemo(() => buildFilesFromResponse(codegenResponse), [codegenResponse]);
  const [selectedFile, setSelectedFile] = useState<CodeFile | null>(null);

  const totalLines = files.reduce((s, f) => s + f.lines, 0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [scmMessageIndex, setScmMessageIndex] = useState(0);

  useEffect(() => {
    if (!isSubmitting) return;
    setScmMessageIndex(0);
    const interval = setInterval(() => {
      setScmMessageIndex((prev) => (prev + 1) % SCM_COMMIT_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isSubmitting]);

  const blueprint = agentData?.blueprint ?? agentData?.planningResponse;
  const agentId = blueprint?.agent_id;
  const blueprintId = blueprint?.blueprint_id;
  const canTriggerCodegen = Boolean(agentId && blueprintId && !codegenResponse);

  const handleGenerateCode = async () => {
    if (!agentId || !blueprintId) return;
    setIsGenerating(true);
    try {
      const response = await aiAgentApi.generateCode({
        agent_id: agentId,
        blueprint_id: blueprintId,
        app_type: agentData?.app_type,
      });
      setLocalCodegenResponse(response);
      toast.success('Code generation complete');
    } catch (error) {
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Code generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleContinue = async () => {
    const genAgentId = codegenResponse?.agent_id ?? agentId;
    const generationId = codegenResponse?.generation_id;
    if (!genAgentId || !generationId) {
      toast.error('Missing agent_id or generation_id. Cannot commit to SCM.');
      return;
    }
    setIsSubmitting(true);
    const minAnimationMs = 5000;
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    try {
      const [scmResponse] = await Promise.all([
        aiAgentApi.scmCommit({
          generation_id: generationId,
          agent_id: genAgentId,
          commit_message: `${agentId} initial codebase`,
          branch_name: 'main',
        }),
        delay(minAnimationMs),
      ]);
      toast.success('Code committed to SCM successfully');
      onComplete({ codeFiles: files, scmResponse });
    } catch (error) {
      const err = error as { response?: { data?: { detail?: string } }; message?: string };
      const msg = typeof err.response?.data?.detail === 'string' ? err.response.data.detail : err.message;
      toast.error(msg || 'Failed to commit to SCM. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Lottie overlay when "Commit to SCM" is clicked — show until API response
  if (isSubmitting) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white overflow-hidden min-h-[85vh] p-4">
        <div className="w-[500px] h-[500px] flex items-center justify-center">
          <DotLottieReact
            src="https://lottie.host/4e0713f1-2218-483f-a4bb-d5836b895c97/tqUrHsP5K3.lottie"
            loop
            autoplay
            className="w-full h-full"
          />
        </div>
        <p className="mt-4 text-gray-600 font-medium">Committing to SCM...</p>
        <div className="mt-6 w-full max-w-xl mx-auto min-h-12 flex items-center justify-center  px-5 py-4 ">
          <p key={scmMessageIndex} className="text-sm text-slate-600 text-center animate-fade-in">
            {SCM_COMMIT_MESSAGES[scmMessageIndex]}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Top Header with Back Button */}
      {onBack && (
        <div className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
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
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left: File Tree */}
        <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-200 p-3 sm:p-4 md:p-6 overflow-y-auto bg-white max-h-64 lg:max-h-full">
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">Generated Files</h3>
            <div className="space-y-1">
              {files.length === 0 ? (
                <p className="text-gray-500 text-sm">No files in response</p>
              ) : (
                files.map((file) => (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full px-3 py-2 rounded-lg text-left flex items-center gap-2 transition-all ${
                      selectedFile?.path === file.path
                        ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-xs font-mono flex-1 truncate">{file.path}</span>
                    <span className="text-[10px] text-gray-400 shrink-0">{file.lines}L</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: File Preview & Metrics */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-6">
            <div>
              <h2 className="text-gray-900 text-xl sm:text-2xl font-semibold mb-2">Code Generation</h2>
              <p className="text-gray-600 text-sm">
                AI-generated source code and configuration files
              </p>
            </div>

            {!codegenResponse ? (
              <Card className="bg-white border-gray-200 p-12 shadow-sm">
                <div className="text-center space-y-4">
                  <Eye className="w-12 h-12 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-gray-600">No code generation data available</p>
                    <p className="text-gray-400 text-sm mt-1">
                      {canTriggerCodegen
                        ? 'Generate code from the current blueprint to preview and commit.'
                        : 'Complete Blueprint Planning and approve to generate code'}
                    </p>
                  </div>
                  {canTriggerCodegen && (
                    <Button
                      onClick={handleGenerateCode}
                      disabled={isGenerating}
                      className="bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>Generate code</>
                      )}
                    </Button>
                  )}
                </div>
              </Card>
            ) : (
              <>
                {/* Status & IDs from codegen response */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {codegenResponse.status && (
                    <Badge
                      className={
                        codegenResponse.status === 'completed'
                          ? 'bg-green-100 text-green-800 border-green-200'
                          : codegenResponse.status === 'failed'
                            ? 'bg-red-100 text-red-800 border-red-200'
                            : 'bg-amber-100 text-amber-800 border-amber-200'
                      }
                    >
                      {String(codegenResponse.status)}
                    </Badge>
                  )}
                  {codegenResponse.generation_id && (
                    <span className="text-xs text-gray-500 font-mono">{codegenResponse.generation_id}</span>
                  )}
                </div>

                {/* Summary: Total Files (from API or list), Total Lines, Stage */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <Card className="bg-white border-gray-200 p-4 shadow-sm">
                    <div className="text-gray-500 text-xs mb-1">Total Files</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {codegenResponse.file_count ?? codegenResponse.files_generated ?? codegenResponse.generation_metadata?.results?.files_generated ?? files.length}
                    </div>
                  </Card>
                  <Card className="bg-white border-gray-200 p-4 shadow-sm">
                    <div className="text-gray-500 text-xs mb-1">Total Lines</div>
                    <div className="text-2xl font-bold text-[#3B82F6]">{totalLines}</div>
                  </Card>
                  {(codegenResponse.stage ?? codegenResponse.generation_metadata?.stage) && (
                    <Card className="bg-white border-gray-200 p-4 shadow-sm">
                      <div className="text-gray-500 text-xs mb-1">Stage</div>
                      <div className="text-sm font-medium text-gray-900">
                        {codegenResponse.stage ?? codegenResponse.generation_metadata?.stage}
                      </div>
                    </Card>
                  )}
                </div>

                {/* File Preview */}
                {selectedFile ? (
                  <Card className="bg-white border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <FileCode2 className="w-5 h-5 text-[#3B82F6]" />
                        <div>
                          <div className="text-gray-900 font-semibold font-mono text-sm">{selectedFile.path}</div>
                          <div className="text-xs text-gray-500">{selectedFile.type} • {selectedFile.lines} lines</div>
                        </div>
                      </div>
                      <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                        {selectedFile.source}
                      </Badge>
                    </div>
                    <div className="bg-gray-900 rounded-lg p-4 border border-gray-200 max-h-80 overflow-auto">
                      <pre className="text-gray-200 text-xs font-mono whitespace-pre-wrap wrap-break-word">
                        {selectedFile.content}
                      </pre>
                    </div>
                  </Card>
                ) : (
                  <Card className="bg-white border-gray-200 p-12 shadow-sm">
                    <div className="text-center space-y-4">
                      <Eye className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-gray-600">Select a file to preview</p>
                        <p className="text-gray-400 text-sm mt-1">Click on a file from the left panel</p>
                      </div>
                    </div>
                  </Card>
                )}

                <Button
                  onClick={handleContinue}
                  disabled={isSubmitting}
                  className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Committing to SCM...
                    </>
                  ) : (
                    <>
                      Commit to SCM
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
