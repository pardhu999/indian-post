import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, IndianRupee, TrendingUp, Users, CheckCircle2, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const loanData = [
  { type: 'Personal', amount: 45, count: 420 },
  { type: 'Home', amount: 120, count: 180 },
  { type: 'Business', amount: 78, count: 240 },
  { type: 'Education', amount: 32, count: 360 },
];

const statusData = [
  { name: 'Approved', value: 680, color: '#2E7D32' },
  { name: 'Pending', value: 240, color: '#F5C518' },
  { name: 'Rejected', value: 80, color: '#C21807' },
];

export function LoanDisbursement({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <IndianRupee className="w-8 h-8" style={{ color: '#2E7D32' }} />
              Loan Disbursement
            </h1>
            <p className="text-gray-500">Loan processing and disbursement management</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Disbursed: ₹275Cr this month')}>
          <div className="flex items-center justify-between mb-2">
            <IndianRupee className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">+18%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹275Cr</div>
          <div className="text-sm text-gray-500">Total Disbursed</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Applications: 1,200 this month')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">1,200</div>
          <div className="text-sm text-gray-500">Applications</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Approval Rate: 68%')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Good</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">68%</div>
          <div className="text-sm text-gray-500">Approval Rate</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Time: 3.2 days')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Fast</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">3.2d</div>
          <div className="text-sm text-gray-500">Avg Processing</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Loan Types Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={loanData}>
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="amount" fill="#2E7D32" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Application Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default LoanDisbursement;
