import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, ShieldCheck, Users, TrendingUp, DollarSign, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const policyData = [
  { type: 'Life', policies: 2400, premium: 45 },
  { type: 'Health', policies: 1800, premium: 32 },
  { type: 'General', policies: 1200, premium: 18 },
];

const claimStatus = [
  { name: 'Approved', value: 680, color: '#2E7D32' },
  { name: 'Pending', value: 120, color: '#F5C518' },
  { name: 'Rejected', value: 45, color: '#C21807' },
];

export function InsuranceServices({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <ShieldCheck className="w-8 h-8" style={{ color: '#C21807' }} />
              Insurance Services
            </h1>
            <p className="text-gray-500">Insurance policy and claims management</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Active Policies: 5,400')}>
          <div className="flex items-center justify-between mb-2">
            <ShieldCheck className="w-8 h-8" style={{ color: '#C21807' }} />
            <Badge className="bg-green-100 text-green-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">5,400</div>
          <div className="text-sm text-gray-500">Active Policies</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('New Policies: 240 this month')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">New</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">240</div>
          <div className="text-sm text-gray-500">New This Month</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Premium Collected: ₹95Lakhs')}>
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">+12%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹95L</div>
          <div className="text-sm text-gray-500">Premium</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Claim Settlement: 95%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">95%</div>
          <div className="text-sm text-gray-500">Settlement Rate</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Policy Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={policyData}>
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="policies" fill="#C21807" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Claim Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={claimStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                {claimStatus.map((entry, index) => (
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

export default InsuranceServices;
