import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { GitCommit, ChevronRight } from 'lucide-react';

interface SCMScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  return false;
}

export function SCMScreen({ agentData, onComplete }: SCMScreenProps) {
  const scmResponse = agentData?.scmResponse;

  const handleContinue = () => {
    onComplete({ scmData: scmResponse });
  };

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Source Control Management</h2>
          <p className="text-gray-600 text-sm">
            Code committed to version control
          </p>
        </div>

        {!scmResponse ? (
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <GitCommit className="w-12 h-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-gray-600">No SCM data available</p>
                <p className="text-gray-400 text-sm mt-1">Complete Code Generation and click Commit to SCM first</p>
              </div>
            </div>
          </Card>
        ) : (
          <>
            {/* Header: agent_id, commit_id */}
            {(scmResponse.agent_id || scmResponse.commit_id) && (
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                {scmResponse.agent_id && (
                  <span>Agent ID: <span className="font-mono text-gray-700">{scmResponse.agent_id}</span></span>
                )}
                {scmResponse.commit_id && (
                  <span>Commit ID: <span className="font-mono text-gray-700">{scmResponse.commit_id}</span></span>
                )}
              </div>
            )}

            {/* Repository Details */}
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <h3 className="text-gray-900 font-semibold mb-4">Repository Details</h3>
              <div className="space-y-3">
                {scmResponse.commit_hash && (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-600 text-sm">Commit Hash</span>
                    <span className="text-[#3B82F6] font-mono text-sm">{scmResponse.commit_hash}</span>
                  </div>
                )}
                {scmResponse.branch && (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-600 text-sm">Branch</span>
                    <span className="text-gray-900 font-mono text-sm">{scmResponse.branch}</span>
                  </div>
                )}
                {scmResponse.repository_url && (
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-gray-600 text-sm mb-1">Repository URL</div>
                    <span className="text-gray-700 font-mono text-xs break-all">{scmResponse.repository_url}</span>
                  </div>
                )}
                {(scmResponse.commit_metadata?.repository_path ?? scmResponse.repository_path) && (
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-gray-600 text-sm mb-1">Repository Path</div>
                    <span className="text-gray-700 font-mono text-xs break-all">
                      {scmResponse.commit_metadata?.repository_path ?? scmResponse.repository_path}
                    </span>
                  </div>
                )}
              </div>
            </Card>

            {/* Files Committed */}
            {!isEmpty(scmResponse.files_committed) && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <h3 className="text-gray-900 font-semibold mb-4">Files Committed</h3>
                <div className="flex flex-wrap gap-2">
                  {scmResponse.files_committed.map((file: string, i: number) => (
                    <Badge key={i} className="bg-gray-100 text-gray-700 border-gray-300 font-mono text-xs">
                      {file}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Commit Metadata */}
            {scmResponse.commit_metadata && !isEmpty(scmResponse.commit_metadata) && (
              <Card className="bg-white border-gray-200 p-6 shadow-sm">
                <h3 className="text-gray-900 font-semibold mb-4">Commit Metadata</h3>
                <div className="space-y-3">
                  {scmResponse.commit_metadata.commit_hash && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-gray-600 text-sm">Commit Hash</span>
                      <span className="font-mono text-sm">{scmResponse.commit_metadata.commit_hash}</span>
                    </div>
                  )}
                  {scmResponse.commit_metadata.branch && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-gray-600 text-sm">Branch</span>
                      <span className="font-mono text-sm">{scmResponse.commit_metadata.branch}</span>
                    </div>
                  )}
                  {!isEmpty(scmResponse.commit_metadata.files) && (
                    <div>
                      <div className="text-gray-600 text-sm mb-2">Files</div>
                      <div className="flex flex-wrap gap-2">
                        {scmResponse.commit_metadata.files.map((file: string, i: number) => (
                          <Badge key={i} className="bg-gray-100 text-gray-700 border-gray-300 font-mono text-xs">
                            {file}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            <Button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
            >
              Proceed to Build & Deploy
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
