import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Switch } from '../../components/ui/switch';
import { StatusBadge } from '../../components/ip2/StatusBadge';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { 
  Shield, 
  Users, 
  Eye, 
  Download,
  Clock,
  CheckCircle,
  Plus,
  Edit3,
  Trash2,
  Search,
  Filter,
  RefreshCw,
  MoreVertical,
  UserPlus,
  Key,
  Lock,
  Unlock,
  AlertCircle,
  History,
  FileText,
  Settings,
  Activity,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Briefcase,
  Award,
  TrendingUp,
  BarChart3,
  Copy,
  ExternalLink,
  Send,
  Archive,
  CheckCircle2,
  XCircle,
  Info,
  Sparkles,
  Target,
  Zap,
  ShieldCheck,
  ShieldAlert,
  Database,
  FileCheck,
  AlertTriangle,
  Ban
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Role {
  id: number;
  name: string;
  users: number;
  permissions: {
    dashboard: boolean;
    agents: boolean;
    database: boolean;
    analytics: boolean;
    governance: boolean;
  };
  description?: string;
  createdAt?: string;
}

interface AuditLog {
  id: number;
  action: string;
  user: string;
  module: string;
  time: string;
  status: 'success' | 'warning' | 'error';
  details?: string;
  ipAddress?: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
}

const initialRoles: Role[] = [
  { 
    id: 1, 
    name: 'System Administrator', 
    users: 3, 
    permissions: { dashboard: true, agents: true, database: true, analytics: true, governance: true },
    description: 'Full system access with all permissions',
    createdAt: '2024-01-15'
  },
  { 
    id: 2, 
    name: 'Department Head', 
    users: 12, 
    permissions: { dashboard: true, agents: true, database: false, analytics: true, governance: false },
    description: 'Manage department operations and AI agents',
    createdAt: '2024-02-20'
  },
  { 
    id: 3, 
    name: 'Data Officer', 
    users: 24, 
    permissions: { dashboard: true, agents: false, database: true, analytics: true, governance: false },
    description: 'Database and analytics access',
    createdAt: '2024-03-10'
  },
  { 
    id: 4, 
    name: 'Staff Member', 
    users: 156, 
    permissions: { dashboard: true, agents: false, database: false, analytics: false, governance: false },
    description: 'Basic dashboard access only',
    createdAt: '2024-04-05'
  },
];

const initialAuditLogs: AuditLog[] = [
  { id: 1, action: 'Database Connection Added', user: 'Admin User', module: 'Database Hub', time: '10 minutes ago', status: 'success', details: 'PostgreSQL connection established', ipAddress: '192.168.1.10' },
  { id: 2, action: 'AI Agent Deployed', user: 'Data Officer', module: 'AI Agents', time: '25 minutes ago', status: 'success', details: 'Customer service agent v2.1', ipAddress: '192.168.1.25' },
  { id: 3, action: 'Permission Modified', user: 'System Admin', module: 'Governance', time: '1 hour ago', status: 'success', details: 'Updated Department Head role permissions', ipAddress: '192.168.1.5' },
  { id: 4, action: 'Document Generated', user: 'Department Head', module: 'Documents', time: '2 hours ago', status: 'success', details: 'Monthly report generated', ipAddress: '192.168.1.15' },
  { id: 5, action: 'Failed Login Attempt', user: 'Unknown', module: 'Authentication', time: '3 hours ago', status: 'error', details: '3 failed attempts detected', ipAddress: '203.45.67.89' },
  { id: 6, action: 'Complaint Escalated', user: 'Staff Member', module: 'Complaints', time: '3 hours ago', status: 'warning', details: 'High priority complaint #1234', ipAddress: '192.168.1.45' },
];

const initialUsers: User[] = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh.kumar@indiapost.gov.in', role: 'System Administrator', department: 'IT', status: 'active', lastLogin: '5 minutes ago' },
  { id: 2, name: 'Priya Sharma', email: 'priya.sharma@indiapost.gov.in', role: 'Department Head', department: 'Operations', status: 'active', lastLogin: '1 hour ago' },
  { id: 3, name: 'Amit Patel', email: 'amit.patel@indiapost.gov.in', role: 'Data Officer', department: 'Analytics', status: 'active', lastLogin: '2 hours ago' },
  { id: 4, name: 'Sneha Reddy', email: 'sneha.reddy@indiapost.gov.in', role: 'Staff Member', department: 'Customer Service', status: 'inactive', lastLogin: '2 days ago' },
  { id: 5, name: 'Vikram Singh', email: 'vikram.singh@indiapost.gov.in', role: 'Department Head', department: 'Finance', status: 'active', lastLogin: '30 minutes ago' },
];

export function Governance() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showLogDetailsDialog, setShowLogDetailsDialog] = useState(false);
  const [showAllLogsDialog, setShowAllLogsDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModule, setFilterModule] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [stats, setStats] = useState({
    totalUsers: 195,
    activeSessions: 87,
    auditLogs: 2345,
    compliance: 100
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [roleFormData, setRoleFormData] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: false,
      agents: false,
      database: false,
      analytics: false,
      governance: false
    }
  });
  const [userFormData, setUserFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    status: 'active' as 'active' | 'inactive' | 'suspended'
  });

  // KPI Card Click Handlers
  const handleTotalUsersClick = () => {
    toast.info('Opening user management...');
  };

  const handleActiveSessionsClick = () => {
    toast.info('Showing active sessions...');
  };

  const handleAuditLogsClick = () => {
    setShowAllLogsDialog(true);
  };

  const handleComplianceClick = () => {
    toast.info('Opening compliance dashboard...');
  };

  // Top Action Handlers
  const handleViewAllLogs = () => {
    setShowAllLogsDialog(true);
  };

  const handleExportReport = () => {
    setShowExportDialog(true);
  };

  const handleExport = (format: string) => {
    toast.loading(`Exporting ${format} report...`, { duration: 1500 });
    setTimeout(() => {
      toast.success(`Report exported as ${format}!`);
      setShowExportDialog(false);
    }, 1500);
  };

  const handleRefreshLogs = () => {
    toast.loading('Refreshing audit logs...', { duration: 1000 });
    setTimeout(() => {
      toast.success('Logs refreshed');
    }, 1000);
  };

  // Role Management Handlers
  const handleCreateRole = () => {
    setIsEditMode(false);
    setRoleFormData({
      name: '',
      description: '',
      permissions: {
        dashboard: false,
        agents: false,
        database: false,
        analytics: false,
        governance: false
      }
    });
    setSelectedRole(null);
    setShowRoleDialog(true);
  };

  const handleEditRole = (role: Role) => {
    setIsEditMode(true);
    setSelectedRole(role);
    setRoleFormData({
      name: role.name,
      description: role.description || '',
      permissions: { ...role.permissions }
    });
    setShowRoleDialog(true);
  };

  const handleSaveRole = () => {
    if (!roleFormData.name) {
      toast.error('Please enter a role name');
      return;
    }

    if (isEditMode && selectedRole) {
      setRoles(roles.map(r => 
        r.id === selectedRole.id 
          ? { ...r, ...roleFormData }
          : r
      ));
      toast.success('Role updated successfully');
    } else {
      const newRole: Role = {
        id: roles.length + 1,
        ...roleFormData,
        users: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setRoles([...roles, newRole]);
      toast.success('Role created successfully');
    }
    setShowRoleDialog(false);
  };

  const handleDeleteRole = (roleId: number) => {
    const role = roles.find(r => r.id === roleId);
    if (role && role.users > 0) {
      toast.error(`Cannot delete role with ${role.users} assigned users`);
      return;
    }
    setRoles(roles.filter(r => r.id !== roleId));
    toast.success('Role deleted successfully');
  };

  const handleDuplicateRole = (role: Role) => {
    const newRole: Role = {
      ...role,
      id: roles.length + 1,
      name: `${role.name} (Copy)`,
      users: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRoles([...roles, newRole]);
    toast.success('Role duplicated successfully');
  };

  const handleTogglePermission = (roleId: number, permission: keyof Role['permissions']) => {
    setRoles(roles.map(role => {
      if (role.id === roleId) {
        return {
          ...role,
          permissions: {
            ...role.permissions,
            [permission]: !role.permissions[permission]
          }
        };
      }
      return role;
    }));
    toast.success('Permission updated');
  };

  // User Management Handlers
  const handleCreateUser = () => {
    setIsEditMode(false);
    setUserFormData({
      name: '',
      email: '',
      role: '',
      department: '',
      status: 'active'
    });
    setSelectedUser(null);
    setShowUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setIsEditMode(true);
    setSelectedUser(user);
    setUserFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      status: user.status
    });
    setShowUserDialog(true);
  };

  const handleSaveUser = () => {
    if (!userFormData.name || !userFormData.email) {
      toast.error('Please fill in required fields');
      return;
    }

    if (isEditMode && selectedUser) {
      setUsers(users.map(u => 
        u.id === selectedUser.id 
          ? { ...u, ...userFormData }
          : u
      ));
      toast.success('User updated successfully');
    } else {
      const newUser: User = {
        id: users.length + 1,
        ...userFormData,
        lastLogin: 'Never'
      };
      setUsers([...users, newUser]);
      setStats({ ...stats, totalUsers: stats.totalUsers + 1 });
      toast.success('User created successfully');
    }
    setShowUserDialog(false);
  };

  const handleDeleteUser = (userId: number) => {
    setUsers(users.filter(u => u.id !== userId));
    setStats({ ...stats, totalUsers: stats.totalUsers - 1 });
    toast.success('User deleted successfully');
  };

  const handleSuspendUser = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, status: 'suspended' as const } : u
    ));
    toast.success('User suspended');
  };

  const handleActivateUser = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, status: 'active' as const } : u
    ));
    toast.success('User activated');
  };

  const handleResetPassword = (user: User) => {
    toast.success(`Password reset email sent to ${user.email}`);
  };

  const handleSendInvite = (user: User) => {
    toast.success(`Invitation sent to ${user.email}`);
  };

  // Audit Log Handlers
  const handleViewLogDetails = (log: AuditLog) => {
    setSelectedLog(log);
    setShowLogDetailsDialog(true);
  };

  const handleExportLogs = () => {
    toast.loading('Exporting logs...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Logs exported successfully');
    }, 1500);
  };

  const handleClearOldLogs = () => {
    toast.success('Old logs archived');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  // Filter logs
  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = filterModule === 'all' || log.module === filterModule;
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
    return matchesSearch && matchesModule && matchesStatus;
  });

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesRole;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-[#2E7D32]/10 text-[#2E7D32]';
      case 'inactive': return 'bg-[#5C5F62]/10 text-[#5C5F62]';
      case 'suspended': return 'bg-[#D32F2F]/10 text-[#D32F2F]';
      default: return 'bg-[#1976D2]/10 text-[#1976D2]';
    }
  };

  const getLogStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return CheckCircle2;
      case 'warning': return AlertCircle;
      case 'error': return XCircle;
      default: return Info;
    }
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Governance & Access Control"
        subtitle="Manage roles, permissions, and audit system activity"
        icon={Shield}
        actions={
          <>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleRefreshLogs}
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleViewAllLogs}
            >
              <Eye className="w-4 h-4" />
              View All Logs
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleExportReport}>
                  <FileText className="w-4 h-4 mr-2" />
                  Export Report
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleExportLogs}>
                  <History className="w-4 h-4 mr-2" />
                  Export Logs
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSettings}>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleTotalUsersClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Total Users</span>
            <Users className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.totalUsers}</p>
          <p className="text-sm text-[#5C5F62]">Across {roles.length} roles</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleActiveSessionsClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Active Sessions</span>
            <Eye className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.activeSessions}</p>
          <p className="text-sm text-[#2E7D32]">Currently online</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleAuditLogsClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Audit Logs</span>
            <Clock className="w-5 h-5 text-[#1976D2]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.auditLogs.toLocaleString()}</p>
          <p className="text-sm text-[#5C5F62]">This month</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleComplianceClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Compliance</span>
            <CheckCircle className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.compliance}%</p>
          <p className="text-sm text-[#2E7D32]">All policies met</p>
        </Card>
      </div>

      {/* Tabs for Roles and Users */}
      <Tabs defaultValue="roles" className="mb-8">
        <TabsList className="mb-4">
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
        </TabsList>

        {/* Roles Tab */}
        <TabsContent value="roles">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">Roles & Permissions Matrix</h3>
              <Button 
                className="gap-2 bg-[#C21807] hover:bg-[#A11505]"
                onClick={handleCreateRole}
              >
                <Plus className="w-4 h-4" />
                Create Role
              </Button>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Users</TableHead>
                    <TableHead className="text-center">Dashboard</TableHead>
                    <TableHead className="text-center">AI Agents</TableHead>
                    <TableHead className="text-center">Database</TableHead>
                    <TableHead className="text-center">Analytics</TableHead>
                    <TableHead className="text-center">Governance</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roles.map((role) => (
                    <TableRow key={role.id} className="hover:bg-[#F5F7FA]">
                      <TableCell>
                        <div>
                          <p className="font-medium text-[#1A1A1A]">{role.name}</p>
                          {role.description && (
                            <p className="text-xs text-[#5C5F62] mt-1">{role.description}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{role.users} users</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch 
                          checked={role.permissions.dashboard}
                          onCheckedChange={() => handleTogglePermission(role.id, 'dashboard')}
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch 
                          checked={role.permissions.agents}
                          onCheckedChange={() => handleTogglePermission(role.id, 'agents')}
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch 
                          checked={role.permissions.database}
                          onCheckedChange={() => handleTogglePermission(role.id, 'database')}
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch 
                          checked={role.permissions.analytics}
                          onCheckedChange={() => handleTogglePermission(role.id, 'analytics')}
                        />
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch 
                          checked={role.permissions.governance}
                          onCheckedChange={() => handleTogglePermission(role.id, 'governance')}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditRole(role)}
                          >
                            <Edit3 className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleDuplicateRole(role)}>
                                <Copy className="w-4 h-4 mr-2" />
                                Duplicate
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.info('Exporting role...')}>
                                <Download className="w-4 h-4 mr-2" />
                                Export
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDeleteRole(role.id)}
                                className="text-red-600"
                                disabled={role.users > 0}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-medium text-[#1A1A1A]">User Management</h3>
              <div className="flex items-center gap-2">
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger className="w-48 h-9">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    {roles.map(role => (
                      <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  className="gap-2 bg-[#C21807] hover:bg-[#A11505]"
                  onClick={handleCreateUser}
                >
                  <UserPlus className="w-4 h-4" />
                  Add User
                </Button>
              </div>
            </div>
            <div className="space-y-3">
              {filteredUsers.map((user) => (
                <div 
                  key={user.id} 
                  className="p-4 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center text-white font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-[#1A1A1A]">{user.name}</p>
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-[#5C5F62]">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {user.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3" />
                            {user.role}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {user.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Last login: {user.lastLogin}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleEditUser(user)}
                      >
                        <Edit3 className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                            <Key className="w-4 h-4 mr-2" />
                            Reset Password
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleSendInvite(user)}>
                            <Send className="w-4 h-4 mr-2" />
                            Send Invite
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {user.status === 'active' ? (
                            <DropdownMenuItem onClick={() => handleSuspendUser(user.id)}>
                              <Ban className="w-4 h-4 mr-2" />
                              Suspend User
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => handleActivateUser(user.id)}>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Activate User
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Audit Logs */}
      <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[20px] font-medium text-[#1A1A1A]">Recent Activity Logs</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5C5F62]" />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-9 w-64 h-9"
              />
            </div>
            <Select value={filterModule} onValueChange={setFilterModule}>
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Module" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modules</SelectItem>
                <SelectItem value="Database Hub">Database Hub</SelectItem>
                <SelectItem value="AI Agents">AI Agents</SelectItem>
                <SelectItem value="Governance">Governance</SelectItem>
                <SelectItem value="Documents">Documents</SelectItem>
                <SelectItem value="Authentication">Authentication</SelectItem>
                <SelectItem value="Complaints">Complaints</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-3">
          {filteredLogs.slice(0, 10).map((log) => {
            const StatusIcon = getLogStatusIcon(log.status);
            return (
              <div 
                key={log.id} 
                className="flex items-center justify-between p-4 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg cursor-pointer transition-colors group"
                onClick={() => handleViewLogDetails(log)}
              >
                <div className="flex items-center gap-4 flex-1">
                  <StatusIcon className={`w-5 h-5 ${
                    log.status === 'success' ? 'text-[#2E7D32]' :
                    log.status === 'warning' ? 'text-[#FBC02D]' :
                    'text-[#D32F2F]'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1A1A1A]">{log.action}</p>
                    <div className="flex items-center gap-4 text-xs text-[#5C5F62] mt-1">
                      <span className="flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        {log.user}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Database className="w-3 h-3" />
                        {log.module}
                      </span>
                      {log.ipAddress && (
                        <>
                          <span>•</span>
                          <span>{log.ipAddress}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <StatusBadge status={log.status === 'success' ? 'success' : log.status === 'warning' ? 'warning' : 'error'} />
                  <span className="text-xs text-[#5C5F62] min-w-fit">{log.time}</span>
                  <Eye className="w-4 h-4 text-[#5C5F62] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>
        {filteredLogs.length > 10 && (
          <div className="mt-4 text-center">
            <Button variant="outline" onClick={handleViewAllLogs}>
              View All {filteredLogs.length} Logs
            </Button>
          </div>
        )}
      </Card>

      {/* Role Dialog */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{isEditMode ? 'Edit Role' : 'Create New Role'}</DialogTitle>
            <DialogDescription>
              Configure role permissions and access levels
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Role Name</Label>
              <Input
                value={roleFormData.name}
                onChange={(e) => setRoleFormData({ ...roleFormData, name: e.target.value })}
                placeholder="e.g., Department Manager"
                className="mt-2"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={roleFormData.description}
                onChange={(e) => setRoleFormData({ ...roleFormData, description: e.target.value })}
                placeholder="Brief description of this role"
                rows={2}
                className="mt-2"
              />
            </div>
            <div>
              <Label className="mb-3 block">Permissions</Label>
              <div className="space-y-3 p-4 bg-[#F5F7FA] rounded-lg">
                {Object.entries(roleFormData.permissions).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#1A1A1A] capitalize">{key}</p>
                      <p className="text-xs text-[#5C5F62]">
                        {key === 'dashboard' && 'View dashboard and reports'}
                        {key === 'agents' && 'Manage AI agents and workflows'}
                        {key === 'database' && 'Access database connections'}
                        {key === 'analytics' && 'View analytics and insights'}
                        {key === 'governance' && 'Manage roles and permissions'}
                      </p>
                    </div>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) => 
                        setRoleFormData({
                          ...roleFormData,
                          permissions: { ...roleFormData.permissions, [key]: checked }
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowRoleDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveRole}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              {isEditMode ? 'Update Role' : 'Create Role'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* User Dialog */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isEditMode ? 'Edit User' : 'Add New User'}</DialogTitle>
            <DialogDescription>
              Manage user details and access
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Full Name</Label>
              <Input
                value={userFormData.name}
                onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                placeholder="Enter full name"
                className="mt-2"
              />
            </div>
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={userFormData.email}
                onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                placeholder="user@indiapost.gov.in"
                className="mt-2"
              />
            </div>
            <div>
              <Label>Role</Label>
              <Select value={userFormData.role} onValueChange={(value) => setUserFormData({ ...userFormData, role: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => (
                    <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Department</Label>
              <Select value={userFormData.department} onValueChange={(value) => setUserFormData({ ...userFormData, department: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Analytics">Analytics</SelectItem>
                  <SelectItem value="Customer Service">Customer Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={userFormData.status} onValueChange={(value: any) => setUserFormData({ ...userFormData, status: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowUserDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveUser}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              {isEditMode ? 'Update User' : 'Add User'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Log Details Dialog */}
      <Dialog open={showLogDetailsDialog} onOpenChange={setShowLogDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Activity Log Details</DialogTitle>
            <DialogDescription>
              Complete information about this activity
            </DialogDescription>
          </DialogHeader>
          {selectedLog && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">Action</p>
                  <p className="font-medium text-[#1A1A1A]">{selectedLog.action}</p>
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">Status</p>
                  <StatusBadge status={selectedLog.status === 'success' ? 'success' : selectedLog.status === 'warning' ? 'warning' : 'error'} />
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">User</p>
                  <p className="font-medium text-[#1A1A1A]">{selectedLog.user}</p>
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">Module</p>
                  <p className="font-medium text-[#1A1A1A]">{selectedLog.module}</p>
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">Time</p>
                  <p className="font-medium text-[#1A1A1A]">{selectedLog.time}</p>
                </div>
                <div className="p-3 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-1">IP Address</p>
                  <p className="font-medium text-[#1A1A1A]">{selectedLog.ipAddress || 'N/A'}</p>
                </div>
              </div>
              {selectedLog.details && (
                <div className="p-4 bg-[#F5F7FA] rounded-lg">
                  <p className="text-xs text-[#5C5F62] mb-2">Details</p>
                  <p className="text-sm text-[#1A1A1A]">{selectedLog.details}</p>
                </div>
              )}
            </div>
          )}
          <Button onClick={() => setShowLogDetailsDialog(false)} className="w-full">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* All Logs Dialog */}
      <Dialog open={showAllLogsDialog} onOpenChange={setShowAllLogsDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>All Activity Logs</DialogTitle>
            <DialogDescription>
              Complete audit trail of system activities
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-auto max-h-[60vh] space-y-2 py-4">
            {filteredLogs.map((log) => {
              const StatusIcon = getLogStatusIcon(log.status);
              return (
                <div 
                  key={log.id} 
                  className="flex items-center justify-between p-3 bg-[#F5F7FA] hover:bg-[#E0E3E6] rounded-lg cursor-pointer transition-colors text-sm"
                  onClick={() => {
                    setShowAllLogsDialog(false);
                    handleViewLogDetails(log);
                  }}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <StatusIcon className={`w-4 h-4 ${
                      log.status === 'success' ? 'text-[#2E7D32]' :
                      log.status === 'warning' ? 'text-[#FBC02D]' :
                      'text-[#D32F2F]'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-[#1A1A1A]">{log.action}</p>
                      <p className="text-xs text-[#5C5F62]">{log.user} • {log.module}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#5C5F62]">{log.time}</span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportLogs} className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </Button>
            <Button onClick={() => setShowAllLogsDialog(false)} className="flex-1">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Export Report</DialogTitle>
            <DialogDescription>
              Choose export format and options
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Report Type</Label>
              <Select defaultValue="full">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Report</SelectItem>
                  <SelectItem value="roles">Roles & Permissions</SelectItem>
                  <SelectItem value="users">User List</SelectItem>
                  <SelectItem value="audit">Audit Logs</SelectItem>
                  <SelectItem value="compliance">Compliance Report</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Date Range</Label>
              <Select defaultValue="month">
                <SelectTrigger className="mt-2">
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
            </div>
            <div className="space-y-2">
              <Label>Export Format</Label>
              <div className="grid grid-cols-2 gap-2">
                {['PDF', 'Excel', 'CSV', 'JSON'].map((format) => (
                  <Button
                    key={format}
                    variant="outline"
                    onClick={() => handleExport(format)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {format}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowExportDialog(false)}
            className="w-full"
          >
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Governance Settings</DialogTitle>
            <DialogDescription>
              Configure access control and audit settings
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Require 2FA</Label>
                <p className="text-xs text-[#5C5F62]">Two-factor authentication</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Session Timeout</Label>
                <p className="text-xs text-[#5C5F62]">Auto logout after inactivity</p>
              </div>
              <Select defaultValue="30">
                <SelectTrigger className="w-24 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 min</SelectItem>
                  <SelectItem value="30">30 min</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Log Retention</Label>
                <p className="text-xs text-[#5C5F62]">Keep logs for</p>
              </div>
              <Select defaultValue="90">
                <SelectTrigger className="w-24 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="180">6 months</SelectItem>
                  <SelectItem value="365">1 year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-xs text-[#5C5F62]">Alert on suspicious activity</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowSettingsDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => { 
                toast.success('Settings saved'); 
                setShowSettingsDialog(false); 
              }}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Save Settings
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
