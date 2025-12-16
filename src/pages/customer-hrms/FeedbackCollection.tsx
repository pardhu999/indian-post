import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Star, TrendingUp, ThumbsUp, MessageSquare, RefreshCcw, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const feedbackData = [
  { rating: '5 Star', count: 2840 },
  { rating: '4 Star', count: 1120 },
  { rating: '3 Star', count: 420 },
  { rating: '2 Star', count: 112 },
  { rating: '1 Star', count: 40 },
];

const trendData = [
  { month: 'Jan', satisfaction: 88 },
  { month: 'Feb', satisfaction: 89 },
  { month: 'Mar', satisfaction: 90 },
  { month: 'Apr', satisfaction: 91 },
  { month: 'May', satisfaction: 92 },
  { month: 'Jun', satisfaction: 92 },
];

export function FeedbackCollection({ onNavigate }: { onNavigate?: (page: string) => void }) {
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
              <Star className="w-8 h-8" style={{ color: '#F5C518' }} />
              Feedback Collection
            </h1>
            <p className="text-gray-500">Customer feedback and satisfaction tracking</p>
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
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Total Feedback: 4,532 received')}>
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Total</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">4,532</div>
          <div className="text-sm text-gray-500">Total Feedback</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Avg Rating: 4.5/5')}>
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">4.5/5</div>
          <div className="text-sm text-gray-500">Avg Rating</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Satisfaction: 92%')}>
          <div className="flex items-center justify-between mb-2">
            <ThumbsUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">+2%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">92%</div>
          <div className="text-sm text-gray-500">Satisfaction</div>
        </Card>
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => toast.info('Response Rate: 87%')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Good</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">87%</div>
          <div className="text-sm text-gray-500">Response Rate</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Rating Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={feedbackData}>
              <XAxis dataKey="rating" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#F5C518" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6">Satisfaction Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" />
              <YAxis domain={[85, 95]} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="satisfaction" stroke="#F5C518" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

export default FeedbackCollection;
