import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, AlertCircle, CheckCircle2, Clock, TrendingDown, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const complaintData = [
  { type: 'Delivery', resolved: 124, pending: 8 },
  { type: 'Service', resolved: 89, pending: 5 },
  { type: 'Product', resolved: 67, pending: 3 },
  { type: 'Other', resolved: 45, pending: 2 },
];

const trendData = [
  { month: 'Jan', complaints: 156 },
  { month: 'Feb', complaints: 142 },
  { month: 'Mar', complaints: 138 },
  { month: 'Apr', complaints: 124 },
  { month: 'May', complaints: 118 },
  { month: 'Jun', complaints: 107 },
];

export function ComplaintManagement({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <AlertCircle className="w-8 h-8" style={{ color: '#C21807' }} />
              Complaint Management
            </h1>
            <p className="text-gray-500">Complaint tracking and resolution system</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Total Complaints: 325 resolved')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Resolved</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">325</div>
          <div className="text-sm text-gray-500">Resolved</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Pending: 18 complaints')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">18</div>
          <div className="text-sm text-gray-500">Pending</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Resolution Rate: 94.8%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">↓ 31%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">94.8%</div>
          <div className="text-sm text-gray-500">Resolution Rate</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Time: 2.4 days')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">Good</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">2.4d</div>
          <div className="text-sm text-gray-500">Avg Resolution</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Complaint Categories</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={complaintData}>
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="resolved" fill="#C21807" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Monthly Complaint Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="complaints" stroke="#C21807" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default ComplaintManagement;
