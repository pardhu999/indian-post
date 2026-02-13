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
            {/* Branch only */}
            {(() => {
              const branch = scmResponse.branch ?? scmResponse.commit_metadata?.branch;
              return branch ? (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-3">Branch</h3>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-gray-600 text-sm">Branch</span>
                    <span className="text-gray-900 font-mono text-sm font-medium">{branch}</span>
                  </div>
                </Card>
              ) : null;
            })()}

            {/* Files Committed only (from files_committed or commit_metadata.files) */}
            {(() => {
              const files = scmResponse.files_committed ?? scmResponse.commit_metadata?.files;
              if (isEmpty(files)) return null;
              return (
                <Card className="bg-white border-gray-200 p-6 shadow-sm">
                  <h3 className="text-gray-900 font-semibold mb-3">Files Committed</h3>
                  <div className="flex flex-wrap gap-2">
                    {(files as string[]).map((file: string, i: number) => (
                      <Badge key={i} className="bg-gray-100 text-gray-700 border-gray-300 font-mono text-xs">
                        {file}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })()}

            <Button
              onClick={handleContinue}
              className="w-full bg-linear-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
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
