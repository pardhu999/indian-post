import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { FileCode2, FolderOpen, ChevronRight, Loader2, CheckCircle2, Eye, XCircle, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

interface CodeGenerationScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
  onBack?: () => void;
}

interface CodeFile {
  path: string;
  language: string;
  status: 'generated' | 'rejected';
  lines: number;
  reason?: string;
}

export function CodeGenerationScreen({ agentData, onComplete, onBack }: CodeGenerationScreenProps) {
  const [files, setFiles] = useState<CodeFile[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFile, setSelectedFile] = useState<CodeFile | null>(null);

  useEffect(() => {
    generateCode();
  }, []);

  const generateCode = async () => {
    setIsGenerating(true);
    toast.info('Generating code...');

    setTimeout(() => {
      const mockFiles: CodeFile[] = [
        { path: 'src/services/intent-service.py', language: 'Python', status: 'generated', lines: 245 },
        { path: 'src/services/query-handler.py', language: 'Python', status: 'generated', lines: 189 },
        { path: 'src/services/tracking-service.py', language: 'Python', status: 'generated', lines: 156 },
        { path: 'src/api/routes.py', language: 'Python', status: 'generated', lines: 98 },
        { path: 'src/models/agent.py', language: 'Python', status: 'generated', lines: 67 },
        { path: 'src/utils/helpers.py', language: 'Python', status: 'generated', lines: 43 },
        { path: 'tests/test_intent.py', language: 'Python', status: 'rejected', lines: 0, reason: 'Incomplete test coverage' },
        { path: 'docker-compose.yml', language: 'YAML', status: 'generated', lines: 54 },
        { path: 'Dockerfile', language: 'Docker', status: 'generated', lines: 22 },
        { path: 'requirements.txt', language: 'Text', status: 'generated', lines: 18 }
      ];

      setFiles(mockFiles);
      setIsGenerating(false);
      toast.success('Code generation complete');
    }, 3000);
  };

  const handleContinue = () => {
    const generatedFiles = files.filter(f => f.status === 'generated');
    onComplete({ codeFiles: generatedFiles });
  };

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
            
            {isGenerating ? (
              <div className="space-y-2">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                {files.map((file) => (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFile(file)}
                    className={`w-full px-3 py-2 rounded-lg text-left flex items-center gap-2 transition-all ${
                      selectedFile?.path === file.path
                        ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {file.status === 'generated' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className="text-xs font-mono flex-1 truncate">{file.path}</span>
                    <span className="text-[10px] text-gray-400">{file.lines}L</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: File Preview */}
        <div className="flex-1 p-8 overflow-y-auto bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-6">
            <div>
              <h2 className="text-gray-900 text-2xl font-semibold mb-2">Code Generation</h2>
              <p className="text-gray-600 text-sm">
                AI-generated source code and configuration files
              </p>
            </div>

            {isGenerating ? (
              <Card className="bg-white border-gray-200 p-12 shadow-sm">
                <div className="text-center space-y-4">
                  <Loader2 className="w-12 h-12 text-[#3B82F6] animate-spin mx-auto" />
                  <div>
                    <p className="text-gray-900 font-medium">Generating Code...</p>
                    <p className="text-gray-500 text-sm mt-1">This may take a few moments</p>
                  </div>
                </div>
              </Card>
            ) : (
              <>
                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-white border-gray-200 p-4 shadow-sm">
                    <div className="text-gray-500 text-xs mb-1">Total Files</div>
                    <div className="text-2xl font-bold text-gray-900">{files.length}</div>
                  </Card>
                  <Card className="bg-white border-gray-200 p-4 shadow-sm">
                    <div className="text-gray-500 text-xs mb-1">Generated</div>
                    <div className="text-2xl font-bold text-green-600">
                      {files.filter(f => f.status === 'generated').length}
                    </div>
                  </Card>
                  <Card className="bg-white border-gray-200 p-4 shadow-sm">
                    <div className="text-gray-500 text-xs mb-1">Total Lines</div>
                    <div className="text-2xl font-bold text-[#3B82F6]">
                      {files.reduce((sum, f) => sum + f.lines, 0)}
                    </div>
                  </Card>
                </div>

                {/* File Preview */}
                {selectedFile ? (
                  <Card className="bg-white border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <FileCode2 className="w-5 h-5 text-[#3B82F6]" />
                        <div>
                          <div className="text-gray-900 font-semibold font-mono text-sm">{selectedFile.path}</div>
                          <div className="text-xs text-gray-500">{selectedFile.language} • {selectedFile.lines} lines</div>
                        </div>
                      </div>
                      <Badge className={selectedFile.status === 'generated' 
                        ? 'bg-green-500/20 text-green-600 border-green-500/30'
                        : 'bg-red-500/20 text-red-600 border-red-500/30'
                      }>
                        {selectedFile.status}
                      </Badge>
                    </div>

                    {selectedFile.status === 'rejected' ? (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-600 text-sm">
                          <strong>Rejection Reason:</strong> {selectedFile.reason}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-gray-900 rounded-lg p-4 border border-gray-200">
                        <pre className="text-gray-200 text-xs font-mono overflow-x-auto">
{`# ${selectedFile.path}
# Generated by AI Agent Builder Platform

from typing import Optional, Dict, Any
from pydantic import BaseModel
from datetime import datetime

class AgentIntent(BaseModel):
    """Intent understanding model for customer support agent"""
    
    intent_id: str
    query: str
    classification: str
    confidence: float
    timestamp: datetime
    
    def process(self) -> Dict[str, Any]:
        """Process the intent and return structured response"""
        # Implementation here
        pass
    
    def validate_policy(self) -> bool:
        """Validate against compliance policies"""
        # Policy validation logic
        pass

# Additional code...`}
                        </pre>
                      </div>
                    )}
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
                  className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
                >
                  Commit to SCM
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}