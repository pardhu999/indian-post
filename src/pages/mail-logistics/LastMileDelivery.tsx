import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Package, MapPin, Clock, CheckCircle2, RefreshCcw, Download, Navigation, Users } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

interface LastMileDeliveryProps {
  onNavigate?: (page: string) => void;
}

const deliveryData = [
  { area: 'Urban', completed: 8400, pending: 420, failed: 45 },
  { area: 'Suburban', completed: 5200, pending: 280, failed: 32 },
  { area: 'Rural', completed: 4800, pending: 380, failed: 58 },
];

const hourlyDeliveries = [
  { hour: '8AM', deliveries: 1240 },
  { hour: '10AM', deliveries: 2180 },
  { hour: '12PM', deliveries: 3420 },
  { hour: '2PM', deliveries: 2850 },
  { hour: '4PM', deliveries: 3890 },
  { hour: '6PM', deliveries: 4852 },
];

const activeDeliveries = [
  { id: 'DEL-24-8841', agent: 'Ramesh Singh', area: 'Connaught Place', parcels: 24, completed: 18, eta: '45 mins' },
  { id: 'DEL-24-8842', agent: 'Priya Sharma', area: 'Bandra West', parcels: 32, completed: 28, eta: '30 mins' },
  { id: 'DEL-24-8843', agent: 'Arun Kumar', area: 'Koramangala', parcels: 18, completed: 12, eta: '1.2 hrs' },
  { id: 'DEL-24-8844', agent: 'Sneha Reddy', area: 'T Nagar', parcels: 28, completed: 24, eta: '25 mins' },
];

export function LastMileDelivery({ onNavigate }: LastMileDeliveryProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing delivery data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Data refreshed!');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={handleBack} className="mb-4 hover:bg-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="mb-2 flex items-center gap-3">
              <Package className="w-8 h-8" style={{ color: '#F5C518' }} />
              Last Mile Delivery
            </h1>
            <p className="text-gray-500">Real-time delivery tracking and performance</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isRefreshing} className="rounded-full">
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="outline" onClick={() => toast.success('Downloading report...')} className="rounded-full">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Total Deliveries: 18,432 completed today')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">+8%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">18.4K</div>
          <div className="text-sm text-gray-500">Completed Today</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Success Rate: 95.8%')}>
          <div className="flex items-center justify-between mb-2">
            <Package className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">95.8%</div>
          <div className="text-sm text-gray-500">Success Rate</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Pending: 1,080 deliveries in progress')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">1,080</div>
          <div className="text-sm text-gray-500">In Progress</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Active Agents: 284 delivering now')}>
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700 animate-pulse">● Live</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">284</div>
          <div className="text-sm text-gray-500">Active Agents</div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <MapPin className="w-5 h-5" style={{ color: '#F5C518' }} />
            Area-wise Delivery Performance
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={deliveryData}>
              <XAxis dataKey="area" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="completed" fill="#2E7D32" radius={[8, 8, 0, 0]} />
              <Bar dataKey="pending" fill="#F5C518" radius={[8, 8, 0, 0]} />
              <Bar dataKey="failed" fill="#C21807" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5" style={{ color: '#1976D2' }} />
            Hourly Delivery Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={hourlyDeliveries}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="deliveries" stroke="#F5C518" strokeWidth={3} dot={{ fill: '#F5C518', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Active Deliveries */}
      <Card className="p-6 bg-white border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="flex items-center gap-2">
            <Navigation className="w-5 h-5" style={{ color: '#2E7D32' }} />
            Active Delivery Agents (Live)
          </h3>
          <Badge className="bg-green-100 text-green-700 animate-pulse">● {activeDeliveries.length} Active</Badge>
        </div>

        <div className="space-y-3">
          {activeDeliveries.map((delivery) => (
            <div key={delivery.id} 
              className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100"
              onClick={() => toast.info(`Tracking agent: ${delivery.agent}`)}>
              <div className="flex items-center gap-4 flex-1">
                <Users className="w-5 h-5" style={{ color: '#2E7D32' }} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{delivery.agent}</span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                      {delivery.id}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {delivery.area}
                    </span>
                    <span>•</span>
                    <span>{delivery.completed}/{delivery.parcels} completed</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      ETA: {delivery.eta}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-sm font-medium" style={{ color: '#2E7D32' }}>
                {Math.round((delivery.completed / delivery.parcels) * 100)}%
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default LastMileDelivery;
