import React, { useState } from 'react';
import { Search, Plus, Key, ChevronDown, Shield, Database, Cloud, Zap, Mail, MessageSquare, CreditCard, Users, BarChart3, Code, Lock, Package, Settings, Filter, Edit2, Trash2, RefreshCw, Copy, Download, Upload, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../components/ui/alert-dialog';
import { toast } from 'sonner';
import { credentialDefinitions, credentialCategories, CredentialDefinition } from '../../utils/credentialDefinitions';
import { createSlackOAuthCredential, SlackOAuthCredentialRequest } from '../../api/services/credential/slackapi';
import { createMondayOAuthCredential, MondayOAuthCredentialRequest } from '../../api/services/credential/mondayoauth';

interface SavedCredential {
  id: string;
  name: string;
  type: string;
  definition: CredentialDefinition;
  createdAt: string;
  lastUsed?: string;
  status: 'active' | 'expired' | 'error';
}

export default function Integrations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedCredentialType, setSelectedCredentialType] = useState<CredentialDefinition | null>(null);
  const [editingCredential, setEditingCredential] = useState<SavedCredential | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [credentialToDelete, setCredentialToDelete] = useState<SavedCredential | null>(null);
  const [testingCredentialId, setTestingCredentialId] = useState<string | null>(null);
  
  // Saved credentials with state management
  const [savedCredentials, setSavedCredentials] = useState<SavedCredential[]>([
    {
      id: '1',
      name: 'Production Gmail',
      type: 'gmail-oauth2',
      definition: credentialDefinitions.find(c => c.id === 'gmail-oauth2')!,
      createdAt: '2024-01-15',
      lastUsed: '2024-01-16',
      status: 'active'
    },
    {
      id: '2',
      name: 'Main Database',
      type: 'postgres',
      definition: credentialDefinitions.find(c => c.id === 'postgres')!,
      createdAt: '2024-01-10',
      lastUsed: '2024-01-16',
      status: 'active'
    },
    {
      id: '3',
      name: 'OpenAI GPT-4',
      type: 'openai',
      definition: credentialDefinitions.find(c => c.id === 'openai')!,
      createdAt: '2024-01-12',
      lastUsed: '2024-01-16',
      status: 'active'
    },
  ]);

  // Add new credential
  const handleAddCredential = (credentialData: { name: string; type: string; data: Record<string, any> }) => {
    const definition = credentialDefinitions.find(c => c.id === credentialData.type);
    if (!definition) return;

    const newCredential: SavedCredential = {
      id: Date.now().toString(),
      name: credentialData.name,
      type: credentialData.type,
      definition: definition,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active'
    };

    setSavedCredentials(prev => [...prev, newCredential]);
    toast.success('Credential created successfully', {
      description: `${credentialData.name} has been added to your credentials.`
    });
  };

  // Update existing credential
  const handleUpdateCredential = (credentialData: { id: string; name: string; data: Record<string, any> }) => {
    setSavedCredentials(prev => prev.map(cred => 
      cred.id === credentialData.id 
        ? { ...cred, name: credentialData.name }
        : cred
    ));
    toast.success('Credential updated successfully', {
      description: `${credentialData.name} has been updated.`
    });
  };

  // Delete credential
  const handleDeleteCredential = (credential: SavedCredential) => {
    setCredentialToDelete(credential);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteCredential = () => {
    if (!credentialToDelete) return;

    setSavedCredentials(prev => prev.filter(cred => cred.id !== credentialToDelete.id));
    toast.success('Credential deleted', {
      description: `${credentialToDelete.name} has been removed.`
    });
    setDeleteDialogOpen(false);
    setCredentialToDelete(null);
  };

  // Test connection
  const handleTestConnection = async (credential: SavedCredential) => {
    setTestingCredentialId(credential.id);
    
    toast.info('Testing connection...', {
      description: `Validating ${credential.name}`
    });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Random success/failure for demo
    const isSuccess = Math.random() > 0.3;
    
    if (isSuccess) {
      setSavedCredentials(prev => prev.map(cred => 
        cred.id === credential.id 
          ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
          : cred
      ));
      toast.success('Connection successful', {
        description: `${credential.name} is working correctly.`
      });
    } else {
      setSavedCredentials(prev => prev.map(cred => 
        cred.id === credential.id 
          ? { ...cred, status: 'error' }
          : cred
      ));
      toast.error('Connection failed', {
        description: `Failed to connect to ${credential.name}. Please check your credentials.`
      });
    }
    
    setTestingCredentialId(null);
  };

  // Duplicate credential
  const handleDuplicateCredential = (credential: SavedCredential) => {
    const newCredential: SavedCredential = {
      ...credential,
      id: Date.now().toString(),
      name: `${credential.name} (Copy)`,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: undefined,
      status: 'active'
    };

    setSavedCredentials(prev => [...prev, newCredential]);
    toast.success('Credential duplicated', {
      description: `Created a copy of ${credential.name}.`
    });
  };

  // Edit credential
  const handleEditCredential = (credential: SavedCredential) => {
    setEditingCredential(credential);
    setSelectedCredentialType(credential.definition);
    setCreateDialogOpen(true);
  };

  // Export credentials
  const handleExportCredentials = () => {
    const dataStr = JSON.stringify(savedCredentials, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `credentials-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Credentials exported', {
      description: 'Your credentials have been exported to a JSON file.'
    });
  };

  // Import credentials
  const handleImportCredentials = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setSavedCredentials(prev => [...prev, ...imported]);
        toast.success('Credentials imported', {
          description: `Imported ${imported.length} credential(s).`
        });
      } catch (error) {
        toast.error('Import failed', {
          description: 'Invalid JSON file format.'
        });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  // Refresh all credentials
  const handleRefreshAll = async () => {
    toast.info('Refreshing credentials...', {
      description: 'Testing all credential connections.'
    });

    let tested = 0;
    for (const credential of savedCredentials) {
      setTestingCredentialId(credential.id);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const isSuccess = Math.random() > 0.3;
      setSavedCredentials(prev => prev.map(cred => 
        cred.id === credential.id 
          ? { ...cred, status: isSuccess ? 'active' : 'error', lastUsed: isSuccess ? new Date().toISOString().split('T')[0] : cred.lastUsed }
          : cred
      ));
      
      tested++;
    }

    setTestingCredentialId(null);
    toast.success('Refresh complete', {
      description: `Tested ${tested} credential(s).`
    });
  };

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      'AI & ML': <Zap className="w-4 h-4" />,
      'Authentication': <Lock className="w-4 h-4" />,
      'Cloud Services': <Cloud className="w-4 h-4" />,
      'Cloud Storage': <Database className="w-4 h-4" />,
      'Communication': <Mail className="w-4 h-4" />,
      'CRM': <Users className="w-4 h-4" />,
      'Customer Support': <MessageSquare className="w-4 h-4" />,
      'Database': <Database className="w-4 h-4" />,
      'Development': <Code className="w-4 h-4" />,
      'E-commerce': <CreditCard className="w-4 h-4" />,
      'Marketing': <BarChart3 className="w-4 h-4" />,
      'Payment': <CreditCard className="w-4 h-4" />,
      'Productivity': <Package className="w-4 h-4" />,
    };
    return iconMap[category] || <Settings className="w-4 h-4" />;
  };

  const getAuthTypeBadgeColor = (authType: string) => {
    const colorMap: Record<string, string> = {
      'OAuth2': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'API Key': 'bg-green-500/10 text-green-600 border-green-500/20',
      'Basic Auth': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      'Bearer Token': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      'JWT': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      'Database': 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20',
      'SSH': 'bg-pink-500/10 text-pink-600 border-pink-500/20',
      'Custom': 'bg-gray-500/10 text-gray-600 border-gray-500/20',
    };
    return colorMap[authType] || colorMap['Custom'];
  };

  const filteredCredentials = credentialDefinitions.filter(cred => {
    const matchesSearch = cred.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cred.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || cred.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C21807] to-[#8B1505] flex items-center justify-center shadow-lg">
                  <Key className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-gray-900">Integrations & Credentials</h1>
                  <p className="text-gray-600 mt-1">Manage API credentials and external service connections</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleRefreshAll}
                disabled={savedCredentials.length === 0}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh All
              </Button>
              <Button
                variant="outline"
                onClick={handleExportCredentials}
                disabled={savedCredentials.length === 0}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById('import-file')?.click()}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <input
                id="import-file"
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportCredentials}
              />
              <Dialog open={createDialogOpen} onOpenChange={(open) => {
                setCreateDialogOpen(open);
                if (!open) {
                  setSelectedCredentialType(null);
                  setEditingCredential(null);
                }
              }}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-[#C21807] to-[#8B1505] hover:from-[#A01406] hover:to-[#6B1004] text-white shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    New Credential
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingCredential ? 'Edit Credential' : 'Create New Credential'}</DialogTitle>
                    <DialogDescription>
                      {editingCredential ? 'Update your credential configuration' : 'Select a service to configure its credentials'}
                    </DialogDescription>
                  </DialogHeader>
                  
                  {!selectedCredentialType ? (
                    <div className="space-y-4 py-4">
                      {/* Search within dialog */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search credentials..."
                          className="pl-9"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>

                      {/* Credential type selection */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
                        {filteredCredentials.map((cred) => (
                          <button
                            key={cred.id}
                            onClick={() => setSelectedCredentialType(cred)}
                            className="p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all text-left group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors">
                                {getCategoryIcon(cred.category)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-gray-900 group-hover:text-[#C21807] transition-colors truncate">
                                  {cred.name}
                                </h4>
                                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                                  {cred.description}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="outline" className={getAuthTypeBadgeColor(cred.authType)}>
                                    {cred.authType}
                                  </Badge>
                                  <span className="text-xs text-gray-500">{cred.category}</span>
                                </div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <CredentialForm
                      credential={selectedCredentialType}
                      editingCredential={editingCredential}
                      onBack={() => {
                        setSelectedCredentialType(null);
                        setEditingCredential(null);
                      }}
                      onSave={(data) => {
                        if (editingCredential) {
                          handleUpdateCredential({ ...data, id: editingCredential.id });
                        } else {
                          handleAddCredential(data);
                        }
                        setSelectedCredentialType(null);
                        setEditingCredential(null);
                        setCreateDialogOpen(false);
                      }}
                    />
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm">Total Credentials</p>
                  <p className="text-blue-900 mt-1">{savedCredentials.length}</p>
                </div>
                <Key className="w-8 h-8 text-blue-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Active</p>
                  <p className="text-green-900 mt-1">{savedCredentials.filter(c => c.status === 'active').length}</p>
                </div>
                <Shield className="w-8 h-8 text-green-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-600 text-sm">Available Services</p>
                  <p className="text-purple-900 mt-1">{credentialDefinitions.length}</p>
                </div>
                <Cloud className="w-8 h-8 text-purple-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-600 text-sm">Categories</p>
                  <p className="text-orange-900 mt-1">{credentialCategories.length - 1}</p>
                </div>
                <Package className="w-8 h-8 text-orange-500/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="space-y-6">
            {/* Saved Credentials Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-4">My Credentials ({savedCredentials.length})</h2>
              
              {savedCredentials.length === 0 ? (
                <div className="text-center py-12">
                  <Key className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No credentials yet. Click "New Credential" to add one.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedCredentials.map((cred) => (
                    <div
                      key={cred.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors">
                          {getCategoryIcon(cred.definition.category)}
                        </div>
                        <div>
                          <h4 className="text-gray-900">{cred.name}</h4>
                          <p className="text-gray-600 text-sm mt-1">{cred.definition.name}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <Badge variant="outline" className={getAuthTypeBadgeColor(cred.definition.authType)}>
                              {cred.definition.authType}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              Last used: {cred.lastUsed || 'Never'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={
                          cred.status === 'active' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                          cred.status === 'expired' ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' :
                          'bg-red-500/10 text-red-600 border-red-500/20'
                        }>
                          {cred.status}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleTestConnection(cred)}
                          disabled={testingCredentialId === cred.id}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          {testingCredentialId === cred.id ? (
                            <><RefreshCw className="w-3 h-3 mr-1 animate-spin" /> Testing</>
                          ) : (
                            <><CheckCircle className="w-3 h-3 mr-1" /> Test</>
                          )}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDuplicateCredential(cred)}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          <Copy className="w-3 h-3 mr-1" /> Duplicate
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditCredential(cred)}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          <Edit2 className="w-3 h-3 mr-1" /> Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDeleteCredential(cred)}
                          className="text-red-600 hover:text-red-700 hover:border-red-600">
                          <Trash2 className="w-3 h-3 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Browse All Credentials */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-gray-900">Available Integrations ({filteredCredentials.length})</h2>
                
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search integrations..."
                      className="pl-9 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {credentialCategories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCredentials.map((cred) => (
                  <div
                    key={cred.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors flex-shrink-0">
                        {getCategoryIcon(cred.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-gray-900 group-hover:text-[#C21807] transition-colors truncate">
                          {cred.name}
                        </h4>
                        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                          {cred.description}
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <Badge variant="outline" className={getAuthTypeBadgeColor(cred.authType)}>
                            {cred.authType}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4 group-hover:bg-[#C21807] group-hover:text-white group-hover:border-[#C21807] transition-colors"
                      onClick={() => {
                        setSelectedCredentialType(cred);
                        setCreateDialogOpen(true);
                      }}
                    >
                      Configure
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Credential</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{credentialToDelete?.name}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDeleteCredential}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}

// Credential Form Component
function CredentialForm({ 
  credential, 
  editingCredential,
  onBack, 
  onSave 
}: { 
  credential: CredentialDefinition;
  editingCredential?: SavedCredential | null;
  onBack: () => void; 
  onSave: (data: { name: string; type: string; data: Record<string, any> }) => void; 
}) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [credentialName, setCredentialName] = useState(editingCredential?.name || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    // Clear error when user starts typing
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!credentialName.trim()) {
      newErrors.name = 'Credential name is required';
    }

    credential.fields.forEach(field => {
      if (field.required && !formData[field.key]) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // If this is Monday.com OAuth2, persist the credential via backend API
    if (credential.id === 'monday-oauth2') {
      const payload: MondayOAuthCredentialRequest = {
        credential_name: credentialName,
        client_id: formData.clientId,
        client_secret: formData.clientSecret,
        oauth_scopes: formData.scope || '',
        redirect_url: formData.redirectUri || '',
        provider: 'monday-oauth2',
      };

      try {
        await createMondayOAuthCredential(payload);
        toast.success('Monday.com OAuth2 credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Monday.com OAuth2 credential to backend');
        return;
      }
    }

    // If this is Slack OAuth2, also persist the credential via backend API
    if (credential.id === 'slack-oauth2') {
      const payload: SlackOAuthCredentialRequest = {
        credential_name: credentialName,
        client_id: formData.clientId,
        client_secret: formData.clientSecret,
        oauth_scopes: formData.scope,
        redirect_url: formData.redirectUri,
        provider: 'slack-oauth2',
      };

      try {
        await createSlackOAuthCredential(payload);
        toast.success('Slack OAuth2 credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Slack OAuth2 credential to backend');
        return;
      }
    }

    onSave({
      name: credentialName,
      type: credential.id,
      data: formData,
    });
  };

  const handleTestConnection = () => {
    toast.info('Testing connection...', {
      description: 'Validating your credentials'
    });

    setTimeout(() => {
      const isSuccess = Math.random() > 0.3;
      if (isSuccess) {
        toast.success('Connection successful', {
          description: 'Your credentials are valid'
        });
      } else {
        toast.error('Connection failed', {
          description: 'Please check your credentials'
        });
      }
    }, 1500);
  };

  return (
    <div className="space-y-6 py-4">
      <Button variant="ghost" onClick={onBack} className="mb-4">
        ← Back to integrations
      </Button>

      {/* Credential Info */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm">
            <Key className="w-6 h-6 text-[#C21807]" />
          </div>
          <div className="flex-1">
            <h3 className="text-gray-900">{credential.name}</h3>
            <p className="text-gray-600 text-sm mt-1">{credential.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {credential.authType}
              </Badge>
              <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/20">
                {credential.category}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Credential Name */}
      <div className="space-y-2">
        <label className="text-sm text-gray-700">
          Credential Name <span className="text-red-500">*</span>
        </label>
        <Input
          placeholder="e.g., Production Gmail Account"
          value={credentialName}
          onChange={(e) => {
            setCredentialName(e.target.value);
            if (errors.name) {
              setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors.name;
                return newErrors;
              });
            }
          }}
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
        <p className="text-xs text-gray-500">Give this credential a memorable name</p>
      </div>

      {/* Dynamic Form Fields */}
      <div className="space-y-4 border-t border-gray-200 pt-6">
        <h4 className="text-gray-900">Configuration</h4>
        
        {credential.fields.map((field) => (
          <div key={field.key} className="space-y-2">
            <label className="text-sm text-gray-700">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            
            {field.type === 'textarea' ? (
              <textarea
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#C21807] focus:border-transparent resize-none ${errors[field.key] ? 'border-red-500' : 'border-gray-300'}`}
                rows={4}
                placeholder={field.placeholder}
                value={formData[field.key] || field.default || ''}
                onChange={(e) => handleFieldChange(field.key, e.target.value)}
                disabled={field.readonly}
              />
            ) : field.type === 'boolean' ? (
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData[field.key] ?? field.default ?? false}
                  onChange={(e) => handleFieldChange(field.key, e.target.checked)}
                  className="w-4 h-4 text-[#C21807] border-gray-300 rounded focus:ring-[#C21807]"
                />
                <span className="text-sm text-gray-600">{field.description || 'Enable this option'}</span>
              </div>
            ) : field.type === 'select' && field.options ? (
              <Select
                value={formData[field.key] || field.default}
                onValueChange={(value) => handleFieldChange(field.key, value)}
              >
                <SelectTrigger className={errors[field.key] ? 'border-red-500' : ''}>
                  <SelectValue placeholder={field.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {field.options.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                type={field.type === 'password' ? 'password' : field.type === 'number' ? 'number' : 'text'}
                placeholder={field.placeholder}
                value={formData[field.key] || field.default || ''}
                onChange={(e) => handleFieldChange(field.key, field.type === 'number' ? Number(e.target.value) : e.target.value)}
                disabled={field.readonly}
                className={errors[field.key] ? 'border-red-500' : ''}
              />
            )}
            
            {errors[field.key] && <p className="text-xs text-red-500">{errors[field.key]}</p>}
            {field.description && !field.type.includes('boolean') && !errors[field.key] && (
              <p className="text-xs text-gray-500">{field.description}</p>
            )}
          </div>
        ))}
      </div>

      {/* Documentation Link */}
      {credential.docsUrl && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-900 text-sm">
            📚 Need help? Check the{' '}
            <a
              href={credential.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              official documentation
            </a>
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          variant="outline"
          onClick={handleTestConnection}
          className="flex-1 border-blue-500 text-blue-600 hover:bg-blue-50"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Test Connection
        </Button>
        <Button
          onClick={handleSave}
          disabled={!credentialName.trim()}
          className="flex-1 bg-gradient-to-r from-[#C21807] to-[#8B1505] hover:from-[#A01406] hover:to-[#6B1004] text-white"
        >
          {editingCredential ? 'Update Credential' : 'Save Credential'}
        </Button>
      </div>
    </div>
  );
}
