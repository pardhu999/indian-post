import { StepCard } from '../../components/shared/StepCard';
import { PillButton } from '../../components/shared/PillButton';
import { DonutChart } from '../../components/shared/DonutChart';
import { KPICard } from '../../components/ip2/KPICard';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { motion } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { 
  Download,
  Database,
  MessageSquare,
  BarChart3,
  FileText,
  MessageCircle,
  AlertTriangle,
  Shield,
  Activity,
  TrendingUp,
  Users,
  Clock,
  CheckCircle2,
  Mail,
  Landmark,
  Package,
  DollarSign,
  Truck,
  HeadphonesIcon,
  Building2,
  UserCheck,
  Calendar,
  RefreshCcw,
  Eye,
  Bot,
  Code2,
  Wrench,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
  Inbox,
  Navigation,
  MapPin,
  CreditCard,
  PiggyBank,
  FileBarChart,
  IndianRupee,
  BadgeCheck,
  ShieldAlert,
  MessageSquareText,
  UserCircle,
  Briefcase,
  Award,
  Star,
  ThumbsUp,
  Server
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { toast } from 'sonner';
import { useState } from 'react';

// Module Icons - Maps to actual application pages
const moduleIcons = [
  { icon: Bot, color: '#C21807', page: 'agents', name: 'AI Agents' },
  { icon: Code2, color: '#1976D2', page: 'mlnotebook', name: 'ML Notebook' },
  { icon: Database, color: '#336791', page: 'database', name: 'Database Hub' },
  { icon: BarChart3, color: '#2E7D32', page: 'analytics', name: 'Analytics' },
  { icon: MessageCircle, color: '#F5C518', page: 'complaints', name: 'Complaints' },
  { icon: FileText, color: '#7B1FA2', page: 'documents', name: 'Documents' },
  { icon: Search, color: '#FF6B35', page: 'rag', name: 'RAG Console' },
  { icon: ShieldCheck, color: '#C21807', page: 'fraud', name: 'Fraud Detection' },
];

// Departmental Performance Data - Last 24 hours
const departmentalPerformanceData = [
  { time: '00:00', value: 85 },
  { time: '04:00', value: 72 },
  { time: '08:00', value: 94 },
  { time: '12:00', value: 98 },
  { time: '16:00', value: 91 },
  { time: '20:00', value: 87 },
];

// Department Activity Overview
const departmentActivityData = [
  { name: 'Mail', count: 45 },
  { name: 'Banking', count: 38 },
  { name: 'Logistics', count: 32 },
  { name: 'Customer', count: 42 },
  { name: 'Finance', count: 28 },
  { name: 'HRMS', count: 24 },
];

interface DashboardProps {
  onNavigate?: (page: string, params?: any) => void;
}

export function Dashboard({ onNavigate }: DashboardProps = {}) {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [timeRange, setTimeRange] = useState('today');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Navigation handler
  const handleNavigate = (page: string, params?: any) => {
    if (onNavigate) {
      onNavigate(page, params);
    }
  };

  // Action handlers
  const handleExportReport = () => {
    setIsExporting(true);
    toast.loading('Generating comprehensive report...', { duration: 2000 });
    setTimeout(() => {
      setIsExporting(false);
      toast.success('Report exported successfully! Downloading PDF...');
    }, 2000);
  };



  const handleModuleClick = (moduleName: string, page: string) => {
    setSelectedModule(moduleName);
    toast.success(`Opening ${moduleName}...`);
    setTimeout(() => handleNavigate(page), 500);
  };

  const handleDepartmentClick = (deptName: string, metrics: string) => {
    // Convert department name to ID format
    const departmentId = deptName.toLowerCase().replace(/\s+/g, '-').replace('&', '').replace(/\s+/g, '-');
    toast.success(`Opening ${deptName} dashboard...`);
    handleNavigate('department-detail', { departmentId });
  };

  const handleSectionClick = (sectionName: string) => {
    // Route each section to its appropriate page/view
    switch (sectionName) {
      case 'Mail & Logistics':
        toast.success('Opening Mail & Logistics Operations...');
        handleNavigate('department-detail', { departmentId: 'mail-logistics' });
        break;
      case 'Banking & Finance':
        toast.success('Opening Banking & Finance Hub...');
        handleNavigate('department-detail', { departmentId: 'banking-finance' });
        break;
      case 'Customer & HRMS':
        toast.success('Opening Customer Service & HRMS Portal...');
        handleNavigate('department-detail', { departmentId: 'customer-hrms' });
        break;
      case 'Performance Metrics':
        toast.success('Opening Performance Analytics...');
        handleNavigate('analytics');
        break;
      case 'Department Status':
        toast.success('Opening Department Status Overview...');
        handleNavigate('governance');
        break;
      default:
        toast.info(`Opening ${sectionName}...`);
        handleNavigate('department-detail', { departmentId: sectionName.toLowerCase().replace(/\s+/g, '-') });
    }
  };

  const handleKPIClick = (kpiTitle: string) => {
    // Convert KPI title to department ID format
    const departmentId = kpiTitle.toLowerCase().replace(/\s+/g, '-').replace('&', '').replace(/\s+/g, '-');
    toast.success(`Opening ${kpiTitle} dashboard...`);
    handleNavigate('department-detail', { departmentId });
  };

  const handleMetricClick = (metricName: string) => {
    // Convert metric name to ID format
    const metricId = metricName.toLowerCase().replace(/\s+/g, '-');
    toast.success(`Opening ${metricName} analytics...`);
    handleNavigate('performance-detail', { metricId });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.loading('Refreshing dashboard data...', { duration: 1500 });
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Dashboard data refreshed!');
    }, 1500);
  };

  const handleTimeRangeChange = (value: string) => {
    setTimeRange(value);
    toast.success(`Time range updated to: ${value}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F6FA] min-h-screen">
      {/* Header Section */}
      <div className="mb-6 lg:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="mb-2">CEO Dashboard - India Post</h1>
            <p className="text-gray-500">Executive Overview - Department Performance Analytics</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <Select value={timeRange} onValueChange={handleTimeRangeChange}>
              <SelectTrigger className="w-[140px] rounded-full">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Badge 
              className="bg-green-100 text-green-700 hover:bg-green-200 px-4 py-2 cursor-pointer transition-colors"
              onClick={() => toast.info('All 8 departments performing optimally')}
            >
              <Activity className="w-4 h-4 mr-2" />
              All Departments Operational
            </Badge>
            <Button 
              variant="outline" 
              className="rounded-full"
              onClick={handleExportReport}
              disabled={isExporting}
            >
              <Download className="w-4 h-4 mr-2" />
              {isExporting ? 'Exporting...' : 'Export Report'}
            </Button>
          </div>
        </div>

        {/* Module Quick Access Icons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {moduleIcons.map((module, index) => {
              const IconComponent = module.icon;
              return (
                <button
                  key={index}
                  className="w-12 h-12 rounded-full bg-white shadow-sm hover:shadow-lg transition-all duration-200 flex items-center justify-center group hover:scale-110 border-2 border-transparent hover:border-opacity-20 flex-shrink-0"
                  style={{ 
                    borderColor: module.color,
                  }}
                  onClick={() => handleModuleClick(module.name, module.page)}
                  title={`Open ${module.name}`}
                >
                  <IconComponent 
                    className="w-5 h-5 transition-transform group-hover:scale-110" 
                    style={{ color: module.color }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Departmental KPI Cards Grid */}
      <div className="mb-8">
        {/* Section Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#0B1B34] mb-1">Key Performance Metrics</h2>
            <p className="text-sm text-[#5C5F62]">Real-time departmental performance overview</p>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          <KPICard
            title="Mail Operations"
            value="2.4M"
            change="+12%"
            changeType="positive"
            icon={Mail}
            iconColor="#C21807"
            onClick={() => handleKPIClick('Mail Operations')}
          />
          <KPICard
            title="Banking Services"
            value="₹8.2Cr"
            change="+8%"
            changeType="positive"
            icon={Landmark}
            iconColor="#0B1B34"
            onClick={() => handleKPIClick('Banking Services')}
          />
          <KPICard
            title="Logistics & Fleet"
            value="1,842"
            change="98%"
            changeType="positive"
            icon={Truck}
            iconColor="#2E7D32"
            onClick={() => handleKPIClick('Logistics & Fleet')}
          />
          <KPICard
            title="Customer Service"
            value="18.4K"
            change="92%"
            changeType="positive"
            icon={HeadphonesIcon}
            iconColor="#F5C518"
            onClick={() => handleKPIClick('Customer Service')}
          />
          <KPICard
            title="Finance Department"
            value="₹124Cr"
            change="+15%"
            changeType="positive"
            icon={DollarSign}
            iconColor="#1976D2"
            onClick={() => handleKPIClick('Finance Department')}
          />
          <KPICard
            title="HRMS & Admin"
            value="45,280"
            change="+2.1K"
            changeType="positive"
            icon={UserCheck}
            iconColor="#7B1FA2"
            onClick={() => handleKPIClick('HRMS & Admin')}
          />
        </div>
      </div>

      {/* Department Workflow Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-6 lg:mb-8">
        {/* Column 1: Mail & Logistics */}
        <div className="space-y-4">
          <h3 
            className="text-center mb-4 cursor-pointer hover:text-[#C21807] transition-colors"
            onClick={() => handleSectionClick('Mail & Logistics')}
            title="Click to view Mail & Logistics dashboard"
          >
            Mail & Logistics
          </h3>
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-lg space-y-4">
            <StepCard
              icon={Inbox}
              iconColor="#C21807"
              title="Mail Sorting Center"
              showCheck={true}
              onClick={() => { toast.success('Opening Mail Sorting Center...'); handleNavigate('mail-sorting'); }}
            />
            <StepCard
              icon={Truck}
              iconColor="#2E7D32"
              title="Fleet Management"
              showCheck={true}
              onClick={() => { toast.success('Opening Fleet Management...'); handleNavigate('fleet-management'); }}
            />
            <StepCard
              icon={Package}
              iconColor="#F5C518"
              title="Last Mile Delivery"
              showCheck={true}
              onClick={() => { toast.success('Opening Last Mile Delivery...'); handleNavigate('last-mile-delivery'); }}
            />
            <StepCard
              icon={Navigation}
              iconColor="#1976D2"
              title="Route Optimization"
              showCheck={true}
              onClick={() => { toast.success('Opening Route Optimization...'); handleNavigate('route-optimization'); }}
            />
          </div>
        </div>

        {/* Column 2: Banking & Finance */}
        <div className="space-y-4">
          <h3 
            className="text-center mb-4 cursor-pointer hover:text-[#C21807] transition-colors"
            onClick={() => handleSectionClick('Banking & Finance')}
            title="Click to view Banking & Finance dashboard"
          >
            Banking & Finance
          </h3>
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-lg space-y-3">
            <StepCard
              icon={Landmark}
              iconColor="#0B1B34"
              title="Account Services"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Account Services...'); handleNavigate('account-services'); }}
            />
            <StepCard
              icon={CreditCard}
              iconColor="#1976D2"
              title="Transaction Processing"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Transaction Processing...'); handleNavigate('transaction-processing'); }}
            />
            <StepCard
              icon={IndianRupee}
              iconColor="#2E7D32"
              title="Loan Disbursement"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Loan Disbursement...'); handleNavigate('loan-disbursement'); }}
            />
            <StepCard
              icon={PiggyBank}
              iconColor="#F5C518"
              title="Revenue Collection"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Revenue Collection...'); handleNavigate('revenue-collection'); }}
            />
            <StepCard
              icon={ShieldCheck}
              iconColor="#C21807"
              title="Insurance Services"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Insurance Services...'); handleNavigate('insurance-services'); }}
            />
            <StepCard
              icon={FileBarChart}
              iconColor="#7B1FA2"
              title="Audit & Compliance"
              showCheck={true}
              showCalendar={true}
              onClick={() => { toast.success('Opening Audit & Compliance...'); handleNavigate('audit-compliance'); }}
            />
          </div>
        </div>

        {/* Column 3: Customer & HRMS */}
        <div className="space-y-4">
          <h3 
            className="text-center mb-4 cursor-pointer hover:text-[#C21807] transition-colors"
            onClick={() => handleSectionClick('Customer & HRMS')}
            title="Click to view Customer Service & HRMS dashboard"
          >
            Customer & HRMS
          </h3>
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-lg space-y-3">
            <StepCard
              icon={HeadphonesIcon}
              iconColor="#1976D2"
              title="Query Resolution"
              showMore={true}
              onClick={() => { toast.success('Opening Query Resolution...'); handleNavigate('query-resolution'); }}
            />
            <StepCard
              icon={MessageSquareText}
              iconColor="#C21807"
              title="Complaint Management"
              highlighted={true}
              showMore={true}
              onClick={() => { toast.success('Opening Complaint Management...'); handleNavigate('complaint-management'); }}
            />
            <StepCard
              icon={UserCircle}
              iconColor="#2E7D32"
              title="Employee Onboarding"
              showMore={true}
              onClick={() => { toast.success('Opening Employee Onboarding...'); handleNavigate('employee-onboarding'); }}
            />
            <StepCard
              icon={Star}
              iconColor="#F5C518"
              title="Feedback Collection"
              showMore={true}
              onClick={() => { toast.success('Opening Feedback Collection...'); handleNavigate('feedback-collection'); }}
            />
            <StepCard
              icon={Award}
              iconColor="#7B1FA2"
              title="Performance Reviews"
              showMore={true}
              onClick={() => { toast.success('Opening Performance Reviews...'); handleNavigate('performance-reviews'); }}
            />
            <StepCard
              icon={ThumbsUp}
              iconColor="#0B1B34"
              title="Customer Engagement"
              showMore={true}
              onClick={() => { toast.success('Opening Customer Engagement...'); handleNavigate('customer-engagement'); }}
            />
          </div>
        </div>

        {/* Column 4: Performance Metrics */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <h3 
              className="text-center cursor-pointer hover:text-[#C21807] transition-colors"
              onClick={() => handleSectionClick('Performance Metrics')}
              title="Click to view Performance Analytics dashboard"
            >
              Performance Metrics
            </h3>
            <div 
              className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center cursor-help"
              title="Click any metric for detailed analytics and insights"
              onClick={() => toast.info('Click any metric button for detailed breakdown and insights')}
            >
              <Eye className="w-3 h-3 text-blue-600" />
            </div>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-lg space-y-3">
            <PillButton 
              label="Overall Performance" 
              variant="black"
              onClick={() => handleMetricClick('Overall Performance')}
            />
            <div className="space-y-2 mt-4">
              <PillButton 
                label="Revenue Tracking"
                onClick={() => handleMetricClick('Revenue Tracking')}
              />
              <PillButton 
                label="Operational Efficiency"
                onClick={() => handleMetricClick('Operational Efficiency')}
              />
              <PillButton 
                label="Cost Optimization"
                onClick={() => handleMetricClick('Cost Optimization')}
              />
              <PillButton 
                label="Quality Metrics"
                onClick={() => handleMetricClick('Quality Metrics')}
              />
              <PillButton 
                label="Department Analytics"
                onClick={() => handleModuleClick('Analytics', 'analytics')}
              />
              <PillButton 
                label="Executive Report"
                onClick={handleExportReport}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Panels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        {/* Department Performance Rankings */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#C21807]" />
              <h3>Department Rankings</h3>
            </div>
            <Badge 
              className="bg-blue-100 text-blue-700 hover:bg-blue-100 cursor-pointer"
              onClick={() => handleModuleClick('Analytics', 'analytics')}
            >
              8 Active
            </Badge>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Department</span>
              <span className="text-sm text-gray-500">Performance</span>
            </div>
            
            <div 
              className="flex items-center justify-between py-2 hover:bg-gray-50 px-2 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Mail Operations', '2.4M parcels, 94% efficiency')}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Mail Operations</span>
              </div>
              <span className="text-sm font-medium text-green-600">96%</span>
            </div>
            
            <div 
              className="flex items-center justify-between py-2 hover:bg-gray-50 px-2 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Banking Services', '₹8.2Cr transactions')}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Banking Services</span>
              </div>
              <span className="text-sm font-medium text-green-600">95%</span>
            </div>

            <div 
              className="flex items-center justify-between py-2 hover:bg-gray-50 px-2 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Customer Service', '92% CSAT score')}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Customer Service</span>
              </div>
              <span className="text-sm font-medium text-green-600">92%</span>
            </div>

            <div 
              className="flex items-center justify-between py-2 hover:bg-gray-50 px-2 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Logistics', '98% route efficiency')}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm">Logistics & Fleet</span>
              </div>
              <span className="text-sm font-medium text-green-600">94%</span>
            </div>
          </div>
        </div>

        {/* Departmental Performance Chart */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#C21807]" />
              <h3>Daily Performance</h3>
            </div>
            <Badge 
              className="bg-green-100 text-green-700 hover:bg-green-100 cursor-pointer"
              onClick={() => toast.success('Overall Performance: 94% average across departments')}
            >
              Excellent
            </Badge>
          </div>
          
          <div 
            className="cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => toast.info('Click on any data point for detailed hourly breakdown')}
          >
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={departmentalPerformanceData}>
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#C21807" 
                  strokeWidth={2}
                  dot={{ fill: '#C21807', r: 4, cursor: 'pointer' }}
                  activeDot={{ r: 6, cursor: 'pointer' }}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                  cursor={{ stroke: '#C21807', strokeWidth: 1 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
            <div 
              className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('System CPU Usage: 42% - Normal operations')}
            >
              <div className="text-xs text-gray-500">CPU</div>
              <div className="text-lg font-semibold">42%</div>
            </div>
            <div 
              className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.info('System Memory Usage: 68% - Acceptable range')}
            >
              <div className="text-xs text-gray-500">Memory</div>
              <div className="text-lg font-semibold">68%</div>
            </div>
            <div 
              className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              onClick={() => toast.success('Average Response Time: 120ms - Excellent')}
            >
              <div className="text-xs text-gray-500">Response</div>
              <div className="text-lg font-semibold">120ms</div>
            </div>
          </div>
        </div>

        {/* Daily Operations Summary */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#C21807]" />
              <h3>Today's Summary</h3>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs"
              onClick={() => handleModuleClick('Analytics', 'analytics')}
            >
              View Details
            </Button>
          </div>
          
          <div className="flex items-center justify-around pt-2">
            <div 
              className="cursor-pointer hover:scale-105 transition-transform"
              onClick={() => toast.success('Deliveries: 18,400 of 20,000 target achieved (92%)')}
            >
              <DonutChart value={18400} total={20000} label="Deliveries" color="#2E7D32" />
            </div>
            <div 
              className="cursor-pointer hover:scale-105 transition-transform"
              onClick={() => toast.success('Revenue: ₹82 Lakhs of ₹100 Lakhs target achieved (82%)')}
            >
              <DonutChart value={8200} total={10000} label="Revenue (Lakhs)" color="#C21807" />
            </div>
          </div>
        </div>
      </div>

      {/* Department Activity Overview */}
      <div className="grid grid-cols-2 gap-6">
        {/* Department Usage Chart */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#C21807]" />
              <h3>Department Activity (Today)</h3>
            </div>
          </div>
          
          <div 
            className="cursor-pointer"
            onClick={() => toast.info('Click on any bar for department-specific activity details')}
          >
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={departmentActivityData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                  cursor={{ fill: 'rgba(194, 24, 7, 0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#C21807" 
                  radius={[8, 8, 0, 0]}
                  cursor="pointer"
                  onClick={(data) => {
                    if (data) {
                      toast.success(`${data.name} Department: ${data.count} active operations today`);
                    }
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Department Status */}
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#C21807]" />
              <h3 
                className="cursor-pointer hover:text-[#C21807] transition-colors"
                onClick={() => handleSectionClick('Department Status')}
                title="Click to view Department Status Overview"
              >
                Department Status Grid
              </h3>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div 
              className="p-3 bg-red-50 rounded-xl text-center hover:bg-red-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Mail Operations', '2.4M parcels processed')}
            >
              <Mail className="w-5 h-5 text-red-600 mx-auto mb-1" />
              <div className="text-xs text-red-700 font-medium">Mail Ops</div>
              <div className="text-xs text-red-600">2.4M Parcels</div>
            </div>
            <div 
              className="p-3 bg-blue-50 rounded-xl text-center hover:bg-blue-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Banking', '₹8.2Cr transactions')}
            >
              <Landmark className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-xs text-blue-700 font-medium">Banking</div>
              <div className="text-xs text-blue-600">₹8.2Cr</div>
            </div>
            <div 
              className="p-3 bg-green-50 rounded-xl text-center hover:bg-green-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Logistics', '1,842 vehicles active')}
            >
              <Truck className="w-5 h-5 text-green-600 mx-auto mb-1" />
              <div className="text-xs text-green-700 font-medium">Logistics</div>
              <div className="text-xs text-green-600">1,842 Fleet</div>
            </div>
            <div 
              className="p-3 bg-purple-50 rounded-xl text-center hover:bg-purple-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Customer Service', '18.4K queries')}
            >
              <HeadphonesIcon className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <div className="text-xs text-purple-700 font-medium">Customer</div>
              <div className="text-xs text-purple-600">18.4K Queries</div>
            </div>
            <div 
              className="p-3 bg-yellow-50 rounded-xl text-center hover:bg-yellow-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Finance', '₹124Cr revenue')}
            >
              <DollarSign className="w-5 h-5 text-yellow-600 mx-auto mb-1" />
              <div className="text-xs text-yellow-700 font-medium">Finance</div>
              <div className="text-xs text-yellow-600">₹124Cr</div>
            </div>
            <div 
              className="p-3 bg-indigo-50 rounded-xl text-center hover:bg-indigo-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('HRMS', '45,280 employees')}
            >
              <UserCheck className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <div className="text-xs text-indigo-700 font-medium">HRMS</div>
              <div className="text-xs text-indigo-600">45.2K Staff</div>
            </div>
            <div 
              className="p-3 bg-teal-50 rounded-xl text-center hover:bg-teal-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('IT Services', '12 systems monitored')}
            >
              <Database className="w-5 h-5 text-teal-600 mx-auto mb-1" />
              <div className="text-xs text-teal-700 font-medium">IT Services</div>
              <div className="text-xs text-teal-600">12 Systems</div>
            </div>
            <div 
              className="p-3 bg-orange-50 rounded-xl text-center hover:bg-orange-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Operations', '98% efficiency')}
            >
              <Activity className="w-5 h-5 text-orange-600 mx-auto mb-1" />
              <div className="text-xs text-orange-700 font-medium">Operations</div>
              <div className="text-xs text-orange-600">98% Eff.</div>
            </div>
            <div 
              className="p-3 bg-gray-50 rounded-xl text-center hover:bg-gray-100 cursor-pointer transition-colors"
              onClick={() => handleDepartmentClick('Compliance', '100% compliant')}
            >
              <Shield className="w-5 h-5 text-gray-600 mx-auto mb-1" />
              <div className="text-xs text-gray-700 font-medium">Compliance</div>
              <div className="text-xs text-gray-600">100% Pass</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
