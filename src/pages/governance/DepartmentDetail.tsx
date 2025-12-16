import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  ArrowLeft,
  Download,
  Mail,
  Landmark,
  Truck,
  HeadphonesIcon,
  DollarSign,
  UserCheck,
  Database,
  Activity,
  TrendingUp,
  AlertTriangle,
  Users,
  Clock,
  CheckCircle2,
  Calendar,
  BarChart3,
  Package,
  Shield,
  FileText,
  ArrowUpRight,
  RefreshCcw
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

interface DepartmentDetailProps {
  onNavigate?: (page: string) => void;
  departmentId?: string;
}

const DEPARTMENT_ICONS: any = {
  'Mail Operations': Mail,
  'Mail Sorting': Mail,
  'Mail': Mail,
  'Banking Services': Landmark,
  'Banking': Landmark,
  'Logistics': Truck,
  'Fleet': Truck,
  'Logistics & Fleet': Truck,
  'Customer Service': HeadphonesIcon,
  'Customer Care': HeadphonesIcon,
  'Finance': DollarSign,
  'Finance Department': DollarSign,
  'HRMS': UserCheck,
  'HRMS & Admin': UserCheck,
  'IT Services': Database,
  'Operations': Activity,
  'Compliance': Shield
};

const DEPARTMENT_COLORS: any = {
  'Mail Operations': '#C21807',
  'Mail Sorting': '#C21807',
  'Mail': '#C21807',
  'Banking Services': '#0B1B34',
  'Banking': '#0B1B34',
  'Logistics': '#2E7D32',
  'Fleet': '#2E7D32',
  'Logistics & Fleet': '#2E7D32',
  'Customer Service': '#F5C518',
  'Customer Care': '#F5C518',
  'Finance': '#1976D2',
  'Finance Department': '#1976D2',
  'HRMS': '#7B1FA2',
  'HRMS & Admin': '#7B1FA2',
  'IT Services': '#00ACC1',
  'Operations': '#FF6F00',
  'Compliance': '#616161'
};

// Mock department data
const getDepartmentData = (deptId: string) => {
  const departmentDatabase: any = {
    'mail-operations': {
      name: 'Mail Operations',
      subtitle: 'National Parcel & Postal Services Division',
      currentValue: '2.4M',
      metric: 'parcels processed',
      trend: '+12%',
      efficiency: '96%',
      details: {
        totalVolume: '2.4M parcels',
        onTimeDelivery: '94%',
        avgProcessingTime: '24 hours',
        activeRoutes: 324,
        staffCount: 12450,
        revenue: '₹45Cr',
        trend: '+12%',
        topPerformer: 'Delhi Circle',
        alerts: 2,
        pendingTasks: 15
      },
      weeklyData: [
        { day: 'Mon', processed: 2.1, delivered: 2.0 },
        { day: 'Tue', processed: 2.3, delivered: 2.2 },
        { day: 'Wed', processed: 2.5, delivered: 2.4 },
        { day: 'Thu', processed: 2.4, delivered: 2.3 },
        { day: 'Fri', processed: 2.6, delivered: 2.5 },
        { day: 'Sat', processed: 2.2, delivered: 2.1 },
        { day: 'Sun', processed: 1.8, delivered: 1.7 }
      ],
      regionData: [
        { name: 'Delhi', value: 450, color: '#C21807' },
        { name: 'Mumbai', value: 380, color: '#0B1B34' },
        { name: 'Bangalore', value: 320, color: '#2E7D32' },
        { name: 'Chennai', value: 280, color: '#F5C518' },
        { name: 'Others', value: 970, color: '#7B1FA2' }
      ],
      recentActivities: [
        { time: '10 mins ago', action: 'Parcel batch #8945 processed', type: 'success' },
        { time: '25 mins ago', action: 'Route optimization completed', type: 'info' },
        { time: '1 hour ago', action: 'Delivery delay on Route 245', type: 'warning' },
        { time: '2 hours ago', action: 'New scanning station activated', type: 'success' }
      ]
    },
    'banking-services': {
      name: 'Banking Services',
      subtitle: 'India Post Payment Bank Division',
      currentValue: '₹8.2Cr',
      metric: 'transactions processed',
      trend: '+8%',
      efficiency: '95%',
      details: {
        totalTransactions: '₹8.2Cr',
        accountsOpened: 12400,
        loansDisbursed: '₹2.4Cr',
        insurancePolicies: 5240,
        staffCount: 8240,
        revenue: '₹124Cr',
        trend: '+8%',
        topPerformer: 'Mumbai Circle',
        alerts: 1,
        pendingTasks: 8
      },
      weeklyData: [
        { day: 'Mon', transactions: 7.5, accounts: 1800 },
        { day: 'Tue', transactions: 8.1, accounts: 1950 },
        { day: 'Wed', transactions: 8.5, accounts: 2100 },
        { day: 'Thu', transactions: 8.2, accounts: 1870 },
        { day: 'Fri', transactions: 9.0, accounts: 2300 },
        { day: 'Sat', transactions: 7.8, accounts: 1650 },
        { day: 'Sun', transactions: 6.2, accounts: 1200 }
      ],
      regionData: [
        { name: 'Accounts', value: 12400, color: '#0B1B34' },
        { name: 'Loans', value: 2400, color: '#C21807' },
        { name: 'Insurance', value: 5240, color: '#2E7D32' },
        { name: 'Savings', value: 18500, color: '#F5C518' }
      ],
      recentActivities: [
        { time: '5 mins ago', action: 'New account opened: ACC-9845', type: 'success' },
        { time: '18 mins ago', action: 'Loan disbursed: ₹5.4L', type: 'success' },
        { time: '45 mins ago', action: 'KYC verification completed: 145 accounts', type: 'info' },
        { time: '1 hour ago', action: 'Transaction limit alert triggered', type: 'warning' }
      ]
    },
    'logistics': {
      name: 'Logistics & Fleet',
      subtitle: 'Vehicle Management & Route Optimization',
      currentValue: '1,842',
      metric: 'active vehicles',
      trend: '+6%',
      efficiency: '98%',
      details: {
        activeVehicles: 1842,
        routeEfficiency: '98%',
        fuelSavings: '15%',
        maintenanceScheduled: 45,
        staffCount: 4200,
        revenue: '₹32Cr',
        trend: '+6%',
        topPerformer: 'Bangalore Circle',
        alerts: 3,
        pendingTasks: 12
      },
      weeklyData: [
        { day: 'Mon', vehicles: 1750, deliveries: 18200 },
        { day: 'Tue', vehicles: 1820, deliveries: 19100 },
        { day: 'Wed', vehicles: 1842, deliveries: 19500 },
        { day: 'Thu', vehicles: 1830, deliveries: 19200 },
        { day: 'Fri', vehicles: 1865, deliveries: 20100 },
        { day: 'Sat', vehicles: 1720, deliveries: 17800 },
        { day: 'Sun', vehicles: 1650, deliveries: 16500 }
      ],
      regionData: [
        { name: 'On Route', value: 1245, color: '#2E7D32' },
        { name: 'At Hub', value: 387, color: '#0B1B34' },
        { name: 'Maintenance', value: 45, color: '#F5C518' },
        { name: 'Idle', value: 165, color: '#7B1FA2' }
      ],
      recentActivities: [
        { time: '12 mins ago', action: 'Route #324 optimized, 12% fuel saved', type: 'success' },
        { time: '30 mins ago', action: 'Vehicle VH-4523 scheduled for maintenance', type: 'info' },
        { time: '50 mins ago', action: 'Fleet dispatch completed for Zone-A', type: 'success' },
        { time: '1.5 hours ago', action: 'Delay reported on Route #156', type: 'warning' }
      ]
    },
    'customer-service': {
      name: 'Customer Service',
      subtitle: 'Query Resolution & Support Center',
      currentValue: '18.4K',
      metric: 'queries resolved',
      trend: '+4%',
      efficiency: '92%',
      details: {
        queriesResolved: '18.4K',
        csatScore: '92%',
        avgResponseTime: '2.5 hours',
        complaintsResolved: 1248,
        staffCount: 3400,
        revenue: '₹12Cr',
        trend: '+4%',
        topPerformer: 'Chennai Circle',
        alerts: 5,
        pendingTasks: 24
      },
      weeklyData: [
        { day: 'Mon', queries: 16500, resolved: 15200 },
        { day: 'Tue', queries: 17800, resolved: 16400 },
        { day: 'Wed', queries: 18400, resolved: 17000 },
        { day: 'Thu', queries: 17200, resolved: 15900 },
        { day: 'Fri', queries: 19500, resolved: 18100 },
        { day: 'Sat', queries: 15800, resolved: 14500 },
        { day: 'Sun', queries: 14200, resolved: 13100 }
      ],
      regionData: [
        { name: 'Email', value: 5420, color: '#F5C518' },
        { name: 'Phone', value: 8240, color: '#C21807' },
        { name: 'Chat', value: 3180, color: '#2E7D32' },
        { name: 'Walk-in', value: 1560, color: '#0B1B34' }
      ],
      recentActivities: [
        { time: '3 mins ago', action: 'Query #18432 resolved successfully', type: 'success' },
        { time: '15 mins ago', action: 'Escalation: Complaint #4523', type: 'warning' },
        { time: '28 mins ago', action: 'CSAT survey response: 94% satisfaction', type: 'success' },
        { time: '1 hour ago', action: 'Agent training session completed', type: 'info' }
      ]
    },
    'finance': {
      name: 'Finance Department',
      subtitle: 'Revenue Management & Financial Operations',
      currentValue: '₹124Cr',
      metric: 'monthly revenue',
      trend: '+15%',
      efficiency: '97%',
      details: {
        monthlyRevenue: '₹124Cr',
        yearlyGrowth: '+15%',
        costReduction: '12%',
        auditsCompleted: 45,
        staffCount: 2100,
        revenue: '₹124Cr',
        trend: '+15%',
        topPerformer: 'Delhi Circle',
        alerts: 0,
        pendingTasks: 5
      },
      weeklyData: [
        { day: 'Mon', revenue: 16, expenses: 12 },
        { day: 'Tue', revenue: 18, expenses: 13 },
        { day: 'Wed', revenue: 20, expenses: 14 },
        { day: 'Thu', revenue: 19, expenses: 13.5 },
        { day: 'Fri', revenue: 22, expenses: 15 },
        { day: 'Sat', revenue: 17, expenses: 12 },
        { day: 'Sun', revenue: 12, expenses: 9 }
      ],
      regionData: [
        { name: 'Banking', value: 82, color: '#0B1B34' },
        { name: 'Mail Services', value: 45, color: '#C21807' },
        { name: 'Logistics', value: 32, color: '#2E7D32' },
        { name: 'Other', value: 24, color: '#F5C518' }
      ],
      recentActivities: [
        { time: '1 hour ago', action: 'Monthly audit report generated', type: 'success' },
        { time: '2 hours ago', action: 'Revenue target exceeded by 15%', type: 'success' },
        { time: '3 hours ago', action: 'Budget allocation approved', type: 'info' },
        { time: '4 hours ago', action: 'Cost optimization plan implemented', type: 'success' }
      ]
    },
    'hrms': {
      name: 'HRMS & Admin',
      subtitle: 'Human Resource Management System',
      currentValue: '45,280',
      metric: 'total employees',
      trend: '+3%',
      efficiency: '91%',
      details: {
        totalEmployees: 45280,
        newHires: 2145,
        reviewsCompleted: 3240,
        trainingHours: 12400,
        staffCount: 1200,
        revenue: '₹8Cr',
        trend: '+3%',
        topPerformer: 'Kolkata Circle',
        alerts: 2,
        pendingTasks: 18
      },
      weeklyData: [
        { day: 'Mon', attendance: 42500, leaves: 2780 },
        { day: 'Tue', attendance: 43200, leaves: 2080 },
        { day: 'Wed', attendance: 43800, leaves: 1480 },
        { day: 'Thu', attendance: 43500, leaves: 1780 },
        { day: 'Fri', attendance: 44100, leaves: 1180 },
        { day: 'Sat', attendance: 38200, leaves: 7080 },
        { day: 'Sun', attendance: 12500, leaves: 32780 }
      ],
      regionData: [
        { name: 'Field Staff', value: 28400, color: '#C21807' },
        { name: 'Office Staff', value: 12800, color: '#0B1B34' },
        { name: 'Management', value: 2400, color: '#2E7D32' },
        { name: 'Support', value: 1680, color: '#F5C518' }
      ],
      recentActivities: [
        { time: '20 mins ago', action: 'Onboarding completed: 45 new employees', type: 'success' },
        { time: '1 hour ago', action: 'Performance review cycle started', type: 'info' },
        { time: '2 hours ago', action: 'Training session: AI Tools (240 participants)', type: 'success' },
        { time: '3 hours ago', action: 'Leave approval pending: 18 requests', type: 'warning' }
      ]
    }
  };

  // Map common names to keys
  const normalizedId = deptId?.toLowerCase().replace(/\s+/g, '-').replace('&', '').replace(/\s+/g, '-') || 'mail-operations';
  return departmentDatabase[normalizedId] || departmentDatabase['mail-operations'];
};

export function DepartmentDetail({ onNavigate, departmentId = 'mail-operations' }: DepartmentDetailProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const departmentData = getDepartmentData(departmentId);
  const DeptIcon = DEPARTMENT_ICONS[departmentData.name] || Activity;
  const deptColor = DEPARTMENT_COLORS[departmentData.name] || '#C21807';

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing department data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Department data refreshed!');
    }, 1500);
  };

  const handleExport = () => {
    toast.success(`Exporting ${departmentData.name} detailed report...`);
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={handleBack}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${deptColor}20` }}
              >
                <DeptIcon className="w-8 h-8" style={{ color: deptColor }} />
              </div>
              <div>
                <h1 className="mb-1">{departmentData.name}</h1>
                <p className="text-gray-500">{departmentData.subtitle}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100 px-4 py-2">
              <Activity className="w-4 h-4 mr-2" />
              {departmentData.efficiency} Efficiency
            </Badge>
            <Button
              className="rounded-full"
              style={{ backgroundColor: deptColor }}
              onClick={handleExport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="p-6 border-l-4" style={{ borderLeftColor: deptColor }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-500">Current Value</div>
            <div className="flex items-center gap-1 text-green-600 text-sm">
              <ArrowUpRight className="w-4 h-4" />
              {departmentData.trend}
            </div>
          </div>
          <div className="text-3xl font-semibold mb-1">{departmentData.currentValue}</div>
          <div className="text-sm text-gray-600">{departmentData.metric}</div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-2">Performance</div>
          <div className="text-3xl font-semibold mb-1">{departmentData.efficiency}</div>
          <div className="text-sm text-gray-600">operational efficiency</div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-2">Staff Count</div>
          <div className="text-3xl font-semibold mb-1">{departmentData.details.staffCount?.toLocaleString()}</div>
          <div className="text-sm text-gray-600">active employees</div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-2">Revenue</div>
          <div className="text-3xl font-semibold mb-1">{departmentData.details.revenue}</div>
          <div className="text-sm text-gray-600">monthly contribution</div>
        </Card>
      </div>

      {/* Detailed Metrics Grid */}
      <div className="grid grid-cols-6 gap-4 mb-8">
        {Object.entries(departmentData.details).slice(0, 6).map(([key, value]: [string, any]) => (
          <Card key={key} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="text-xs text-gray-500 mb-2">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </div>
            <div className="font-semibold">{value}</div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Weekly Performance Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" style={{ color: deptColor }} />
              <h3>Weekly Performance</h3>
            </div>
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Last 7 Days</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData.weeklyData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey={Object.keys(departmentData.weeklyData[0])[1]} fill={deptColor} radius={[8, 8, 0, 0]} />
              <Bar dataKey={Object.keys(departmentData.weeklyData[0])[2]} fill="#E0E0E0" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Distribution Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5" style={{ color: deptColor }} />
              <h3>Distribution Overview</h3>
            </div>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">Real-time</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData.regionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${typeof value === 'number' ? value.toLocaleString() : value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.regionData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Activity Feed & Quick Stats */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="p-6 col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" style={{ color: deptColor }} />
              <h3>Recent Activities</h3>
            </div>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {departmentData.recentActivities.map((activity: any, index: number) => (
              <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'warning' ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{activity.action}</div>
                  <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
                </div>
                <CheckCircle2 className={`w-4 h-4 ${
                  activity.type === 'success' ? 'text-green-500' :
                  activity.type === 'warning' ? 'text-yellow-500' :
                  'text-blue-500'
                }`} />
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5" style={{ color: deptColor }} />
            <h3>Quick Stats</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-xl">
              <div className="text-xs text-green-700 mb-1">Top Performer</div>
              <div className="font-semibold text-green-900">{departmentData.details.topPerformer}</div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-xl">
              <div className="text-xs text-yellow-700 mb-1">Active Alerts</div>
              <div className="font-semibold text-yellow-900 flex items-center gap-2">
                {departmentData.details.alerts}
                {departmentData.details.alerts > 0 && <AlertTriangle className="w-4 h-4" />}
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <div className="text-xs text-blue-700 mb-1">Pending Tasks</div>
              <div className="font-semibold text-blue-900">{departmentData.details.pendingTasks}</div>
            </div>
            <Button 
              className="w-full mt-4" 
              style={{ backgroundColor: deptColor }}
              onClick={() => toast.success(`Opening ${departmentData.name} task manager...`)}
            >
              <FileText className="w-4 h-4 mr-2" />
              View All Tasks
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
