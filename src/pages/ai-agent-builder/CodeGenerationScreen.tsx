import { useEffect, useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  FileCode2,
  FolderOpen,
  ChevronRight,
  Loader2,
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  CodegenGenerateResponse,
  CodegenFileArtifact,
  generateCodeArtifacts,
} from '../../api/services/ai-ml/aiagent';

interface CodeGenerationScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

type FileCategory = 'generated' | 'config' | 'deployment';

interface SelectedFileState {
  category: FileCategory;
  file: CodegenFileArtifact;
}

export function CodeGenerationScreen({ agentData, onComplete }: CodeGenerationScreenProps) {
  const [result, setResult] = useState<CodegenGenerateResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<FileCategory>('generated');
  const [selectedFile, setSelectedFile] = useState<SelectedFileState | null>(null);

  useEffect(() => {
    generateCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generateCode = async () => {
    const agentId =
      agentData?.intent?.agent_id ??
      agentData?.planning?.agent_id;
    const blueprintId =
      agentData?.planning?.blueprint_id ??
      agentData?.blueprintDetails?.blueprint_id;

    if (!agentId || !blueprintId) {
      toast.error('Missing agent or blueprint ID for code generation');
      return;
    }

    setIsGenerating(true);
    toast.info('Generating code artifacts...');

    try {
      const payload = {
        agent_id: agentId,
        blueprint_id: blueprintId,
        tenant_id: '1',
        generation_options: {},
      };

      const response = await generateCodeArtifacts(payload);
      setResult(response);

      if (response.generated_files?.length) {
        setSelectedCategory('generated');
        setSelectedFile({
          category: 'generated',
          file: response.generated_files[0],
        });
      }

      toast.success('Code generation complete');
    } catch (error: any) {
      console.error(error);
      toast.error(error?.message || 'Failed to generate code');
    } finally {
      setIsGenerating(false);
    }
  };

  const getFilesForCategory = (category: FileCategory): CodegenFileArtifact[] => {
    if (!result) return [];
    if (category === 'generated') return result.generated_files || [];
    if (category === 'config') return result.configuration_files || [];
    return result.deployment_artifacts || [];
  };

  const handleContinue = () => {
    if (!result) {
      toast.error('No generated code to continue');
      return;
    }

    onComplete({ codegen: result });
  };

  const files = getFilesForCategory(selectedCategory);

  return (
    <div className="h-full flex flex-col lg:flex-row">
      {/* Left: File List */}
      <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-200 p-4 sm:p-6 overflow-y-auto bg-white max-h-64 lg:max-h-full">
        <div className="mb-4">
          <h3 className="text-gray-900 font-semibold mb-3">Generated Artifacts</h3>
          <div className="flex gap-2 mb-3">
            <Button
              variant={selectedCategory === 'generated' ? 'default' : 'outline'}
              className={
                selectedCategory === 'generated'
                  ? 'bg-[#3B82F6] text-white border-0 h-8 px-3 text-xs'
                  : 'h-8 px-3 text-xs'
              }
              onClick={() => setSelectedCategory('generated')}
            >
              Source Files
            </Button>
            <Button
              variant={selectedCategory === 'config' ? 'default' : 'outline'}
              className={
                selectedCategory === 'config'
                  ? 'bg-[#3B82F6] text-white border-0 h-8 px-3 text-xs'
                  : 'h-8 px-3 text-xs'
              }
              onClick={() => setSelectedCategory('config')}
            >
              Config Files
            </Button>
            <Button
              variant={selectedCategory === 'deployment' ? 'default' : 'outline'}
              className={
                selectedCategory === 'deployment'
                  ? 'bg-[#3B82F6] text-white border-0 h-8 px-3 text-xs'
                  : 'h-8 px-3 text-xs'
              }
              onClick={() => setSelectedCategory('deployment')}
            >
              Deployment
            </Button>
          </div>
        </div>

        {isGenerating ? (
          <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        ) : !result ? (
          <div className="text-sm text-gray-500">
            No code artifacts generated yet.
          </div>
        ) : files.length === 0 ? (
          <div className="text-sm text-gray-500">
            No files in this category.
          </div>
        ) : (
          <div className="space-y-1">
            {files.map((file) => (
              <button
                key={`${selectedCategory}-${file.filename}`}
                onClick={() =>
                  setSelectedFile({ category: selectedCategory, file })
                }
                className={`w-full px-3 py-2 rounded-lg text-left flex items-center gap-2 transition-all ${
                  selectedFile?.file.filename === file.filename &&
                  selectedFile?.category === selectedCategory
                    ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <FolderOpen className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-xs font-mono flex-1 truncate">
                  {file.filename}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: File Preview & Metrics */}
      <div className="flex-1 p-8 overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h2 className="text-gray-900 text-2xl font-semibold mb-2">
              Code Generation
            </h2>
            <p className="text-gray-600 text-sm">
              AI-generated source code, configuration, and deployment artifacts
              from the code generation service.
            </p>
          </div>

          {isGenerating ? (
            <Card className="bg-white border-gray-200 p-12 shadow-sm">
              <div className="text-center space-y-4">
                <Loader2 className="w-12 h-12 text-[#3B82F6] animate-spin mx-auto" />
                <div>
                  <p className="text-gray-900 font-medium">Generating Code...</p>
                  <p className="text-gray-500 text-sm mt-1">
                    This may take a few moments
                  </p>
                </div>
              </div>
            </Card>
          ) : !result ? (
            <Card className="bg-white border-gray-200 p-12 shadow-sm">
              <div className="text-center space-y-4">
                <Eye className="w-12 h-12 text-gray-400 mx-auto" />
                <div>
                  <p className="text-gray-600">No generation run yet</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Once code is generated, files and quality metrics will appear
                    here.
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <>
              {/* Summary Stats based on API response */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-white border-gray-200 p-4 shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">Generation ID</div>
                  <div className="text-xs font-mono text-gray-900 break-all">
                    {result.generation_id}
                  </div>
                </Card>
                <Card className="bg-white border-gray-200 p-4 shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">Source Files</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {result.generated_files?.length || 0}
                  </div>
                </Card>
                <Card className="bg-white border-gray-200 p-4 shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">Config Files</div>
                  <div className="text-2xl font-bold text-[#3B82F6]">
                    {result.configuration_files?.length || 0}
                  </div>
                </Card>
                <Card className="bg-white border-gray-200 p-4 shadow-sm">
                  <div className="text-gray-500 text-xs mb-1">Deployment Artifacts</div>
                  <div className="text-2xl font-bold text-green-600">
                    {result.deployment_artifacts?.length || 0}
                  </div>
                </Card>
              </div>

              {/* Quality & Security */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.quality_metrics && (
                  <Card className="bg-white border-gray-200 p-6 shadow-sm">
                    <div className="text-gray-900 font-semibold mb-2">
                      Quality Metrics
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Overall Score
                        </div>
                        <div>{result.quality_metrics.overall_score}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Total Lines
                        </div>
                        <div>{result.quality_metrics.total_lines}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Files Analyzed
                        </div>
                        <div>{result.quality_metrics.files_analyzed}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Parallel Coverage
                        </div>
                        <div>
                          {result.quality_metrics.metrics?.parallel_coverage ??
                            'N/A'}
                        </div>
                      </div>
                    </div>
                  </Card>
                )}

                {result.security_scan_results && (
                  <Card className="bg-white border-gray-200 p-6 shadow-sm">
                    <div className="text-gray-900 font-semibold mb-2">
                      Security Scan
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-gray-700">
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Risk Level
                        </div>
                        <Badge className="mt-1 bg-emerald-500/20 text-emerald-600 border-emerald-500/30">
                          {result.security_scan_results.risk_level}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Issues Found
                        </div>
                        <div>{result.security_scan_results.issues_found}</div>
                      </div>
                      <div className="col-span-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                          Scan Time
                        </div>
                        <div>{result.security_scan_results.scan_timestamp}</div>
                      </div>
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
                        <div className="text-gray-900 font-semibold font-mono text-sm">
                          {selectedFile.file.filename}
                        </div>
                        <div className="text-xs text-gray-500">
                          {selectedFile.category === 'generated'
                            ? 'Source'
                            : selectedFile.category === 'config'
                            ? 'Configuration'
                            : 'Deployment Artifact'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-900 rounded-lg p-4 border border-gray-200">
                    <pre className="text-gray-200 text-xs font-mono overflow-x-auto">
                      {selectedFile.file.content}
                    </pre>
                  </div>
                </Card>
              ) : (
                <Card className="bg-white border-gray-200 p-12 shadow-sm">
                  <div className="text-center space-y-4">
                    <Eye className="w-12 h-12 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-gray-600">Select a file to preview</p>
                      <p className="text-gray-400 text-sm mt-1">
                        Click on a file from the left panel
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              <Button
                onClick={handleContinue}
                disabled={!result}
                className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Continue to SCM
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}