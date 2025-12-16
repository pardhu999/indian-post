import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Navigation, TrendingDown, MapPin, Clock, RefreshCcw, Download, Zap } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

interface RouteOptimizationProps {
  onNavigate?: (page: string) => void;
}

const efficiencyData = [
  { route: 'Route A', optimized: 92, unoptimized: 78 },
  { route: 'Route B', optimized: 95, unoptimized: 82 },
  { route: 'Route C', optimized: 88, unoptimized: 74 },
  { route: 'Route D', optimized: 94, unoptimized: 80 },
];

const savingsData = [
  { month: 'Jan', fuel: 12, time: 18 },
  { month: 'Feb', fuel: 14, time: 20 },
  { month: 'Mar', fuel: 15, time: 22 },
  { month: 'Apr', fuel: 16, time: 24 },
  { month: 'May', fuel: 18, time: 26 },
  { month: 'Jun', fuel: 20, time: 28 },
];

export function RouteOptimization({ onNavigate }: RouteOptimizationProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing route data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Route data refreshed!');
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
              <Navigation className="w-8 h-8" style={{ color: '#1976D2' }} />
              Route Optimization
            </h1>
            <p className="text-gray-500">AI-powered route optimization and efficiency tracking</p>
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
          onClick={() => toast.info('Routes Optimized: 324 active routes')}>
          <div className="flex items-center justify-between mb-2">
            <Navigation className="w-8 h-8" style={{ color: '#1976D2' }} />
            <Badge className="bg-green-100 text-green-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">324</div>
          <div className="text-sm text-gray-500">Optimized Routes</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Fuel Savings: 15% reduction achieved')}>
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">↓ 15%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">15%</div>
          <div className="text-sm text-gray-500">Fuel Savings</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Time Saved: 28% average time reduction')}>
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-blue-100 text-blue-700">↓ 28%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">28%</div>
          <div className="text-sm text-gray-500">Time Saved</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Efficiency Score: 93/100')}>
          <div className="flex items-center justify-between mb-2">
            <Zap className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">93/100</div>
          <div className="text-sm text-gray-500">Efficiency Score</div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <Navigation className="w-5 h-5" style={{ color: '#1976D2' }} />
            Route Efficiency Comparison
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={efficiencyData}>
              <XAxis dataKey="route" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="optimized" fill="#2E7D32" name="Optimized" radius={[8, 8, 0, 0]} />
              <Bar dataKey="unoptimized" fill="#C21807" name="Unoptimized" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-green-600" />
            Monthly Savings Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={savingsData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="fuel" stroke="#2E7D32" strokeWidth={3} name="Fuel %" />
              <Line type="monotone" dataKey="time" stroke="#1976D2" strokeWidth={3} name="Time %" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Route Analysis */}
      <Card className="p-6 bg-white border-gray-200">
        <h3 className="mb-6 flex items-center gap-2">
          <MapPin className="w-5 h-5" style={{ color: '#C21807' }} />
          Top Performing Routes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { id: 'R-001', name: 'Delhi-NCR Express', efficiency: 96, fuel: 18, time: 32 },
            { id: 'R-002', name: 'Mumbai Metro', efficiency: 94, fuel: 16, time: 28 },
            { id: 'R-003', name: 'Bangalore Tech Hub', efficiency: 93, fuel: 15, time: 30 },
            { id: 'R-004', name: 'Chennai Coastal', efficiency: 92, fuel: 14, time: 26 },
          ].map((route) => (
            <div key={route.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => toast.info(`Route ${route.id}: ${route.name}`)}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{route.name}</span>
                <Badge className="bg-green-100 text-green-700">{route.efficiency}%</Badge>
              </div>
              <div className="text-xs text-gray-500 space-y-1">
                <div>Fuel Saved: {route.fuel}%</div>
                <div>Time Saved: {route.time}%</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default RouteOptimization;
