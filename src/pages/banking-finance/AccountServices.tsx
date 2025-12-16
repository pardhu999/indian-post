import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Landmark, Users, TrendingUp, DollarSign, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

interface AccountServicesProps {
  onNavigate?: (page: string) => void;
}

const accountData = [
  { type: 'Savings', accounts: 8400, amount: 124 },
  { type: 'Current', accounts: 3200, amount: 89 },
  { type: 'Fixed Deposit', accounts: 5600, amount: 342 },
  { type: 'Recurring', accounts: 2800, amount: 45 },
];

const monthlyGrowth = [
  { month: 'Jan', accounts: 1200 },
  { month: 'Feb', accounts: 1350 },
  { month: 'Mar', accounts: 1420 },
  { month: 'Apr', accounts: 1580 },
  { month: 'May', accounts: 1720 },
  { month: 'Jun', accounts: 1840 },
];

export function AccountServices({ onNavigate }: AccountServicesProps) {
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
              <Landmark className="w-8 h-8" style={{ color: '#0B1B34' }} />
              Account Services
            </h1>
            <p className="text-gray-500">Banking account management and services</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => {
              setIsRefreshing(true);
              setTimeout(() => setIsRefreshing(false), 1500);
              toast.success('Data refreshed!');
            }} disabled={isRefreshing} className="rounded-full">
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="outline" onClick={() => toast.success('Downloading report...')} className="rounded-full">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Total Accounts: 20,000')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#0B1B34' }} />
            <Badge className="bg-green-100 text-green-700">+12%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">20.0K</div>
          <div className="text-sm text-gray-500">Total Accounts</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('New Accounts: 1,840 this month')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">New</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">1,840</div>
          <div className="text-sm text-gray-500">New This Month</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Total Balance: ₹600 Crores')}>
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-blue-100 text-blue-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹600Cr</div>
          <div className="text-sm text-gray-500">Total Balance</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Active Services: 18,400')}>
          <div className="flex items-center justify-between mb-2">
            <Landmark className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-green-100 text-green-700 animate-pulse">● Live</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">18.4K</div>
          <div className="text-sm text-gray-500">Active Services</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Account Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={accountData}>
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="accounts" fill="#0B1B34" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Monthly Account Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyGrowth}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="accounts" stroke="#0B1B34" strokeWidth={3} dot={{ fill: '#0B1B34', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default AccountServices;
