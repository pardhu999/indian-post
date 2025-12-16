import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, UserCircle, Users, TrendingUp, Clock, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const onboardingData = [
  { dept: 'Operations', count: 84 },
  { dept: 'Customer Service', count: 62 },
  { dept: 'Tech', count: 45 },
  { dept: 'Admin', count: 38 },
];

const monthlyHires = [
  { month: 'Jan', hires: 142 },
  { month: 'Feb', hires: 158 },
  { month: 'Mar', hires: 176 },
  { month: 'Apr', hires: 184 },
  { month: 'May', hires: 198 },
  { month: 'Jun', hires: 212 },
];

export function EmployeeOnboarding({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <UserCircle className="w-8 h-8" style={{ color: '#2E7D32' }} />
              Employee Onboarding
            </h1>
            <p className="text-gray-500">New hire onboarding and integration tracking</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('New Hires: 2,145 this quarter')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">+18%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">2,145</div>
          <div className="text-sm text-gray-500">New Hires (Q2)</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Active Onboarding: 212 employees')}>
          <div className="flex items-center justify-between mb-2">
            <UserCircle className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">212</div>
          <div className="text-sm text-gray-500">In Progress</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Completion Rate: 96%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">96%</div>
          <div className="text-sm text-gray-500">Completion Rate</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Duration: 5.2 days')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Fast</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">5.2d</div>
          <div className="text-sm text-gray-500">Avg Duration</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Department-wise Onboarding</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={onboardingData}>
              <XAxis dataKey="dept" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#2E7D32" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Monthly Hiring Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyHires}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="hires" stroke="#2E7D32" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default EmployeeOnboarding;
