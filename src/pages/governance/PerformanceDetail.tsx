import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  ArrowLeft,
  Download,
  Activity,
  DollarSign,
  Zap,
  TrendingDown,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCcw,
  Target,
  TrendingUp,
  BarChart3,
  Eye
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { toast } from 'sonner';

interface PerformanceDetailProps {
  onNavigate?: (page: string) => void;
  metricId?: string;
}

const getMetricData = (metricId: string) => {
  const metricsDatabase: any = {
    'overall-performance': {
      title: 'Overall Performance',
      icon: Activity,
      color: '#C21807',
      currentValue: '94%',
      target: '95%',
      trend: '+2.5%',
      description: 'Average performance across all 8 departments',
      breakdown: [
        { name: 'Mail Operations', value: 96, target: 95, status: 'excellent' },
        { name: 'Banking Services', value: 95, target: 94, status: 'excellent' },
        { name: 'Customer Service', value: 92, target: 90, status: 'good' },
        { name: 'Logistics', value: 94, target: 93, status: 'excellent' },
        { name: 'Finance', value: 97, target: 95, status: 'excellent' },
        { name: 'HRMS', value: 91, target: 90, status: 'good' },
        { name: 'IT Services', value: 93, target: 92, status: 'good' },
        { name: 'Operations', value: 94, target: 93, status: 'excellent' }
      ],
      weeklyTrend: [
        { week: 'Week 1', performance: 91, target: 95 },
        { week: 'Week 2', performance: 92, target: 95 },
        { week: 'Week 3', performance: 93, target: 95 },
        { week: 'Week 4', performance: 94, target: 95 }
      ],
      insights: [
        { text: 'All departments meeting targets', type: 'success' },
        { text: 'Mail Operations leading with 96%', type: 'success' },
        { text: 'Customer Service needs attention', type: 'warning' },
        { text: '2.5% improvement vs last month', type: 'success' }
      ]
    },
    'revenue-tracking': {
      title: 'Revenue Tracking',
      icon: DollarSign,
      color: '#1976D2',
      currentValue: '₹124Cr',
      target: '₹120Cr',
      trend: '+15%',
      description: 'Monthly revenue across all revenue-generating departments',
      breakdown: [
        { name: 'Banking Services', value: 82, target: 80, label: '₹82Cr', status: 'excellent' },
        { name: 'Mail Operations', value: 45, target: 42, label: '₹45Cr', status: 'excellent' },
        { name: 'Logistics', value: 32, target: 30, label: '₹32Cr', status: 'excellent' },
        { name: 'Insurance', value: 24, target: 22, label: '₹24Cr', status: 'excellent' },
        { name: 'Other Services', value: 18, target: 16, label: '₹18Cr', status: 'good' }
      ],
      weeklyTrend: [
        { week: 'Week 1', revenue: 28, target: 30 },
        { week: 'Week 2', revenue: 30, target: 30 },
        { week: 'Week 3', revenue: 32, target: 30 },
        { week: 'Week 4', revenue: 34, target: 30 }
      ],
      insights: [
        { text: 'Banking leading revenue at 66%', type: 'success' },
        { text: 'Target exceeded by ₹4Cr', type: 'success' },
        { text: '15% YoY growth maintained', type: 'success' },
        { text: 'Q4 projections: ₹140Cr', type: 'info' }
      ]
    },
    'operational-efficiency': {
      title: 'Operational Efficiency',
      icon: Zap,
      color: '#F5C518',
      currentValue: '96.5%',
      target: '95%',
      trend: '+1.5%',
      description: 'Overall operational efficiency across all processes',
      breakdown: [
        { name: 'Route Optimization', value: 98, target: 95, status: 'excellent' },
        { name: 'Processing Time', value: 97, target: 95, status: 'excellent' },
        { name: 'Resource Utilization', value: 96, target: 94, status: 'excellent' },
        { name: 'System Uptime', value: 99, target: 98, status: 'excellent' },
        { name: 'Staff Productivity', value: 94, target: 92, status: 'excellent' },
        { name: 'Quality Control', value: 95, target: 93, status: 'excellent' }
      ],
      weeklyTrend: [
        { week: 'Week 1', efficiency: 95, target: 95 },
        { week: 'Week 2', efficiency: 95.5, target: 95 },
        { week: 'Week 3', efficiency: 96, target: 95 },
        { week: 'Week 4', efficiency: 96.5, target: 95 }
      ],
      insights: [
        { text: 'System uptime at 99%', type: 'success' },
        { text: 'Route optimization excellent', type: 'success' },
        { text: 'Staff productivity improving', type: 'success' },
        { text: 'Exceeding efficiency targets', type: 'success' }
      ]
    },
    'cost-optimization': {
      title: 'Cost Optimization',
      icon: TrendingDown,
      color: '#2E7D32',
      currentValue: '12%',
      target: '10%',
      trend: '-12%',
      description: 'Cost reduction achieved across operational expenses',
      breakdown: [
        { name: 'Fuel Costs', value: -15, target: -10, label: '₹8.4Cr saved', status: 'excellent' },
        { name: 'Operational Expenses', value: -12, target: -10, label: '₹6.2Cr saved', status: 'excellent' },
        { name: 'Maintenance', value: -10, target: -8, label: '₹3.8Cr saved', status: 'excellent' },
        { name: 'Admin Costs', value: -8, target: -6, label: '₹2.1Cr saved', status: 'good' },
        { name: 'Technology', value: -5, target: -4, label: '₹1.5Cr saved', status: 'good' }
      ],
      weeklyTrend: [
        { week: 'Week 1', savings: 8, target: 10 },
        { week: 'Week 2', savings: 9, target: 10 },
        { week: 'Week 3', savings: 10, target: 10 },
        { week: 'Week 4', savings: 12, target: 10 }
      ],
      insights: [
        { text: 'Total savings: ₹22Cr annually', type: 'success' },
        { text: 'Fuel optimization major win', type: 'success' },
        { text: 'Route planning efficiency up', type: 'success' },
        { text: 'Exceeded 10% reduction target', type: 'success' }
      ]
    },
    'quality-metrics': {
      title: 'Quality Metrics',
      icon: CheckCircle2,
      color: '#7B1FA2',
      currentValue: '94%',
      target: '92%',
      trend: '+3%',
      description: 'Quality scores across service delivery and operations',
      breakdown: [
        { name: 'Service Quality', value: 96, target: 94, status: 'excellent' },
        { name: 'Delivery Accuracy', value: 94, target: 92, status: 'excellent' },
        { name: 'Customer Satisfaction', value: 92, target: 90, status: 'excellent' },
        { name: 'Process Compliance', value: 95, target: 93, status: 'excellent' },
        { name: 'Error Rate', value: 2, target: 3, inverted: true, status: 'excellent' },
        { name: 'First-Time Resolution', value: 89, target: 85, status: 'excellent' }
      ],
      weeklyTrend: [
        { week: 'Week 1', quality: 92, target: 92 },
        { week: 'Week 2', quality: 92.5, target: 92 },
        { week: 'Week 3', quality: 93.5, target: 92 },
        { week: 'Week 4', quality: 94, target: 92 }
      ],
      insights: [
        { text: 'Service quality exceeding targets', type: 'success' },
        { text: 'Error rate down to 2%', type: 'success' },
        { text: 'CSAT improving steadily', type: 'success' },
        { text: 'Compliance maintained at 95%', type: 'success' }
      ]
    }
  };

  return metricsDatabase[metricId] || metricsDatabase['overall-performance'];
};

export function PerformanceDetail({ onNavigate, metricId = 'overall-performance' }: PerformanceDetailProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const metricData = getMetricData(metricId);
  const MetricIcon = metricData.icon;

  const handleBack = () => {
    if (onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing performance data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Performance data refreshed!');
    }, 1500);
  };

  const handleExport = () => {
    toast.success(`Exporting ${metricData.title} detailed report...`);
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
                style={{ backgroundColor: `${metricData.color}20` }}
              >
                <MetricIcon className="w-8 h-8" style={{ color: metricData.color }} />
              </div>
              <div>
                <h1 className="mb-1">{metricData.title}</h1>
                <p className="text-gray-500">{metricData.description}</p>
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
              Live Data
            </Badge>
            <Button
              className="rounded-full"
              style={{ backgroundColor: metricData.color }}
              onClick={handleExport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="p-6 border-l-4" style={{ borderLeftColor: metricData.color }}>
          <div className="text-sm text-gray-500 mb-2">Current Value</div>
          <div className="text-3xl font-semibold mb-1">{metricData.currentValue}</div>
          <div className="text-sm text-gray-600">actual performance</div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-2">Target</div>
          <div className="text-3xl font-semibold mb-1">{metricData.target}</div>
          <div className="text-sm text-gray-600">expected performance</div>
        </Card>

        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-2">Trend</div>
          <div className={`text-3xl font-semibold mb-1 flex items-center gap-2 ${
            metricData.trend.startsWith('+') || (metricData.trend.startsWith('-') && metricData.title === 'Cost Optimization')
              ? 'text-green-600'
              : 'text-red-600'
          }`}>
            {metricData.trend.startsWith('+') || (metricData.trend.startsWith('-') && metricData.title === 'Cost Optimization') ? (
              <ArrowUpRight className="w-6 h-6" />
            ) : (
              <ArrowDownRight className="w-6 h-6" />
            )}
            {metricData.trend}
          </div>
          <div className="text-sm text-gray-600">vs last period</div>
        </Card>

        <Card className="p-6" style={{ backgroundColor: `${metricData.color}10` }}>
          <div className="text-sm mb-2" style={{ color: metricData.color }}>Status</div>
          <div className="text-3xl font-semibold mb-1" style={{ color: metricData.color }}>
            {parseFloat(metricData.currentValue) >= parseFloat(metricData.target) ? 'On Track' : 'Below Target'}
          </div>
          <div className="text-sm" style={{ color: metricData.color }}>overall assessment</div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Performance Breakdown */}
        <Card className="p-6 col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" style={{ color: metricData.color }} />
              <h3>Performance Breakdown</h3>
            </div>
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
              {metricData.breakdown.length} Metrics
            </Badge>
          </div>
          <div className="space-y-3">
            {metricData.breakdown.map((item: any, index: number) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">Target: {Math.abs(item.target)}%</span>
                      <Badge className={`${
                        item.status === 'excellent' ? 'bg-green-100 text-green-700' :
                        item.status === 'good' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {Math.abs(item.value)}%
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min(Math.abs(item.value), 100)}%`,
                        backgroundColor: metricData.color
                      }}
                    ></div>
                  </div>
                  {item.label && (
                    <div className="text-xs text-gray-500 mt-1">{item.label}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Insights Panel */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Eye className="w-5 h-5" style={{ color: metricData.color }} />
            <h3>Key Insights</h3>
          </div>
          <div className="space-y-4">
            {metricData.insights.map((insight: any, index: number) => (
              <div
                key={index}
                className={`p-4 rounded-xl ${
                  insight.type === 'success' ? 'bg-green-50' :
                  insight.type === 'warning' ? 'bg-yellow-50' :
                  'bg-blue-50'
                }`}
              >
                <div className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${
                    insight.type === 'success' ? 'bg-green-500' :
                    insight.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div className={`text-sm ${
                    insight.type === 'success' ? 'text-green-900' :
                    insight.type === 'warning' ? 'text-yellow-900' :
                    'text-blue-900'
                  }`}>
                    {insight.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button
            className="w-full mt-6"
            style={{ backgroundColor: metricData.color }}
            onClick={() => toast.success('Opening detailed analytics dashboard...')}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            View Detailed Analytics
          </Button>
        </Card>
      </div>

      {/* Trend Analysis */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" style={{ color: metricData.color }} />
              <h3>Weekly Trend Analysis</h3>
            </div>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">Last 4 Weeks</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metricData.weeklyTrend}>
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey={Object.keys(metricData.weeklyTrend[0])[1]}
                stroke={metricData.color}
                strokeWidth={3}
                dot={{ fill: metricData.color, r: 6 }}
                activeDot={{ r: 8 }}
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#E0E0E0"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#E0E0E0', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5" style={{ color: metricData.color }} />
              <h3>Target vs Actual Comparison</h3>
            </div>
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Performance Overview</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metricData.breakdown.slice(0, 6)}>
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="value" fill={metricData.color} radius={[8, 8, 0, 0]} name="Actual" />
              <Bar dataKey="target" fill="#E0E0E0" radius={[8, 8, 0, 0]} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
