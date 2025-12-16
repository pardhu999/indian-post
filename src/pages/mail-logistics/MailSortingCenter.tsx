import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  ArrowLeft, Package, CheckCircle2, Clock, AlertTriangle, 
  TrendingUp, Search, Filter, Download, RefreshCcw,
  Inbox, Send, MapPin, BarChart3, Users, Zap
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { toast } from 'sonner';

interface MailSortingCenterProps {
  onNavigate?: (page: string) => void;
}

const sortingData = [
  { zone: 'North', sorted: 542000, pending: 18000, rate: 96.8 },
  { zone: 'South', sorted: 628000, pending: 12000, rate: 98.1 },
  { zone: 'East', sorted: 445000, pending: 25000, rate: 94.7 },
  { zone: 'West', sorted: 585000, pending: 15000, rate: 97.5 },
];

const hourlyData = [
  { hour: '6AM', volume: 85000 },
  { hour: '9AM', volume: 142000 },
  { hour: '12PM', volume: 198000 },
  { hour: '3PM', volume: 156000 },
  { hour: '6PM', volume: 124000 },
  { hour: '9PM', volume: 89000 },
];

const categoryData = [
  { name: 'Letters', value: 845000, color: '#C21807' },
  { name: 'Parcels', value: 542000, color: '#0B1B34' },
  { name: 'Speed Post', value: 324000, color: '#F5C518' },
  { name: 'Express', value: 189000, color: '#2E7D32' },
];

const recentBatches = [
  { id: 'BT-2024-1145', zone: 'North Delhi', items: 12450, status: 'Completed', time: '2 mins ago' },
  { id: 'BT-2024-1144', zone: 'Mumbai Central', items: 18240, status: 'In Progress', time: '8 mins ago' },
  { id: 'BT-2024-1143', zone: 'Bangalore HSR', items: 9840, status: 'Completed', time: '15 mins ago' },
  { id: 'BT-2024-1142', zone: 'Kolkata Park Street', items: 15620, status: 'Completed', time: '22 mins ago' },
  { id: 'BT-2024-1141', zone: 'Chennai T Nagar', items: 11350, status: 'Quality Check', time: '28 mins ago' },
];

export function MailSortingCenter({ onNavigate }: MailSortingCenterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterZone, setFilterZone] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing sorting data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Data refreshed successfully!');
    }, 1500);
  };

  const handleExport = () => {
    toast.success('Exporting sorting center report...');
    setTimeout(() => {
      toast.success('Report downloaded: mail_sorting_report.pdf');
    }, 1000);
  };

  const handleBatchClick = (batchId: string) => {
    toast.info(`Opening batch details: ${batchId}`);
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-4 hover:bg-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="mb-2 flex items-center gap-3">
              <Inbox className="w-8 h-8" style={{ color: '#C21807' }} />
              Mail Sorting Center
            </h1>
            <p className="text-gray-500">Real-time sorting operations and batch tracking</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="rounded-full"
            >
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button
              variant="outline"
              onClick={handleExport}
              className="rounded-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Total Sorted Today: 2,400,000 items')}>
          <div className="flex items-center justify-between mb-2">
            <Package className="w-8 h-8" style={{ color: '#C21807' }} />
            <Badge className="bg-green-100 text-green-700">+12%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">2.4M</div>
          <div className="text-sm text-gray-500">Items Sorted Today</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Sorting Rate: 96.8% efficiency')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">96.8%</div>
          <div className="text-sm text-gray-500">Sorting Accuracy</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Pending Items: 70,000 in queue')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Normal</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">70K</div>
          <div className="text-sm text-gray-500">Pending Items</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Processing Speed: 12,450 items/hour average')}>
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-blue-100 text-blue-700">Live</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">12.4K/hr</div>
          <div className="text-sm text-gray-500">Processing Speed</div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Zone Performance */}
        <Card className="lg:col-span-2 p-6 bg-white border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" style={{ color: '#C21807' }} />
              Zone-wise Sorting Performance
            </h3>
            <Select value={filterZone} onValueChange={setFilterZone}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="north">North</SelectItem>
                <SelectItem value="south">South</SelectItem>
                <SelectItem value="east">East</SelectItem>
                <SelectItem value="west">West</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sortingData}>
              <XAxis dataKey="zone" />
              <YAxis />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="sorted" fill="#C21807" name="Sorted" radius={[8, 8, 0, 0]} />
              <Bar dataKey="pending" fill="#F5C518" name="Pending" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
            {sortingData.map((zone) => (
              <div key={zone.zone} className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                onClick={() => toast.info(`${zone.zone} Zone: ${zone.rate}% accuracy`)}>
                <div className="text-lg font-bold" style={{ color: '#C21807' }}>{zone.rate}%</div>
                <div className="text-xs text-gray-500">{zone.zone}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Mail Category Distribution */}
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <Package className="w-5 h-5" style={{ color: '#C21807' }} />
            Category Distribution
          </h3>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-4">
            {categoryData.map((cat) => (
              <div key={cat.name} 
                className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => toast.info(`${cat.name}: ${cat.value.toLocaleString()} items`)}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-sm">{cat.name}</span>
                </div>
                <span className="text-sm font-medium">{(cat.value / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Hourly Volume & Recent Batches */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Volume Trend */}
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" style={{ color: '#C21807' }} />
            Hourly Volume Trend (Today)
          </h3>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={hourlyData}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="volume" 
                stroke="#C21807" 
                strokeWidth={3}
                dot={{ fill: '#C21807', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Peak Hour: 12PM with 198K items')}>
              <div className="text-lg font-bold text-green-600">198K</div>
              <div className="text-xs text-gray-500">Peak (12PM)</div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Average: 132K items per hour')}>
              <div className="text-lg font-bold" style={{ color: '#0B1B34' }}>132K</div>
              <div className="text-xs text-gray-500">Average/Hr</div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Low Hour: 6AM with 85K items')}>
              <div className="text-lg font-bold" style={{ color: '#F5C518' }}>85K</div>
              <div className="text-xs text-gray-500">Low (6AM)</div>
            </div>
          </div>
        </Card>

        {/* Recent Batches */}
        <Card className="p-6 bg-white border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="flex items-center gap-2">
              <Send className="w-5 h-5" style={{ color: '#C21807' }} />
              Recent Batches
            </h3>
            <Button variant="ghost" size="sm" onClick={() => toast.info('Showing last 5 batches')}>
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {recentBatches.map((batch) => (
              <div key={batch.id} 
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100"
                onClick={() => handleBatchClick(batch.id)}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{batch.id}</span>
                    <Badge variant="outline" className={
                      batch.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-300' :
                      batch.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                      'bg-yellow-50 text-yellow-700 border-yellow-300'
                    }>
                      {batch.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {batch.zone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      {batch.items.toLocaleString()} items
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {batch.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default MailSortingCenter;
