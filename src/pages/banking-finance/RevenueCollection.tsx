import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, PiggyBank, TrendingUp, DollarSign, BarChart3, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const revenueData = [
  { source: 'Postal', revenue: 45 },
  { source: 'Banking', revenue: 38 },
  { source: 'Insurance', revenue: 24 },
  { source: 'Other', revenue: 17 },
];

const monthlyTrend = [
  { month: 'Jan', revenue: 112 },
  { month: 'Feb', revenue: 118 },
  { month: 'Mar', revenue: 124 },
  { month: 'Apr', revenue: 130 },
  { month: 'May', revenue: 136 },
  { month: 'Jun', revenue: 142 },
];

export function RevenueCollection({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <PiggyBank className="w-8 h-8" style={{ color: '#F5C518' }} />
              Revenue Collection
            </h1>
            <p className="text-gray-500">Revenue tracking and collection management</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Monthly Revenue: ₹142Cr')}>
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">+15%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹142Cr</div>
          <div className="text-sm text-gray-500">This Month</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Daily Average: ₹4.7Cr')}>
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">Daily</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹4.7Cr</div>
          <div className="text-sm text-gray-500">Daily Avg</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Growth Rate: +15%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Growing</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">+15%</div>
          <div className="text-sm text-gray-500">Growth Rate</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Collection Efficiency: 94%')}>
          <div className="flex items-center justify-between mb-2">
            <PiggyBank className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Good</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">94%</div>
          <div className="text-sm text-gray-500">Efficiency</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Revenue by Source</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <XAxis dataKey="source" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="revenue" fill="#F5C518" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyTrend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="revenue" stroke="#2E7D32" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default RevenueCollection;
