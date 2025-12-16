import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  ArrowLeft, Truck, MapPin, Fuel, AlertCircle, 
  TrendingUp, RefreshCcw, Download, Navigation,
  CheckCircle2, Clock, Wrench, DollarSign
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { toast } from 'sonner';

interface FleetManagementProps {
  onNavigate?: (page: string) => void;
}

const fleetData = [
  { vehicle: 'Vans', active: 524, maintenance: 18, idle: 42 },
  { vehicle: 'Trucks', active: 342, maintenance: 12, idle: 28 },
  { vehicle: 'Bikes', active: 856, maintenance: 24, idle: 65 },
  { vehicle: '3-Wheeler', active: 120, maintenance: 8, idle: 15 },
];

const fuelData = [
  { month: 'Jan', consumption: 45000, cost: 4200 },
  { month: 'Feb', consumption: 42000, cost: 3980 },
  { month: 'Mar', consumption: 48000, cost: 4560 },
  { month: 'Apr', consumption: 44000, cost: 4180 },
  { month: 'May', consumption: 41000, cost: 3920 },
  { month: 'Jun', consumption: 43000, cost: 4100 },
];

const activeVehicles = [
  { id: 'DL-05-AB-1234', type: 'Van', driver: 'Rajesh Kumar', route: 'Delhi-Gurgaon', status: 'On Route', eta: '45 mins', fuel: 68 },
  { id: 'MH-02-CD-5678', type: 'Truck', driver: 'Amit Sharma', route: 'Mumbai-Pune', status: 'On Route', eta: '2 hrs', fuel: 82 },
  { id: 'KA-01-EF-9012', type: 'Bike', driver: 'Suresh Reddy', route: 'Bangalore City', status: 'Delivering', eta: '15 mins', fuel: 45 },
  { id: 'TN-09-GH-3456', type: 'Van', driver: 'Venkat Raman', route: 'Chennai-Madurai', status: 'On Route', eta: '3 hrs', fuel: 92 },
  { id: 'WB-06-IJ-7890', type: '3-Wheeler', driver: 'Biplab Sen', route: 'Kolkata City', status: 'Loading', eta: 'N/A', fuel: 55 },
];

export function FleetManagement({ onNavigate }: FleetManagementProps) {
  const [filterType, setFilterType] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing fleet data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Fleet data refreshed!');
    }, 1500);
  };

  const handleVehicleClick = (vehicleId: string) => {
    toast.info(`Opening vehicle tracking: ${vehicleId}`);
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={handleBack} className="mb-4 hover:bg-white">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="mb-2 flex items-center gap-3">
              <Truck className="w-8 h-8" style={{ color: '#2E7D32' }} />
              Fleet Management
            </h1>
            <p className="text-gray-500">Real-time vehicle tracking and fleet operations</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleRefresh} disabled={isRefreshing} className="rounded-full">
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button variant="outline" onClick={() => toast.success('Downloading fleet report...')} className="rounded-full">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Total Active Vehicles: 1,842')}>
          <div className="flex items-center justify-between mb-2">
            <Truck className="w-8 h-8" style={{ color: '#2E7D32' }} />
            <Badge className="bg-green-100 text-green-700">Active</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">1,842</div>
          <div className="text-sm text-gray-500">Active Vehicles</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('On-Time Performance: 98.2%')}>
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
            <Badge className="bg-green-100 text-green-700">Excellent</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">98.2%</div>
          <div className="text-sm text-gray-500">On-Time Rate</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Maintenance Queue: 62 vehicles')}>
          <div className="flex items-center justify-between mb-2">
            <Wrench className="w-8 h-8" style={{ color: '#F5C518' }} />
            <Badge className="bg-yellow-100 text-yellow-700">Scheduled</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">62</div>
          <div className="text-sm text-gray-500">In Maintenance</div>
        </Card>

        <Card className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => toast.info('Fuel Efficiency: 15% savings vs last month')}>
          <div className="flex items-center justify-between mb-2">
            <Fuel className="w-8 h-8" style={{ color: '#C21807' }} />
            <Badge className="bg-blue-100 text-blue-700">↓ 15%</Badge>
          </div>
          <div className="text-3xl font-bold mb-1">₹41L</div>
          <div className="text-sm text-gray-500">Monthly Fuel Cost</div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Fleet Distribution */}
        <Card className="lg:col-span-2 p-6 bg-white border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="flex items-center gap-2">
              <Truck className="w-5 h-5" style={{ color: '#2E7D32' }} />
              Fleet Distribution by Type
            </h3>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="vans">Vans</SelectItem>
                <SelectItem value="trucks">Trucks</SelectItem>
                <SelectItem value="bikes">Bikes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={fleetData}>
              <XAxis dataKey="vehicle" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="active" fill="#2E7D32" name="Active" radius={[8, 8, 0, 0]} />
              <Bar dataKey="maintenance" fill="#F5C518" name="Maintenance" radius={[8, 8, 0, 0]} />
              <Bar dataKey="idle" fill="#C21807" name="Idle" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Total Active: 1,842 vehicles on road')}>
              <div className="text-lg font-bold text-green-600">1,842</div>
              <div className="text-xs text-gray-500">Active</div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Maintenance: 62 vehicles in service')}>
              <div className="text-lg font-bold" style={{ color: '#F5C518' }}>62</div>
              <div className="text-xs text-gray-500">Maintenance</div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('Idle: 150 vehicles available')}>
              <div className="text-lg font-bold" style={{ color: '#C21807' }}>150</div>
              <div className="text-xs text-gray-500">Idle</div>
            </div>
          </div>
        </Card>

        {/* Fuel Consumption */}
        <Card className="p-6 bg-white border-gray-200">
          <h3 className="mb-6 flex items-center gap-2">
            <Fuel className="w-5 h-5" style={{ color: '#C21807' }} />
            Fuel Cost Trend
          </h3>

          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={fuelData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="cost" stroke="#C21807" strokeWidth={3} dot={{ fill: '#C21807', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              onClick={() => toast.info('Average Cost: ₹4,157/month')}>
              <span className="text-sm text-gray-600">Avg Cost</span>
              <span className="font-medium">₹41.6L</span>
            </div>
            <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              onClick={() => toast.info('Savings: 15% reduction this month')}>
              <span className="text-sm text-gray-600">Savings</span>
              <span className="font-medium text-green-600">↓ 15%</span>
            </div>
            <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              onClick={() => toast.info('Efficiency Score: 87/100')}>
              <span className="text-sm text-gray-600">Efficiency</span>
              <span className="font-medium">87/100</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Vehicles */}
      <Card className="p-6 bg-white border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="flex items-center gap-2">
            <Navigation className="w-5 h-5" style={{ color: '#2E7D32' }} />
            Active Vehicles (Live Tracking)
          </h3>
          <Badge className="bg-green-100 text-green-700 animate-pulse">● Live</Badge>
        </div>

        <div className="space-y-3">
          {activeVehicles.map((vehicle) => (
            <div key={vehicle.id} 
              className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100"
              onClick={() => handleVehicleClick(vehicle.id)}>
              <div className="flex items-center gap-4 flex-1">
                <Truck className="w-5 h-5" style={{ color: '#2E7D32' }} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{vehicle.id}</span>
                    <Badge variant="outline" className={
                      vehicle.status === 'On Route' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                      vehicle.status === 'Delivering' ? 'bg-green-50 text-green-700 border-green-300' :
                      'bg-yellow-50 text-yellow-700 border-yellow-300'
                    }>
                      {vehicle.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{vehicle.type}</span>
                    <span>•</span>
                    <span>{vehicle.driver}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {vehicle.route}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">ETA</div>
                  <div className="font-medium">{vehicle.eta}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Fuel</div>
                  <div className={`font-medium ${vehicle.fuel < 50 ? 'text-red-600' : 'text-green-600'}`}>
                    {vehicle.fuel}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default FleetManagement;
