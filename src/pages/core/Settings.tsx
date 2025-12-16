import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Palette,
  Shield,
  Save
} from 'lucide-react';

export function Settings() {
  return (
    <div className="p-8 bg-[#F5F7FA] min-h-screen">
      <PageHeader
        title="Settings & Preferences"
        subtitle="Manage your account, notifications, and system preferences"
        icon={SettingsIcon}
        actions={
          <Button className="gap-2 bg-[#C21807] hover:bg-[#A11505]">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        }
      />

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-6">Profile Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="fullName" className="text-sm text-[#1A1A1A] mb-2 block">Full Name</Label>
                <Input id="fullName" defaultValue="Admin User" />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm text-[#1A1A1A] mb-2 block">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@indiapost.gov.in" />
              </div>
              <div>
                <Label htmlFor="role" className="text-sm text-[#1A1A1A] mb-2 block">Role</Label>
                <Input id="role" defaultValue="System Administrator" disabled />
              </div>
              <div>
                <Label htmlFor="department" className="text-sm text-[#1A1A1A] mb-2 block">Department</Label>
                <Input id="department" defaultValue="IT Operations" />
              </div>
              <div>
                <Label htmlFor="phone" className="text-sm text-[#1A1A1A] mb-2 block">Phone Number</Label>
                <Input id="phone" type="tel" defaultValue="+91 98765 43210" />
              </div>
              <div>
                <Label htmlFor="employeeId" className="text-sm text-[#1A1A1A] mb-2 block">Employee ID</Label>
                <Input id="employeeId" defaultValue="IP2024-ADM-001" disabled />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-6">Notification Preferences</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">Email Notifications</p>
                  <p className="text-sm text-[#5C5F62]">Receive email alerts for important updates</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">Fraud Alerts</p>
                  <p className="text-sm text-[#5C5F62]">Instant notifications for fraud detection</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">Complaint Updates</p>
                  <p className="text-sm text-[#5C5F62]">Get notified when complaints are resolved</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">AI Agent Status</p>
                  <p className="text-sm text-[#5C5F62]">Updates on AI agent deployment and performance</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">Database Sync Notifications</p>
                  <p className="text-sm text-[#5C5F62]">Alerts for database connection issues</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-6">Appearance Settings</h3>
            <div className="space-y-6">
              <div>
                <Label className="text-sm text-[#1A1A1A] mb-3 block">Language</Label>
                <select className="w-full px-4 py-2 border border-[#E0E3E6] rounded-lg text-[#1A1A1A]">
                  <option>English</option>
                  <option>हिन्दी (Hindi)</option>
                  <option>বাংলা (Bengali)</option>
                  <option>தமிழ் (Tamil)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">Compact Mode</p>
                  <p className="text-sm text-[#5C5F62]">Reduce spacing for more content</p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                <div>
                  <p className="font-medium text-[#1A1A1A]">High Contrast</p>
                  <p className="text-sm text-[#5C5F62]">Increase contrast for better visibility</p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <h3 className="text-[20px] font-medium text-[#1A1A1A] mb-6">Security Settings</h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="currentPassword" className="text-sm text-[#1A1A1A] mb-2 block">Current Password</Label>
                <Input id="currentPassword" type="password" placeholder="Enter current password" />
              </div>

              <div>
                <Label htmlFor="newPassword" className="text-sm text-[#1A1A1A] mb-2 block">New Password</Label>
                <Input id="newPassword" type="password" placeholder="Enter new password" />
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-sm text-[#1A1A1A] mb-2 block">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
              </div>

              <div className="pt-4 border-t border-[#E0E3E6]">
                <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg mb-4">
                  <div>
                    <p className="font-medium text-[#1A1A1A]">Two-Factor Authentication</p>
                    <p className="text-sm text-[#5C5F62]">Add an extra layer of security</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F5F7FA] rounded-lg">
                  <div>
                    <p className="font-medium text-[#1A1A1A]">Session Timeout</p>
                    <p className="text-sm text-[#5C5F62]">Auto-logout after 30 minutes of inactivity</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
