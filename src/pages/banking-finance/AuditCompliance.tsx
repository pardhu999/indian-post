import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, FileBarChart, Shield, CheckCircle2, AlertTriangle, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const complianceData = [
  { category: 'Financial', score: 98 },
  { category: 'Operational', score: 96 },
  { category: 'Security', score: 99 },
  { category: 'Legal', score: 97 },
];

const auditTrend = [
  { month: 'Jan', score: 96 },
  { month: 'Feb', score: 97 },
  { month: 'Mar', score: 97 },
  { month: 'Apr', score: 98 },
  { month: 'May', score: 98 },
  { month: 'Jun', score: 98 },
];

export function AuditCompliance({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6FA] p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => onNavigate?.('dashboard')} className="mb-4 hover:bg-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="mb-2 flex items-center gap-3">
              <FileBarChart className="w-8 h-8" style={{ color: '#7B1FA2' }} />
              Audit & Compliance
            </h1>
            <p className="text-gray-500">Compliance monitoring and audit management</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => { setIsRefreshing(true); setTimeout(() => setIsRefreshing(false), 1500); toast.success('Refreshed!'); }} disabled={isRefreshing} className="rounded-full">
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="outline" onClick={() => toast.success('Exporting...')} className="rounded-full">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Compliance Score: 98%')}>
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">98%</div>
          <div className="text-sm text-gray-500">Compliance Score</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Audits Completed: 24')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Complete</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">24</div>
          <div className="text-sm text-gray-500">Audits Done</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Pending Actions: 3')}>
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Action</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">3</div>
          <div className="text-sm text-gray-500">Pending Actions</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Certifications: 100% valid')}>
          <div className="flex items-center justify-between mb-2">
            <FileBarChart className="w-8 h-8" style={{ color: '#7B1FA2' }} />
            <Badge className="bg-purple-100 text-purple-700">Valid</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">100%</div>
          <div className="text-sm text-gray-500">Certifications</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Compliance by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={complianceData}>
              <XAxis dataKey="category" />
              <YAxis domain={[90, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="score" fill="#7B1FA2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Audit Score Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={auditTrend}>
              <XAxis dataKey="month" />
              <YAxis domain={[90, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="score" stroke="#7B1FA2" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default AuditCompliance;
