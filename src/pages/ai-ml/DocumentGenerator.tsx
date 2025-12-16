import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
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
  FileText, 
  Download, 
  Share2, 
  RefreshCw,
  FileSignature,
  FilePlus,
  FileCheck,
  Plus,
  Copy,
  Edit3,
  Eye,
  Printer,
  Mail,
  History,
  Settings,
  Search,
  Filter,
  Bookmark,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  Upload,
  Trash2,
  MoreVertical,
  Save,
  FileCode,
  FileType,
  FileOutput,
  Zap,
  TrendingUp,
  Users,
  Building2,
  Calendar
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';

interface Template {
  id: number;
  name: string;
  category: string;
  icon: any;
  description?: string;
  estimatedTime?: string;
  usageCount?: number;
  isFavorite?: boolean;
}

const initialTemplates: Template[] = [
  { 
    id: 1, 
    name: 'RFP - Request for Proposal', 
    category: 'Procurement', 
    icon: FileSignature,
    description: 'Standard RFP template for vendor procurement',
    estimatedTime: '2-3 mins',
    usageCount: 245,
    isFavorite: false
  },
  { 
    id: 2, 
    name: 'RTI - Right to Information', 
    category: 'Legal', 
    icon: FileCheck,
    description: 'RTI response template as per RTI Act 2005',
    estimatedTime: '1-2 mins',
    usageCount: 432,
    isFavorite: true
  },
  { 
    id: 3, 
    name: 'Legal Notice', 
    category: 'Legal', 
    icon: FileText,
    description: 'Official legal notice template',
    estimatedTime: '3-4 mins',
    usageCount: 156,
    isFavorite: false
  },
  { 
    id: 4, 
    name: 'Tender Document', 
    category: 'Procurement', 
    icon: FilePlus,
    description: 'Government tender document format',
    estimatedTime: '5-6 mins',
    usageCount: 189,
    isFavorite: true
  },
  { 
    id: 5, 
    name: 'Audit Report', 
    category: 'Compliance', 
    icon: FileCheck,
    description: 'Internal audit report template',
    estimatedTime: '4-5 mins',
    usageCount: 324,
    isFavorite: false
  },
  { 
    id: 6, 
    name: 'Service Agreement', 
    category: 'Contracts', 
    icon: FileSignature,
    description: 'Standard service agreement format',
    estimatedTime: '3-4 mins',
    usageCount: 278,
    isFavorite: false
  },
];

export function DocumentGenerator() {
  const [templates, setTemplates] = useState<Template[]>(initialTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [generated, setGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [formData, setFormData] = useState({
    subject: '',
    caseId: '',
    department: '',
    keywords: '',
  });
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [showHistoryDialog, setShowHistoryDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [savedDocuments, setSavedDocuments] = useState<any[]>([]);
  const [documentVersion, setDocumentVersion] = useState(1);
  const documentRef = useRef<HTMLDivElement>(null);
  const [stats, setStats] = useState({
    documentsGenerated: 1234,
    averageTime: 2.4,
    templatesUsed: 6,
    successRate: 98.5
  });

  const selectedTemplateData = templates.find(t => t.id === selectedTemplate);

  const handleGenerate = () => {
    if (!formData.subject || !formData.caseId) {
      toast.error('Please fill in Subject and Case ID');
      return;
    }

    setIsGenerating(true);
    setGenerationProgress(0);
    toast.loading('Generating document...', { duration: 3000 });

    // Simulate progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setIsGenerating(false);
      setGenerated(true);
      setGenerationProgress(100);
      setStats({ ...stats, documentsGenerated: stats.documentsGenerated + 1 });
      toast.success('Document generated successfully!');
    }, 2500);
  };

  const handleRegenerate = () => {
    setGenerated(false);
    setDocumentVersion(documentVersion + 1);
    toast.info('Ready to regenerate document');
    setTimeout(() => handleGenerate(), 500);
  };

  const handleDownload = () => {
    const formats = ['PDF', 'DOCX', 'TXT'];
    toast.success('Preparing download...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Document downloaded successfully!');
    }, 1500);
  };

  const handleShare = () => {
    setShowShareDialog(true);
  };

  const handleShareConfirm = (method: string) => {
    toast.success(`Sharing document via ${method}...`);
    setShowShareDialog(false);
  };

  const handlePrint = () => {
    if (documentRef.current) {
      window.print();
      toast.success('Opening print dialog...');
    }
  };

  const handleEmail = () => {
    toast.loading('Opening email client...', { duration: 1000 });
    setTimeout(() => {
      toast.success('Email draft created with document attachment');
    }, 1000);
  };

  const handleCopy = () => {
    if (documentRef.current) {
      const textArea = document.createElement('textarea');
      textArea.value = documentRef.current.innerText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        toast.success('Document text copied to clipboard');
      } catch (err) {
        toast.error('Failed to copy document');
      }
      document.body.removeChild(textArea);
    }
  };

  const handleEdit = () => {
    toast.info('Opening document editor...');
  };

  const handleSave = () => {
    const savedDoc = {
      id: Date.now(),
      template: selectedTemplateData?.name,
      subject: formData.subject,
      caseId: formData.caseId,
      date: new Date().toLocaleString(),
      version: documentVersion
    };
    setSavedDocuments([savedDoc, ...savedDocuments]);
    toast.success('Document saved to history');
  };

  const handleTemplateClick = (templateId: number) => {
    setSelectedTemplate(templateId);
    const template = templates.find(t => t.id === templateId);
    toast.success(`Template "${template?.name}" selected`);
  };

  const handleToggleFavorite = (templateId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setTemplates(templates.map(t => 
      t.id === templateId ? { ...t, isFavorite: !t.isFavorite } : t
    ));
    const template = templates.find(t => t.id === templateId);
    toast.success(template?.isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleViewHistory = () => {
    setShowHistoryDialog(true);
  };

  const handleSettings = () => {
    setShowSettingsDialog(true);
  };

  const handleAddTemplate = () => {
    setShowTemplateDialog(true);
  };

  const handleSearchTemplates = (query: string) => {
    setSearchQuery(query);
  };

  const handleClearForm = () => {
    setFormData({
      subject: '',
      caseId: '',
      department: '',
      keywords: '',
    });
    toast.success('Form cleared');
  };

  const handlePreview = () => {
    toast.info('Preview mode activated');
  };

  const handleTemplateInfo = (template: Template) => {
    toast.info(`${template.name} - Used ${template.usageCount} times`);
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterCategory === 'all' || template.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const categories = ['all', ...Array.from(new Set(templates.map(t => t.category)))];

  // Stats click handlers
  const handleDocumentsGeneratedClick = () => {
    toast.info('Showing detailed document generation analytics...');
  };

  const handleAverageTimeClick = () => {
    toast.info('Showing time efficiency metrics...');
  };

  const handleTemplatesUsedClick = () => {
    toast.info('Showing template usage breakdown...');
  };

  const handleSuccessRateClick = () => {
    toast.info('Showing success rate analytics...');
  };

  return (
    <div className="p-8 bg-[#F4F6FA] min-h-screen">
      <PageHeader
        title="Document Generator Agent"
        subtitle="AI-powered official document creation with government templates"
        icon={FileText}
        actions={
          <>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleViewHistory}
            >
              <History className="w-4 h-4" />
              History
            </Button>
            {generated && (
              <>
                <Button 
                  variant="outline" 
                  className="gap-2"
                  onClick={handleRegenerate}
                >
                  <RefreshCw className="w-4 h-4" />
                  Regenerate
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Share2 className="w-4 h-4" />
                      Share
                      <MoreVertical className="w-3 h-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={handleEmail}>
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleCopy}>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Text
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setShowShareDialog(true)}>
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Link
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handlePrint}>
                      <Printer className="w-4 h-4 mr-2" />
                      Print
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="gap-2 bg-[#C21807] hover:bg-[#A11505]">
                      <Download className="w-4 h-4" />
                      Download
                      <MoreVertical className="w-3 h-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => { handleDownload(); toast.info('Downloading as PDF...'); }}>
                      <FileType className="w-4 h-4 mr-2" />
                      Download as PDF
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => { handleDownload(); toast.info('Downloading as DOCX...'); }}>
                      <FileCode className="w-4 h-4 mr-2" />
                      Download as DOCX
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => { handleDownload(); toast.info('Downloading as TXT...'); }}>
                      <FileOutput className="w-4 h-4 mr-2" />
                      Download as TXT
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
          </>
        }
      />

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleDocumentsGeneratedClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Documents Generated</span>
            <FileText className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.documentsGenerated.toLocaleString()}</p>
          <p className="text-sm text-[#5C5F62]">This month</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleAverageTimeClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Avg Generation Time</span>
            <Clock className="w-5 h-5 text-[#1976D2]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.averageTime}s</p>
          <p className="text-sm text-[#2E7D32]">-20% faster</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleTemplatesUsedClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Templates Available</span>
            <FileSignature className="w-5 h-5 text-[#F5C518]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.templatesUsed}</p>
          <p className="text-sm text-[#5C5F62]">Active templates</p>
        </Card>

        <Card 
          className="p-6 bg-white rounded-xl shadow-sm border-none cursor-pointer hover:shadow-lg transition-shadow"
          onClick={handleSuccessRateClick}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Success Rate</span>
            <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">{stats.successRate}%</p>
          <p className="text-sm text-[#2E7D32]">High quality</p>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Template Selection & Form */}
        <div className="col-span-4 space-y-6">
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-semibold text-[#1A1A1A]">Templates</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={handleAddTemplate}
                  title="Add custom template"
                >
                  <Plus className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={handleSettings}
                  title="Settings"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="space-y-2 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5C5F62]" />
                <Input
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => handleSearchTemplates(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              {filteredTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <button
                    key={template.id}
                    onClick={() => handleTemplateClick(template.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all group ${
                      selectedTemplate === template.id
                        ? 'bg-gradient-to-r from-[#C21807] to-[#F5C518] text-white'
                        : 'bg-[#F5F7FA] hover:bg-[#E0E3E6] text-[#1A1A1A]'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">{template.name}</p>
                        {template.isFavorite && (
                          <Star className={`w-3 h-3 flex-shrink-0 ${
                            selectedTemplate === template.id ? 'text-white' : 'text-[#F5C518]'
                          } fill-current`} />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className={`text-xs ${
                          selectedTemplate === template.id ? 'text-white/80' : 'text-[#5C5F62]'
                        }`}>
                          {template.category}
                        </p>
                        {template.estimatedTime && (
                          <>
                            <span className={`text-xs ${
                              selectedTemplate === template.id ? 'text-white/60' : 'text-[#A0A3A6]'
                            }`}>•</span>
                            <p className={`text-xs ${
                              selectedTemplate === template.id ? 'text-white/80' : 'text-[#5C5F62]'
                            }`}>
                              {template.estimatedTime}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`h-8 w-8 p-0 opacity-0 group-hover:opacity-100 ${
                        selectedTemplate === template.id ? 'text-white hover:bg-white/20' : ''
                      }`}
                      onClick={(e) => handleToggleFavorite(template.id, e)}
                      title={template.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Star className={`w-4 h-4 ${template.isFavorite ? 'fill-current' : ''}`} />
                    </Button>
                  </button>
                );
              })}
            </div>
          </Card>

          {selectedTemplate && (
            <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[16px] font-semibold text-[#1A1A1A]">Document Details</h3>
                {Object.values(formData).some(v => v) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearForm}
                    className="text-xs text-[#C21807] hover:text-[#A11505]"
                  >
                    Clear
                  </Button>
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="subject" className="text-sm text-[#1A1A1A] mb-2 block">
                    Subject <span className="text-[#C21807]">*</span>
                  </Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Enter document subject"
                    className="w-full"
                  />
                </div>
                
                <div>
                  <Label htmlFor="caseId" className="text-sm text-[#1A1A1A] mb-2 block">
                    Case/Reference ID <span className="text-[#C21807]">*</span>
                  </Label>
                  <Input
                    id="caseId"
                    value={formData.caseId}
                    onChange={(e) => setFormData({ ...formData, caseId: e.target.value })}
                    placeholder="e.g., IP2024-001"
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="department" className="text-sm text-[#1A1A1A] mb-2 block">Department</Label>
                  <Select value={formData.department} onValueChange={(v) => setFormData({ ...formData, department: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mail Operations">Mail Operations</SelectItem>
                      <SelectItem value="Banking Services">Banking Services</SelectItem>
                      <SelectItem value="Logistics">Logistics</SelectItem>
                      <SelectItem value="HR & Admin">HR & Admin</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="IT Department">IT Department</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="keywords" className="text-sm text-[#1A1A1A] mb-2 block">Keywords/Context</Label>
                  <Textarea
                    id="keywords"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                    placeholder="Enter key points to include"
                    rows={4}
                    className="w-full"
                  />
                </div>

                {isGenerating && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5C5F62]">Generating...</span>
                      <span className="text-[#1A1A1A] font-medium">{generationProgress}%</span>
                    </div>
                    <Progress value={generationProgress} className="h-2" />
                  </div>
                )}

                <Button 
                  onClick={handleGenerate}
                  className="w-full bg-[#C21807] hover:bg-[#A11505]"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Document
                    </>
                  )}
                </Button>

                {generated && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={handleSave}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={handleEdit}
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Template Info Card */}
          {selectedTemplateData && (
            <Card className="p-4 bg-gradient-to-br from-[#C21807]/10 to-[#F5C518]/10 rounded-xl shadow-sm border-none">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#C21807]" />
                <h4 className="text-sm font-semibold text-[#1A1A1A]">Template Info</h4>
              </div>
              <p className="text-xs text-[#5C5F62] mb-2">{selectedTemplateData.description}</p>
              <div className="flex items-center gap-3 text-xs text-[#5C5F62]">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {selectedTemplateData.usageCount} uses
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {selectedTemplateData.estimatedTime}
                </span>
              </div>
            </Card>
          )}
        </div>

        {/* Document Preview */}
        <Card className="col-span-8 p-8 bg-white rounded-xl shadow-sm border-none">
          {generated ? (
            <>
              {/* Document Actions Bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E0E3E6]">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-[#2E7D32] text-[#2E7D32]">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Generated
                  </Badge>
                  <Badge variant="outline">
                    Version {documentVersion}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePreview}
                    title="Preview mode"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleEdit}
                    title="Edit document"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    title="Copy text"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePrint}
                    title="Print document"
                  >
                    <Printer className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div ref={documentRef} className="prose max-w-none">
                {/* Government Letterhead */}
                <div className="text-center mb-8 pb-6 border-b-2 border-[#C21807]">
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C21807] to-[#F5C518]"></div>
                    <div>
                      <h2 className="text-2xl font-bold text-[#1A1A1A] m-0">INDIA POST</h2>
                      <p className="text-sm text-[#5C5F62] m-0">Department of Posts, Government of India</p>
                    </div>
                  </div>
                </div>

                {/* Document Content */}
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="text-[#5C5F62] m-0">Reference No:</p>
                      <p className="font-mono text-[#1A1A1A] m-0">{formData.caseId || 'IP2024-XXX'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#5C5F62] m-0">Date:</p>
                      <p className="text-[#1A1A1A] m-0">{new Date().toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>

                  <div className="my-6">
                    <h3 className="font-bold text-[#1A1A1A] text-lg m-0 mb-2">
                      Subject: {formData.subject || 'Document Subject'}
                    </h3>
                  </div>

                  <div className="space-y-4 text-[#1A1A1A]">
                    <p>To,</p>
                    <p className="ml-4">
                      The Concerned Authority<br />
                      {formData.department || 'Department Name'}<br />
                      India Post
                    </p>

                    <p>Respected Sir/Madam,</p>

                    <p>
                      This document is generated in reference to Case ID {formData.caseId || 'IP2024-XXX'} 
                      pertaining to {formData.subject || 'the mentioned subject'}. 
                      The following details and context have been provided for this official communication:
                    </p>

                    <div className="bg-[#F5F7FA] p-4 rounded-lg my-4">
                      <p className="text-sm font-medium text-[#5C5F62] m-0 mb-2">Context & Keywords:</p>
                      <p className="m-0">{formData.keywords || 'No additional context provided'}</p>
                    </div>

                    <p>
                      In accordance with the departmental guidelines and regulatory framework, 
                      the concerned parties are requested to review this document and take necessary action 
                      as per the established protocols.
                    </p>

                    <p>
                      For any clarifications or additional information, please contact the issuing department 
                      at the earliest convenience.
                    </p>

                    <div className="mt-8 pt-4">
                      <p className="m-0">Yours faithfully,</p>
                      <div className="mt-8 mb-4">
                        <p className="font-bold m-0">Authorized Signatory</p>
                        <p className="text-sm text-[#5C5F62] m-0">{formData.department || 'Department Name'}</p>
                        <p className="text-sm text-[#5C5F62] m-0">India Post</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-8 pt-6 border-t border-[#E0E3E6] text-xs text-[#5C5F62]">
                    <p className="text-center m-0">
                      This is an AI-generated document. Please verify all details before official use.
                    </p>
                    <p className="text-center m-0 mt-1">
                      Generated by India Post Intelligent Platform (IP²) on {new Date().toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[600px]">
              <div className="text-center max-w-md">
                <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#C21807] to-[#F5C518] flex items-center justify-center">
                  <FileText className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Select a Template to Begin</h3>
                <p className="text-[#5C5F62] mb-6">
                  Choose a document template from the left panel and fill in the required details 
                  to generate an official document automatically.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-[#F5F7FA] rounded-lg">
                    <FileText className="w-6 h-6 mx-auto mb-2 text-[#C21807]" />
                    <p className="font-medium text-[#1A1A1A]">6 Templates</p>
                    <p className="text-xs text-[#5C5F62]">Ready to use</p>
                  </div>
                  <div className="p-4 bg-[#F5F7FA] rounded-lg">
                    <Zap className="w-6 h-6 mx-auto mb-2 text-[#F5C518]" />
                    <p className="font-medium text-[#1A1A1A]">Fast Generation</p>
                    <p className="text-xs text-[#5C5F62]">2-3 seconds</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Share Document</DialogTitle>
            <DialogDescription>
              Choose how to share this document
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            {['Email', 'Link', 'Teams', 'WhatsApp'].map((method) => (
              <Button
                key={method}
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleShareConfirm(method)}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share via {method}
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={() => setShowShareDialog(false)} className="w-full">
            Cancel
          </Button>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={showHistoryDialog} onOpenChange={setShowHistoryDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Document History</DialogTitle>
            <DialogDescription>
              Previously generated documents
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4 max-h-96 overflow-y-auto">
            {savedDocuments.length > 0 ? (
              savedDocuments.map((doc) => (
                <div key={doc.id} className="p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] cursor-pointer transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-[#1A1A1A]">{doc.subject}</p>
                    <Badge variant="outline">v{doc.version}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-[#5C5F62]">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {doc.template}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {doc.caseId}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {doc.date}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 mx-auto mb-3 text-[#A0A3A6]" />
                <p className="text-[#5C5F62]">No saved documents yet</p>
              </div>
            )}
          </div>
          <Button onClick={() => setShowHistoryDialog(false)} className="w-full bg-[#C21807] hover:bg-[#A11505]">
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Document Generator Settings</DialogTitle>
            <DialogDescription>
              Configure generation preferences
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Default Department</Label>
              <Select defaultValue="">
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select default department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mail">Mail Operations</SelectItem>
                  <SelectItem value="banking">Banking Services</SelectItem>
                  <SelectItem value="logistics">Logistics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Auto-save Documents</Label>
              <Select defaultValue="yes">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Default Export Format</Label>
              <Select defaultValue="pdf">
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="docx">DOCX</SelectItem>
                  <SelectItem value="txt">TXT</SelectItem>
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

      {/* Add Template Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Custom Template</DialogTitle>
            <DialogDescription>
              Create a new document template
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Template Name</Label>
              <Input placeholder="e.g., Project Proposal" className="mt-2" />
            </div>
            <div>
              <Label>Category</Label>
              <Input placeholder="e.g., Projects" className="mt-2" />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea placeholder="Brief description of the template" rows={3} className="mt-2" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowTemplateDialog(false)} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={() => { 
                toast.success('Custom template added!'); 
                setShowTemplateDialog(false); 
              }} 
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              Add Template
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
