import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Shield, AlertTriangle, CheckCircle2, XCircle, ChevronRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface PolicyValidationScreenProps {
  agentData: any;
  onComplete: (data: any) => void;
}

interface PolicyViolation {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  message: string;
  recommendation: string;
  status: 'pending' | 'resolved';
}

export function PolicyValidationScreen({ agentData, onComplete }: PolicyValidationScreenProps) {
  const [violations, setViolations] = useState<PolicyViolation[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [complianceScore, setComplianceScore] = useState(0);

  useEffect(() => {
    validatePolicy();
  }, []);

  const validatePolicy = async () => {
    setIsValidating(true);
    toast.info('Running policy validation...');

    setTimeout(() => {
      const mockViolations: PolicyViolation[] = [
        {
          id: 'pol_001',
          severity: 'medium',
          category: 'Data Privacy',
          message: 'PII data logging detected in tracking service',
          recommendation: 'Implement data masking for customer phone numbers',
          status: 'pending'
        },
        {
          id: 'pol_002',
          severity: 'high',
          category: 'Security',
          message: 'Missing rate limiting on public API endpoints',
          recommendation: 'Add rate limiting: 100 req/min per IP',
          status: 'pending'
        },
        {
          id: 'pol_003',
          severity: 'low',
          category: 'Performance',
          message: 'Query timeout not configured',
          recommendation: 'Set timeout to 30 seconds for database queries',
          status: 'pending'
        }
      ];

      setViolations(mockViolations);
      setComplianceScore(78);
      setIsValidating(false);
      toast.success('Policy validation complete');
    }, 2000);
  };

  const handleResolve = (violationId: string) => {
    setViolations(prev => prev.map(v => 
      v.id === violationId ? { ...v, status: 'resolved' } : v
    ));
    toast.success('Violation marked as resolved');
  };

  const handleContinue = () => {
    const unresolvedCritical = violations.filter(v => v.severity === 'critical' && v.status === 'pending');
    
    if (unresolvedCritical.length > 0) {
      toast.error('Cannot proceed with unresolved critical violations');
      return;
    }

    onComplete({ 
      policyResults: {
        complianceScore,
        violations,
        timestamp: new Date().toISOString()
      }
    });
  };

  const severityConfig = {
    critical: { color: 'bg-red-500/20 text-red-600 border-red-500/30', icon: XCircle },
    high: { color: 'bg-orange-500/20 text-orange-600 border-orange-500/30', icon: AlertTriangle },
    medium: { color: 'bg-amber-500/20 text-amber-600 border-amber-500/30', icon: AlertTriangle },
    low: { color: 'bg-blue-500/20 text-blue-600 border-blue-500/30', icon: CheckCircle2 }
  };

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Policy Validation</h2>
          <p className="text-gray-600 text-sm">
            Automated compliance and security guardrail checks
          </p>
        </div>

        {isValidating ? (
          <Card className="bg-white border-gray-200 p-12 shadow-sm">
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 text-[#3B82F6] animate-spin mx-auto" />
              <div>
                <p className="text-gray-900 font-medium">Validating Policies...</p>
                <p className="text-gray-500 text-sm mt-1">Checking compliance and security requirements</p>
              </div>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-[#3B82F6]" />
                  <div>
                    <h3 className="text-gray-900 font-semibold">Compliance Score</h3>
                    <p className="text-gray-500 text-sm">Overall policy adherence rating</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-[#3B82F6]">{complianceScore}%</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {complianceScore >= 80 ? 'Good Standing' : complianceScore >= 60 ? 'Needs Improvement' : 'Critical'}
                  </div>
                </div>
              </div>

              <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] transition-all duration-500"
                  style={{ width: `${complianceScore}%` }}
                />
              </div>
            </Card>

            <Card className="bg-white border-gray-200 p-6 shadow-sm">
              <h3 className="text-gray-900 font-semibold mb-4">Policy Violations</h3>
              <div className="space-y-3">
                {violations.map((violation) => {
                  const config = severityConfig[violation.severity];
                  const Icon = config.icon;
                  const isResolved = violation.status === 'resolved';

                  return (
                    <div
                      key={violation.id}
                      className={`p-4 rounded-lg border transition-all ${
                        isResolved 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <Icon className={`w-5 h-5 mt-0.5 ${
                            isResolved ? 'text-green-500' : violation.severity === 'critical' ? 'text-red-600' : violation.severity === 'high' ? 'text-orange-600' : violation.severity === 'medium' ? 'text-amber-600' : 'text-blue-600'
                          }`} />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-gray-900 font-medium">{violation.message}</span>
                              {isResolved && (
                                <Badge className="bg-green-500/20 text-green-600 border-green-500/30 text-xs">
                                  Resolved
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-gray-500 font-mono mb-2">{violation.id}</div>
                            <div className="text-sm text-gray-600 mb-2">
                              <span className="font-semibold">Recommendation:</span> {violation.recommendation}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={config.color}>
                                {violation.severity}
                              </Badge>
                              <Badge className="bg-gray-100 text-gray-700 border-gray-300">
                                {violation.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white border-0 h-12 font-medium"
            >
              Continue to Code Generation
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}