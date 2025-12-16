import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, CreditCard, TrendingUp, Clock, CheckCircle2, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const transactionData = [
  { type: 'Deposits', count: 8400, amount: 124 },
  { type: 'Withdrawals', count: 6200, amount: 89 },
  { type: 'Transfers', count: 12400, amount: 542 },
  { type: 'Payments', count: 9800, amount: 234 },
];

const hourlyTrend = [
  { hour: '9AM', transactions: 840 },
  { hour: '11AM', transactions: 1240 },
  { hour: '1PM', transactions: 1680 },
  { hour: '3PM', transactions: 1420 },
  { hour: '5PM', transactions: 980 },
];

export function TransactionProcessing({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <CreditCard className="w-8 h-8" style={{ color: '#1976D2' }} />
              Transaction Processing
            </h1>
            <p className="text-gray-500">Real-time transaction monitoring and processing</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Total Processed: ₹8.2Cr')}>
          <div className="flex items-center justify-between mb-2">
            <CreditCard className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-green-100 text-green-700">Today</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹8.2Cr</div>
          <div className="text-sm text-gray-500">Processed Today</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Transactions: 36,800')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">+15%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">36.8K</div>
          <div className="text-sm text-gray-500">Transactions</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Success Rate: 98.9%')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">98.9%</div>
          <div className="text-sm text-gray-500">Success Rate</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Processing: 1.2s')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-blue-100 text-blue-700">Fast</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">1.2s</div>
          <div className="text-sm text-gray-500">Avg Time</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Transaction Types</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={transactionData}>
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#1976D2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Hourly Transaction Volume</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={hourlyTrend}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="transactions" stroke="#1976D2" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default TransactionProcessing;
