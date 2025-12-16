import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Award, TrendingUp, Users, CheckCircle2, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const reviewData = [
  { dept: 'Operations', score: 4.2 },
  { dept: 'Customer Service', score: 4.5 },
  { dept: 'Tech', score: 4.3 },
  { dept: 'Admin', score: 4.1 },
];

const completionTrend = [
  { month: 'Jan', completed: 420 },
  { month: 'Feb', completed: 480 },
  { month: 'Mar', completed: 540 },
  { month: 'Apr', completed: 620 },
  { month: 'May', completed: 680 },
  { month: 'Jun', completed: 720 },
];

export function PerformanceReviews({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <Award className="w-8 h-8" style={{ color: '#7B1FA2' }} />
              Performance Reviews
            </h1>
            <p className="text-gray-500">Employee performance evaluation and tracking</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Completed: 3,240 reviews')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Complete</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">3,240</div>
          <div className="text-sm text-gray-500">Completed</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Pending: 420 reviews')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">Pending</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">420</div>
          <div className="text-sm text-gray-500">Pending</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Score: 4.3/5')}>
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8" style={{ color: '#7B1FA2' }} />
            <Badge className="bg-purple-100 text-purple-700">Good</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">4.3/5</div>
          <div className="text-sm text-gray-500">Avg Score</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Completion Rate: 88%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">+5%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">88%</div>
          <div className="text-sm text-gray-500">Completion Rate</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Department Performance Scores</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={reviewData}>
              <XAxis dataKey="dept" />
              <YAxis domain={[0, 5]} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="score" fill="#7B1FA2" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Review Completion Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={completionTrend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="completed" stroke="#7B1FA2" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default PerformanceReviews;
