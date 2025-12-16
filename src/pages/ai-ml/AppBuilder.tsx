import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../../components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import { Switch } from '../../components/ui/switch';
import { Slider } from '../../components/ui/slider';
import { 
  Blocks, 
  Plus, 
  Play, 
  Save,
  Type,
  ToggleLeft,
  List,
  Calendar,
  Upload,
  Table,
  Settings,
  Download,
  Share2,
  Copy,
  Trash2,
  Eye,
  Edit3,
  Code,
  Smartphone,
  Monitor,
  Tablet,
  Grid3x3,
  Layers,
  Palette,
  Database,
  Zap,
  Users,
  Activity,
  BarChart3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MoreVertical,
  RefreshCw,
  FileText,
  History,
  Rocket,
  Target,
  TrendingUp,
  Clock,
  ChevronDown,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Lock,
  Unlock,
  Image,
  Layout,
  MousePointer,
  Box,
  Archive
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';

interface Component {
  id: number;
  name: string;
  icon: any;
  category: string;
  description?: string;
  configurable?: boolean;
}

interface CanvasComponent {
  id: string;
  componentId: number;
  name: string;
  iconName: string;
  x: number;
  y: number;
  width: number;
  height: number;
  props: any;
}

interface PublishedApp {
  id: number;
  name: string;
  department: string;
  users: number;
  status: 'active' | 'draft' | 'archived';
  lastUpdated?: string;
  version?: string;
  description?: string;
}

const initialComponents: Component[] = [
  { id: 1, name: 'Text Input', icon: Type, category: 'input', description: 'Single-line text input field', configurable: true },
  { id: 2, name: 'Dropdown', icon: List, category: 'input', description: 'Select from list of options', configurable: true },
  { id: 3, name: 'Toggle Switch', icon: ToggleLeft, category: 'input', description: 'On/off toggle control', configurable: true },
  { id: 4, name: 'Date Picker', icon: Calendar, category: 'input', description: 'Select date from calendar', configurable: true },
  { id: 5, name: 'File Upload', icon: Upload, category: 'input', description: 'Upload files and documents', configurable: true },
  { id: 6, name: 'Data Table', icon: Table, category: 'display', description: 'Display tabular data', configurable: true },
  { id: 7, name: 'Chart', icon: BarChart3, category: 'display', description: 'Visualize data with charts', configurable: true },
  { id: 8, name: 'Image', icon: Image, category: 'display', description: 'Display images', configurable: true },
];

const initialPublishedApps: PublishedApp[] = [
  { id: 1, name: 'Leave Approval System', department: 'HR', users: 145, status: 'active', lastUpdated: '2 hours ago', version: 'v2.1', description: 'Employee leave management' },
  { id: 2, name: 'Expense Tracker', department: 'Finance', users: 89, status: 'active', lastUpdated: '1 day ago', version: 'v1.5', description: 'Track and approve expenses' },
  { id: 3, name: 'Equipment Request', department: 'Operations', users: 234, status: 'active', lastUpdated: '3 days ago', version: 'v3.0', description: 'Request equipment and supplies' },
  { id: 4, name: 'Training Registration', department: 'HR', users: 67, status: 'draft', lastUpdated: '5 days ago', version: 'v0.9', description: 'Register for training sessions' },
];

// Icon map for canvas components
const iconMap: Record<number, any> = {
  1: Type,
  2: List,
  3: ToggleLeft,
  4: Calendar,
  5: Upload,
  6: Table,
  7: BarChart3,
  8: Image,
};

export function AppBuilder() {
  const [components] = useState<Component[]>(initialComponents);
  const [canvasComponents, setCanvasComponents] = useState<CanvasComponent[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<CanvasComponent | null>(null);
  const [publishedApps, setPublishedApps] = useState<PublishedApp[]>(initialPublishedApps);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [showPublishDialog, setShowPublishDialog] = useState(false);
  const [showAppDetailsDialog, setShowAppDetailsDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [selectedApp, setSelectedApp] = useState<PublishedApp | null>(null);
  const [appName, setAppName] = useState('My New Application');
  const [appDescription, setAppDescription] = useState('');
  const [appDepartment, setAppDepartment] = useState('');
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [gridEnabled, setGridEnabled] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [isDirty, setIsDirty] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState({
    totalApps: 4,
    activeUsers: 535,
    deploymentsToday: 3,
    avgBuildTime: 24
  });

  // Component Property States
  const [componentProps, setComponentProps] = useState({
    label: 'Label',
    placeholder: 'Enter text...',
    required: false,
    width: 100,
    backgroundColor: '#FFFFFF',
    textColor: '#1A1A1A'
  });

  // Handle component drag start
  const handleDragStart = (e: React.DragEvent, component: Component) => {
    e.dataTransfer.setData('component', JSON.stringify(component));
    toast.info(`Dragging ${component.name}`);
  };

  // Handle canvas drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentData = JSON.parse(e.dataTransfer.getData('component'));
    
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newComponent: CanvasComponent = {
        id: `comp-${Date.now()}`,
        componentId: componentData.id,
        name: componentData.name,
        iconName: componentData.icon.name || 'Box',
        x: snapToGrid ? Math.round(x / 20) * 20 : x,
        y: snapToGrid ? Math.round(y / 20) * 20 : y,
        width: 200,
        height: 40,
        props: { ...componentProps }
      };

      setCanvasComponents([...canvasComponents, newComponent]);
      setIsDirty(true);
      toast.success(`${componentData.name} added to canvas`);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Top Action Handlers
  const handlePreview = () => {
    if (canvasComponents.length === 0) {
      toast.error('Add components to the canvas before previewing');
      return;
    }
    setShowPreviewDialog(true);
    toast.info('Opening preview mode...');
  };

  const handleSaveDraft = () => {
    toast.loading('Saving draft...', { duration: 1000 });
    setTimeout(() => {
      setIsDirty(false);
      toast.success('Draft saved successfully');
    }, 1000);
  };

  const handlePublish = () => {
    if (canvasComponents.length === 0) {
      toast.error('Add components before publishing');
      return;
    }
    setShowPublishDialog(true);
  };

  const handlePublishConfirm = () => {
    toast.loading('Publishing application...', { duration: 2000 });
    setTimeout(() => {
      const newApp: PublishedApp = {
        id: publishedApps.length + 1,
        name: appName,
        department: appDepartment || 'General',
        users: 0,
        status: 'active',
        lastUpdated: 'Just now',
        version: 'v1.0',
        description: appDescription
      };
      setPublishedApps([newApp, ...publishedApps]);
      setStats({ ...stats, totalApps: stats.totalApps + 1, deploymentsToday: stats.deploymentsToday + 1 });
      setCanvasComponents([]);
      setIsDirty(false);
      toast.success('Application published successfully!');
      setShowPublishDialog(false);
    }, 2000);
  };

  // Component Actions
  const handleSelectComponent = (comp: CanvasComponent) => {
    setSelectedComponent(comp);
    setComponentProps(comp.props);
    toast.info(`Selected: ${comp.name}`);
  };

  const handleDeleteComponent = (compId: string) => {
    setCanvasComponents(canvasComponents.filter(c => c.id !== compId));
    if (selectedComponent?.id === compId) {
      setSelectedComponent(null);
    }
    setIsDirty(true);
    toast.success('Component removed');
  };

  const handleDuplicateComponent = (comp: CanvasComponent) => {
    const newComp: CanvasComponent = {
      ...comp,
      id: `comp-${Date.now()}`,
      x: comp.x + 20,
      y: comp.y + 20,
      iconName: comp.iconName
    };
    setCanvasComponents([...canvasComponents, newComp]);
    setIsDirty(true);
    toast.success('Component duplicated');
  };

  const handleUpdateComponentProps = () => {
    if (selectedComponent) {
      setCanvasComponents(canvasComponents.map(c =>
        c.id === selectedComponent.id ? { ...c, props: componentProps } : c
      ));
      setIsDirty(true);
      toast.success('Properties updated');
    }
  };

  // Canvas Actions
  const handleClearCanvas = () => {
    setCanvasComponents([]);
    setSelectedComponent(null);
    setIsDirty(false);
    toast.success('Canvas cleared');
  };

  const handleToggleGrid = () => {
    setGridEnabled(!gridEnabled);
    toast.info(gridEnabled ? 'Grid hidden' : 'Grid visible');
  };

  const handleToggleSnap = () => {
    setSnapToGrid(!snapToGrid);
    toast.info(snapToGrid ? 'Snap to grid disabled' : 'Snap to grid enabled');
  };

  const handleExportCode = () => {
    toast.loading('Generating code...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Code exported to clipboard!');
    }, 1500);
  };

  const handleDownloadApp = () => {
    toast.loading('Preparing download...', { duration: 1500 });
    setTimeout(() => {
      toast.success('App package downloaded!');
    }, 1500);
  };

  const handleUndo = () => {
    toast.info('Undo not available (demo mode)');
  };

  const handleRedo = () => {
    toast.info('Redo not available (demo mode)');
  };

  // View Mode Handlers
  const handleViewModeChange = (mode: 'desktop' | 'tablet' | 'mobile') => {
    setViewMode(mode);
    toast.info(`Switched to ${mode} view`);
  };

  // App Card Actions
  const handleViewApp = (app: PublishedApp) => {
    setSelectedApp(app);
    setShowAppDetailsDialog(true);
  };

  const handleEditApp = (app: PublishedApp) => {
    toast.info(`Opening ${app.name} in editor...`);
  };

  const handleArchiveApp = (appId: number) => {
    setPublishedApps(publishedApps.map(app =>
      app.id === appId ? { ...app, status: 'archived' as const } : app
    ));
    toast.success('App archived');
  };

  const handleDeleteApp = (appId: number) => {
    setPublishedApps(publishedApps.filter(app => app.id !== appId));
    setStats({ ...stats, totalApps: stats.totalApps - 1 });
    toast.success('App deleted');
  };

  const handleDuplicateApp = (app: PublishedApp) => {
    const newApp: PublishedApp = {
      ...app,
      id: publishedApps.length + 1,
      name: `${app.name} (Copy)`,
      users: 0,
      status: 'draft',
      lastUpdated: 'Just now',
      version: 'v1.0'
    };
    setPublishedApps([newApp, ...publishedApps]);
    setStats({ ...stats, totalApps: stats.totalApps + 1 });
    toast.success('App duplicated');
  };

  const handleShareApp = (app: PublishedApp) => {
    toast.success('Share link copied to clipboard');
  };

  const handleOpenTemplate = () => {
    setShowTemplateDialog(true);
  };

  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  const handleUseTemplate = (templateName: string) => {
    toast.loading(`Loading ${templateName} template...`, { duration: 1500 });
    setTimeout(() => {
      toast.success('Template loaded successfully!');
      setShowTemplateDialog(false);
    }, 1500);
  };

  // Stats Click Handlers
  const handleTotalAppsClick = () => {
    toast.info('Showing all applications...');
  };

  const handleActiveUsersClick = () => {
    toast.info('Showing user analytics...');
  };

  const handleDeploymentsClick = () => {
    toast.info('Showing deployment history...');
  };

  const handleBuildTimeClick = () => {
    toast.info('Showing build time metrics...');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-[#2E7D32]/10 text-[#2E7D32]';
      case 'draft': return 'bg-[#FBC02D]/10 text-[#FBC02D]';
      case 'archived': return 'bg-[#5C5F62]/10 text-[#5C5F62]';
      default: return 'bg-[#1976D2]/10 text-[#1976D2]';
    }
  };

  const getIconComponent = (componentId: number) => {
    return iconMap[componentId] || Box;
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="App Builder Studio"
        subtitle="Create mini applications with drag-and-drop workflows"
        icon={Blocks}
        actions={
          <>
            <div className="flex items-center gap-2">
              {isDirty && (
                <Badge variant="outline" className="border-[#FBC02D] text-[#FBC02D]">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Unsaved
                </Badge>
              )}
            </div>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handlePreview}
            >
              <Play className="w-4 h-4" />
              Preview
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleSaveDraft}
              disabled={!isDirty}
            >
              <Save className="w-4 h-4" />
              Save Draft
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="gap-2 bg-[#C21807] hover:bg-[#A11505]">
                  <Rocket className="w-4 h-4" />
                  Publish App
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handlePublish}>
                  <Rocket className="w-4 h-4 mr-2" />
                  Publish to Production
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.info('Publishing to staging...')}>
                  <Target className="w-4 h-4 mr-2" />
                  Publish to Staging
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleExportCode}>
                  <Code className="w-4 h-4 mr-2" />
                  Export Code
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDownloadApp}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Package
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleTotalAppsClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Total Apps</span>
            <Blocks className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.totalApps}</p>
          <p className="text-sm text-[#5C5F62]">Published</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleActiveUsersClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Active Users</span>
            <Users className="w-5 h-5 text-[#1976D2]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.activeUsers}</p>
          <p className="text-sm text-[#2E7D32]">+23 this week</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleDeploymentsClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Deployments Today</span>
            <Activity className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.deploymentsToday}</p>
          <p className="text-sm text-[#5C5F62]">This session</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleBuildTimeClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Avg Build Time</span>
            <Clock className="w-5 h-5 text-[#F5C518]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.avgBuildTime}m</p>
          <p className="text-sm text-[#2E7D32]">-5m faster</p>
        </Card>
      </div>

      {/* Canvas Tools */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'desktop' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleViewModeChange('desktop')}
            className={viewMode === 'desktop' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
          >
            <Monitor className="w-4 h-4 mr-2" />
            Desktop
          </Button>
          <Button
            variant={viewMode === 'tablet' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleViewModeChange('tablet')}
            className={viewMode === 'tablet' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
          >
            <Tablet className="w-4 h-4 mr-2" />
            Tablet
          </Button>
          <Button
            variant={viewMode === 'mobile' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleViewModeChange('mobile')}
            className={viewMode === 'mobile' ? 'bg-[#C21807] hover:bg-[#A11505]' : ''}
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Mobile
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleToggleGrid}>
            <Grid3x3 className="w-4 h-4 mr-2" />
            {gridEnabled ? 'Hide Grid' : 'Show Grid'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleOpenTemplate}>
            <Layout className="w-4 h-4 mr-2" />
            Templates
          </Button>
          <Button variant="outline" size="sm" onClick={handleClearCanvas}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>
          <Button variant="outline" size="sm" onClick={handleSettings}>
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Component Library */}
        <Card className="col-span-3 p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold text-[#1A1A1A]">Components</h3>
            <Badge variant="outline">{components.length}</Badge>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-[#5C5F62] uppercase mb-2">Input Components</p>
              <div className="space-y-2">
                {components.filter(c => c.category === 'input').map((comp) => {
                  const Icon = comp.icon;
                  return (
                    <div
                      key={comp.id}
                      className="group flex items-center gap-3 p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#E0E3E6] cursor-move transition-all"
                      draggable
                      onDragStart={(e) => handleDragStart(e, comp)}
                      title={comp.description}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#C21807]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-[#1A1A1A] block truncate">{comp.name}</span>
                        <span className="text-xs text-[#5C5F62] opacity-0 group-hover:opacity-100 transition-opacity">
                          Drag to canvas
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#5C5F62] uppercase mb-2">Display Components</p>
              <div className="space-y-2">
                {components.filter(c => c.category === 'display').map((comp) => {
                  const Icon = comp.icon;
                  return (
                    <div
                      key={comp.id}
                      className="group flex items-center gap-3 p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#E0E3E6] cursor-move transition-all"
                      draggable
                      onDragStart={(e) => handleDragStart(e, comp)}
                      title={comp.description}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#1976D2]/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#1976D2]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-[#1A1A1A] block truncate">{comp.name}</span>
                        <span className="text-xs text-[#5C5F62] opacity-0 group-hover:opacity-100 transition-opacity">
                          Drag to canvas
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#C21807]" />
              <h4 className="text-sm font-semibold text-[#1A1A1A]">Quick Tip</h4>
            </div>
            <p className="text-xs text-[#5C5F62]">
              Drag components to the canvas and click to configure their properties.
            </p>
          </div>
        </Card>

        {/* Canvas */}
        <Card className="col-span-6 p-8 bg-white rounded-xl shadow-sm border-none min-h-[700px] relative">
          <div 
            ref={canvasRef}
            className={`absolute inset-0 m-8 border-2 border-dashed border-[#E0E3E6] rounded-lg ${
              gridEnabled ? 'bg-[linear-gradient(to_right,#E0E3E6_1px,transparent_1px),linear-gradient(to_bottom,#E0E3E6_1px,transparent_1px)] bg-[size:20px_20px]' : ''
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {canvasComponents.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#F5F7FA] flex items-center justify-center">
                    <Plus className="w-8 h-8 text-[#5C5F62]" />
                  </div>
                  <p className="text-[#5C5F62] mb-2">Drag components here to build your app</p>
                  <p className="text-sm text-[#A0A3A6]">Start with a form input or data display component</p>
                </div>
              </div>
            ) : (
              canvasComponents.map((comp) => {
                const ComponentIcon = getIconComponent(comp.componentId);
                return (
                  <div
                    key={comp.id}
                    className={`absolute p-3 bg-white border-2 rounded-lg cursor-pointer transition-all ${
                      selectedComponent?.id === comp.id 
                        ? 'border-[#C21807] shadow-lg' 
                        : 'border-[#E0E3E6] hover:border-[#1976D2]'
                    }`}
                    style={{
                      left: `${comp.x}px`,
                      top: `${comp.y}px`,
                      width: `${comp.width}px`,
                      minHeight: `${comp.height}px`
                    }}
                    onClick={() => handleSelectComponent(comp)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <ComponentIcon className="w-4 h-4 text-[#C21807]" />
                      <span className="text-xs font-medium text-[#1A1A1A]">{comp.name}</span>
                    </div>
                    <div className="text-xs text-[#5C5F62]">{comp.props.label}</div>
                    
                    {selectedComponent?.id === comp.id && (
                      <div className="absolute -top-8 right-0 flex items-center gap-1 bg-white border border-[#E0E3E6] rounded-lg p-1 shadow-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDuplicateComponent(comp);
                          }}
                          title="Duplicate"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteComponent(comp.id);
                          }}
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Properties Panel */}
        <Card className="col-span-3 p-6 bg-white rounded-xl shadow-sm border-none">
          <h3 className="text-[16px] font-semibold text-[#1A1A1A] mb-4">Properties</h3>
          {selectedComponent ? (
            <div className="space-y-4">
              <div>
                <Label className="text-sm">Label</Label>
                <Input
                  value={componentProps.label}
                  onChange={(e) => setComponentProps({ ...componentProps, label: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label className="text-sm">Placeholder</Label>
                <Input
                  value={componentProps.placeholder}
                  onChange={(e) => setComponentProps({ ...componentProps, placeholder: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Required</Label>
                <Switch
                  checked={componentProps.required}
                  onCheckedChange={(checked) => setComponentProps({ ...componentProps, required: checked })}
                />
              </div>
              <div>
                <Label className="text-sm">Width (%)</Label>
                <Slider
                  value={[componentProps.width]}
                  onValueChange={(value) => setComponentProps({ ...componentProps, width: value[0] })}
                  min={20}
                  max={100}
                  step={10}
                  className="mt-2"
                />
                <p className="text-xs text-[#5C5F62] mt-1">{componentProps.width}%</p>
              </div>
              <Button
                onClick={handleUpdateComponentProps}
                className="w-full bg-[#C21807] hover:bg-[#A11505]"
              >
                Apply Changes
              </Button>
              <div className="pt-4 border-t border-[#E0E3E6]">
                <p className="text-xs text-[#5C5F62] mb-2">Component Actions</p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => selectedComponent && handleDuplicateComponent(selectedComponent)}
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    Duplicate
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:text-red-700"
                    onClick={() => selectedComponent && handleDeleteComponent(selectedComponent.id)}
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <MousePointer className="w-12 h-12 mx-auto mb-3 text-[#A0A3A6]" />
              <p className="text-sm text-[#5C5F62]">Select a component to edit properties</p>
            </div>
          )}
        </Card>
      </div>

      {/* Published Apps */}
      <Card className="mt-6 p-6 bg-white rounded-xl shadow-sm border-none">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[20px] font-medium text-[#1A1A1A]">Published Applications</h3>
          <div className="flex items-center gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-32 h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {publishedApps.map((app) => (
            <div 
              key={app.id} 
              className="group p-4 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg transition-all cursor-pointer"
              onClick={() => handleViewApp(app)}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-[#1A1A1A]">{app.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleViewApp(app); }}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleEditApp(app); }}>
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleDuplicateApp(app); }}>
                        <Copy className="w-4 h-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleShareApp(app); }}>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleArchiveApp(app.id); }}>
                        <Archive className="w-4 h-4 mr-2" />
                        Archive
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={(e) => { e.stopPropagation(); handleDeleteApp(app.id); }}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              <p className="text-xs text-[#5C5F62] mb-3">{app.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#5C5F62]">Department</span>
                  <span className="font-medium text-[#1A1A1A]">{app.department}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#5C5F62]">Active Users</span>
                  <span className="font-medium text-[#1A1A1A]">{app.users}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#5C5F62]">Last Updated</span>
                  <span className="font-medium text-[#1A1A1A]">{app.lastUpdated}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#5C5F62]">Version</span>
                  <Badge variant="outline" className="text-xs h-5">{app.version}</Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Application Preview</DialogTitle>
            <DialogDescription>
              Preview how your app will look to users
            </DialogDescription>
          </DialogHeader>
          <div className="py-8 px-4 bg-[#F5F7FA] rounded-lg min-h-[400px]">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">{appName}</h3>
              <div className="space-y-4">
                {canvasComponents.map((comp) => {
                  const PreviewIcon = getIconComponent(comp.componentId);
                  return (
                    <div key={comp.id} className="space-y-2">
                      <label className="text-sm font-medium text-[#1A1A1A]">{comp.props.label}</label>
                      <div className="flex items-center gap-2 p-3 bg-[#F5F7FA] rounded-lg">
                        <PreviewIcon className="w-4 h-4 text-[#5C5F62]" />
                        <span className="text-sm text-[#5C5F62]">{comp.props.placeholder}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <Button onClick={() => setShowPreviewDialog(false)} className="w-full">
            Close Preview
          </Button>
        </DialogContent>
      </Dialog>

      {/* Publish Dialog */}
      <Dialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Publish Application</DialogTitle>
            <DialogDescription>
              Configure deployment settings
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Application Name</Label>
              <Input
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="Enter app name"
                className="mt-2"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={appDescription}
                onChange={(e) => setAppDescription(e.target.value)}
                placeholder="Brief description of the app"
                rows={3}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Department</Label>
              <Select value={appDepartment} onValueChange={setAppDepartment}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowPublishDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handlePublishConfirm} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              <Rocket className="w-4 h-4 mr-2" />
              Publish Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* App Details Dialog */}
      <Dialog open={showAppDetailsDialog} onOpenChange={setShowAppDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedApp?.name}</DialogTitle>
            <DialogDescription>
              Application details and analytics
            </DialogDescription>
          </DialogHeader>
          {selectedApp && (
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Status</p>
                    <Badge className={getStatusColor(selectedApp.status)}>
                      {selectedApp.status}
                    </Badge>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Version</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedApp.version}</p>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Department</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedApp.department}</p>
                  </div>
                  <div className="p-3 bg-[#F5F7FA] rounded-lg">
                    <p className="text-xs text-[#5C5F62] mb-1">Active Users</p>
                    <p className="font-medium text-[#1A1A1A]">{selectedApp.users}</p>
                  </div>
                </div>
                <div className="p-4 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-2">Description</p>
                  <p className="text-sm text-[#1A1A1A]">{selectedApp.description}</p>
                </div>
              </TabsContent>
              <TabsContent value="users" className="py-4">
                <div className="text-center py-8">
                  <Users className="w-12 h-12 mx-auto mb-3 text-[#A0A3A6]" />
                  <p className="text-sm text-[#5C5F62]">User analytics coming soon</p>
                </div>
              </TabsContent>
              <TabsContent value="activity" className="py-4">
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-[#A0A3A6]" />
                  <p className="text-sm text-[#5C5F62]">Activity logs coming soon</p>
                </div>
              </TabsContent>
            </Tabs>
          )}
          <Button onClick={() => setShowAppDetailsDialog(false)} className="w-full">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Builder Settings</DialogTitle>
            <DialogDescription>
              Configure app builder preferences
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <Label>Show Grid</Label>
              <Switch checked={gridEnabled} onCheckedChange={setGridEnabled} />
            </div>
            <div className="flex items-center justify-between">
              <Label>Snap to Grid</Label>
              <Switch checked={snapToGrid} onCheckedChange={setSnapToGrid} />
            </div>
            <div>
              <Label>Auto-save Interval</Label>
              <Select defaultValue="5">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 minute</SelectItem>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="10">10 minutes</SelectItem>
                  <SelectItem value="off">Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowSettingsDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={() => { toast.success('Settings saved'); setShowSettingsDialog(false); }} className="flex-1 bg-[#C21807] hover:bg-[#A11505]">
              Save Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Template Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Choose Template</DialogTitle>
            <DialogDescription>
              Start with a pre-built template
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            {[
              { name: 'Blank Canvas', description: 'Start from scratch' },
              { name: 'Form Builder', description: 'Data collection form' },
              { name: 'Dashboard', description: 'Analytics dashboard' },
              { name: 'Survey', description: 'User survey template' }
            ].map((template) => (
              <div
                key={template.name}
                className="p-4 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg cursor-pointer transition-all"
                onClick={() => handleUseTemplate(template.name)}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#C21807]/10 flex items-center justify-center">
                    <Layout className="w-5 h-5 text-[#C21807]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">{template.name}</p>
                    <p className="text-xs text-[#5C5F62]">{template.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" onClick={() => setShowTemplateDialog(false)} className="w-full">
            Cancel
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
