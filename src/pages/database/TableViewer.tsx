import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  TableIcon,
  ArrowLeft,
  Download,
  RefreshCw,
  // Filter,
  Search,
  ChevronLeft,
  ChevronRight,
  Hash,
  Type,
  Calendar,
  ToggleLeft,
  Binary,
  AlignLeft,
  FileJson,
  Play,
  Code,
  Database,
  TrendingUp,
  Activity,
  HardDrive,
  Clock,
  Eye,
  // Edit,
  // Trash2,
  // Plus,
  FileCode,
  // Copy,
  // CheckCircle2,
  // AlertCircle,
  Loader2,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Textarea } from '../../components/ui/textarea';

interface Column {
  name: string;
  type: string;
  nullable: boolean;
  primaryKey?: boolean;
  foreignKey?: boolean;
  defaultValue?: string;
}

interface TableData {
  name: string;
  rowCount: number;
  size: string;
  lastUpdated: string;
  columns: Column[];
  type?: string;
}

interface TableViewerProps {
  onNavigate: (page: string, params?: any) => void;
  connectionId?: string;
  connectionName?: string;
  dbType?: string;
  tableName?: string;
}

// Generate sample data based on column type
const generateSampleData = (columns: Column[], rowCount: number = 10): any[] => {
  const data: any[] = [];
  
  for (let i = 0; i < rowCount; i++) {
    const row: any = {};
    columns.forEach(column => {
      const type = column.type.toLowerCase();
      
      if (column.name === 'id' || column.name.includes('_id') || column.primaryKey) {
        row[column.name] = i + 1;
      } else if (type.includes('varchar') || type.includes('text') || type.includes('string')) {
        if (column.name.includes('email')) {
          row[column.name] = `user${i + 1}@indiapost.gov.in`;
        } else if (column.name.includes('name')) {
          row[column.name] = `Sample Name ${i + 1}`;
        } else if (column.name.includes('address')) {
          row[column.name] = `${i + 1}, Sample Street, New Delhi`;
        } else if (column.name.includes('status')) {
          const statuses = ['active', 'pending', 'completed', 'cancelled'];
          row[column.name] = statuses[Math.floor(Math.random() * statuses.length)];
        } else {
          row[column.name] = `Sample Data ${i + 1}`;
        }
      } else if (type.includes('int') || type.includes('number')) {
        row[column.name] = Math.floor(Math.random() * 10000);
      } else if (type.includes('decimal') || type.includes('float')) {
        row[column.name] = (Math.random() * 10000).toFixed(2);
      } else if (type.includes('bool')) {
        row[column.name] = Math.random() > 0.5;
      } else if (type.includes('date') || type.includes('time')) {
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        row[column.name] = date.toISOString().split('T')[0];
      } else if (type.includes('object') || type.includes('json')) {
        row[column.name] = '{ "key": "value" }';
      } else {
        row[column.name] = column.nullable && Math.random() > 0.7 ? null : `Data ${i + 1}`;
      }
    });
    data.push(row);
  }
  
  return data;
};

// Default table data if not provided
const defaultTableData: TableData = {
  name: 'users',
  rowCount: 15847,
  size: '2.4 MB',
  lastUpdated: '2 hours ago',
  columns: [
    { name: 'id', type: 'INTEGER', nullable: false, primaryKey: true },
    { name: 'username', type: 'VARCHAR(255)', nullable: false },
    { name: 'email', type: 'VARCHAR(255)', nullable: false },
    { name: 'password_hash', type: 'VARCHAR(255)', nullable: false },
    { name: 'created_at', type: 'TIMESTAMP', nullable: false, defaultValue: 'CURRENT_TIMESTAMP' },
    { name: 'updated_at', type: 'TIMESTAMP', nullable: true },
    { name: 'is_active', type: 'BOOLEAN', nullable: false, defaultValue: 'true' },
  ],
};

export function TableViewer({ onNavigate, connectionId, connectionName, dbType, tableName }: TableViewerProps) {
  const [tableData, setTableData] = useState<TableData>(defaultTableData);
  const [sampleData, setSampleData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('data');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showQueryDialog, setShowQueryDialog] = useState(false);
  const [customQuery, setCustomQuery] = useState('');
  const [isExecutingQuery, setIsExecutingQuery] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [showExportDialog, setShowExportDialog] = useState(false);

  useEffect(() => {
    loadTableData();
  }, [tableName]);

  const loadTableData = async () => {
    setIsLoading(true);
    
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // If table name is provided, use it, otherwise use default
    if (tableName) {
      setTableData({ ...defaultTableData, name: tableName });
    }
    
    // Generate sample data
    const data = generateSampleData(tableData.columns, 50);
    setSampleData(data);
    
    setIsLoading(false);
  };

  const handleRefresh = async () => {
    toast.loading('Refreshing table data...');
    await loadTableData();
    toast.success('Table data refreshed');
  };

  const handleBack = () => {
    onNavigate('database', { connectionId });
  };

  const getTypeIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('int') || lowerType.includes('number') || lowerType.includes('decimal') || lowerType.includes('float')) {
      return <Hash className="w-3 h-3" />;
    } else if (lowerType.includes('varchar') || lowerType.includes('text') || lowerType.includes('string')) {
      return <Type className="w-3 h-3" />;
    } else if (lowerType.includes('date') || lowerType.includes('time')) {
      return <Calendar className="w-3 h-3" />;
    } else if (lowerType.includes('bool')) {
      return <ToggleLeft className="w-3 h-3" />;
    } else if (lowerType.includes('binary') || lowerType.includes('blob')) {
      return <Binary className="w-3 h-3" />;
    } else if (lowerType.includes('object') || lowerType.includes('json')) {
      return <FileJson className="w-3 h-3" />;
    }
    return <AlignLeft className="w-3 h-3" />;
  };

  // Filter data based on search
  const filteredData = sampleData.filter(row => {
    if (!searchQuery) return true;
    return Object.values(row).some(value => 
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Execute custom query
  const handleExecuteQuery = async () => {
    if (!customQuery.trim()) {
      toast.error('Please enter a query');
      return;
    }

    setIsExecutingQuery(true);
    const toastId = toast.loading('Executing query...');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate query execution
      const success = Math.random() > 0.2;
      
      if (success) {
        toast.success('Query executed successfully', {
          description: `${Math.floor(Math.random() * 100)} rows affected`,
          id: toastId,
        });
        setShowQueryDialog(false);
        await loadTableData();
      } else {
        toast.error('Query execution failed', {
          description: 'Syntax error near line 1',
          id: toastId,
        });
      }
    } catch (error) {
      toast.error('Failed to execute query', { id: toastId });
    } finally {
      setIsExecutingQuery(false);
    }
  };

  // Toggle row selection
  const toggleRowSelection = (index: number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(index)) {
      newSelection.delete(index);
    } else {
      newSelection.add(index);
    }
    setSelectedRows(newSelection);
  };

  // Select all rows
  const toggleSelectAll = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map((_, index) => index)));
    }
  };

  // Export data
  const handleExport = (format: 'csv' | 'json' | 'sql') => {
    toast.loading('Preparing export...');
    
    setTimeout(() => {
      toast.success(`Data exported as ${format.toUpperCase()}`, {
        description: `${filteredData.length} rows exported`,
      });
      setShowExportDialog(false);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F6FA] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#C21807] animate-spin mx-auto mb-4" />
          <p className="text-[#5C5F62]">Loading table data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F6FA] min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={handleBack}
          className="mb-4 gap-2 text-[#5C5F62] hover:text-[#C21807]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Database Hub
        </Button>
        
        <PageHeader
          title={tableData.name}
          subtitle={`${connectionName || 'Database Connection'} • ${dbType || 'SQL Database'}`}
          icon={TableIcon}
          actions={
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowQueryDialog(true)}
                className="gap-2"
              >
                <Code className="w-4 h-4" />
                <span className="hidden sm:inline">Query</span>
              </Button>
              <Button
                size="sm"
                onClick={() => setShowExportDialog(true)}
                className="gap-2 bg-[#C21807] hover:bg-[#A11505]"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </Button>
            </div>
          }
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Total Rows</span>
            <Hash className="w-5 h-5 text-[#C21807]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">
            {tableData.rowCount.toLocaleString()}
          </p>
          <p className="text-sm text-[#5C5F62]">records</p>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Columns</span>
            <Type className="w-5 h-5 text-[#0B1B34]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">
            {tableData.columns.length}
          </p>
          <p className="text-sm text-[#5C5F62]">fields</p>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Table Size</span>
            <HardDrive className="w-5 h-5 text-[#2E7D32]" />
          </div>
          <p className="text-[32px] font-bold text-[#1A1A1A]">
            {tableData.size}
          </p>
          <p className="text-sm text-[#5C5F62]">storage</p>
        </Card>

        <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[#5C5F62] text-sm">Last Updated</span>
            <Clock className="w-5 h-5 text-[#F5C518]" />
          </div>
          <p className="text-[24px] font-bold text-[#1A1A1A]">
            {tableData.lastUpdated}
          </p>
          <p className="text-sm text-[#5C5F62]">modified</p>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-white rounded-xl shadow-sm border-none">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="border-b px-6 pt-6">
            <TabsList className="bg-[#F5F7FA]">
              <TabsTrigger 
                value="data" 
                className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
              >
                <Eye className="w-4 h-4 mr-2" />
                Data
              </TabsTrigger>
              <TabsTrigger 
                value="schema" 
                className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
              >
                <Database className="w-4 h-4 mr-2" />
                Schema
              </TabsTrigger>
              <TabsTrigger 
                value="query" 
                className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
              >
                <Code className="w-4 h-4 mr-2" />
                Query
              </TabsTrigger>
              <TabsTrigger 
                value="stats" 
                className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Statistics
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Data Tab */}
          <TabsContent value="data" className="p-6">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5C5F62]" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search in table..."
                  className="pl-9 border-[#E0E3E6]"
                />
              </div>
              
              <div className="flex items-center gap-2">
                {selectedRows.size > 0 && (
                  <Badge className="bg-[#C21807]/10 text-[#C21807]">
                    {selectedRows.size} selected
                  </Badge>
                )}
                
                <Select value={String(rowsPerPage)} onValueChange={(value) => setRowsPerPage(Number(value))}>
                  <SelectTrigger className="w-[120px] border-[#E0E3E6]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10 rows</SelectItem>
                    <SelectItem value="25">25 rows</SelectItem>
                    <SelectItem value="50">50 rows</SelectItem>
                    <SelectItem value="100">100 rows</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Data Table */}
            <div className="border rounded-lg overflow-hidden">
              <ScrollArea className="h-[500px]">
                <Table>
                  <TableHeader className="bg-[#F5F7FA] sticky top-0 z-10">
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <input
                          type="checkbox"
                          checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                          onChange={toggleSelectAll}
                          className="cursor-pointer"
                        />
                      </TableHead>
                      {tableData.columns.map((column, index) => (
                        <TableHead key={index} className="font-semibold">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(column.type)}
                            {column.name}
                            {column.primaryKey && (
                              <Badge className="text-xs bg-[#C21807]/10 text-[#C21807]">PK</Badge>
                            )}
                          </div>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedData.length > 0 ? (
                      paginatedData.map((row, rowIndex) => (
                        <TableRow key={rowIndex} className="hover:bg-[#F5F7FA]">
                          <TableCell>
                            <input
                              type="checkbox"
                              checked={selectedRows.has(rowIndex)}
                              onChange={() => toggleRowSelection(rowIndex)}
                              className="cursor-pointer"
                            />
                          </TableCell>
                          {tableData.columns.map((column, colIndex) => (
                            <TableCell key={colIndex}>
                              {row[column.name] === null ? (
                                <span className="text-[#5C5F62] italic">NULL</span>
                              ) : typeof row[column.name] === 'boolean' ? (
                                <Badge variant="outline" className={row[column.name] ? 'text-[#2E7D32]' : 'text-[#5C5F62]'}>
                                  {String(row[column.name])}
                                </Badge>
                              ) : (
                                <span className="text-sm">{String(row[column.name])}</span>
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={tableData.columns.length + 1} className="text-center py-8 text-[#5C5F62]">
                          No data found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-[#5C5F62]">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} rows
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                
                <span className="text-sm text-[#5C5F62]">
                  Page {currentPage} of {totalPages}
                </span>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Schema Tab */}
          <TabsContent value="schema" className="p-6">
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader className="bg-[#F5F7FA]">
                  <TableRow>
                    <TableHead className="w-[30%]">Column Name</TableHead>
                    <TableHead className="w-[25%]">Data Type</TableHead>
                    <TableHead className="w-[15%]">Nullable</TableHead>
                    <TableHead className="w-[15%]">Keys</TableHead>
                    <TableHead className="w-[15%]">Default</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tableData.columns.map((column, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(column.type)}
                          {column.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-[#F5F7FA] px-2 py-1 rounded">
                          {column.type}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={column.nullable ? 'text-[#F5C518]' : 'text-[#2E7D32]'}
                        >
                          {column.nullable ? 'Yes' : 'No'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {column.primaryKey && (
                            <Badge className="text-xs bg-[#C21807]/10 text-[#C21807]">PK</Badge>
                          )}
                          {column.foreignKey && (
                            <Badge className="text-xs bg-[#0B1B34]/10 text-[#0B1B34]">FK</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-[#5C5F62]">
                        {column.defaultValue || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Query Tab */}
          <TabsContent value="query" className="p-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#1A1A1A] mb-2 block">
                  SQL Query
                </label>
                <Textarea
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder={`SELECT * FROM ${tableData.name} WHERE ...`}
                  className="font-mono text-sm min-h-[200px] border-[#E0E3E6]"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  onClick={handleExecuteQuery}
                  disabled={isExecutingQuery}
                  className="bg-[#C21807] hover:bg-[#A11505] gap-2"
                >
                  {isExecutingQuery ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Executing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Execute Query
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => setCustomQuery('')}
                >
                  Clear
                </Button>
              </div>

              {/* Query Templates */}
              <div className="mt-6">
                <h4 className="text-sm font-medium text-[#1A1A1A] mb-3">Query Templates</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Card
                    className="p-4 cursor-pointer hover:border-[#C21807] transition-colors"
                    onClick={() => setCustomQuery(`SELECT * FROM ${tableData.name} LIMIT 100;`)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <FileCode className="w-4 h-4 text-[#C21807]" />
                      <span className="font-medium text-sm">Select All</span>
                    </div>
                    <code className="text-xs text-[#5C5F62]">SELECT * FROM {tableData.name}</code>
                  </Card>
                  
                  <Card
                    className="p-4 cursor-pointer hover:border-[#C21807] transition-colors"
                    onClick={() => setCustomQuery(`SELECT COUNT(*) FROM ${tableData.name};`)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Hash className="w-4 h-4 text-[#C21807]" />
                      <span className="font-medium text-sm">Count Rows</span>
                    </div>
                    <code className="text-xs text-[#5C5F62]">SELECT COUNT(*)</code>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="stats" className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-gradient-to-br from-[#C21807]/5 to-[#C21807]/10 border-none">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#C21807]/20 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-[#C21807]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A]">Table Activity</h4>
                    <p className="text-sm text-[#5C5F62]">Last 24 hours</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">Reads</span>
                    <span className="font-semibold">12,456</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">Writes</span>
                    <span className="font-semibold">3,245</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">Updates</span>
                    <span className="font-semibold">892</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-[#2E7D32]/5 to-[#2E7D32]/10 border-none">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#2E7D32]/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#2E7D32]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A]">Growth</h4>
                    <p className="text-sm text-[#5C5F62]">This month</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">New Rows</span>
                    <span className="font-semibold text-[#2E7D32]">+1,234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">Size Growth</span>
                    <span className="font-semibold text-[#2E7D32]">+245 KB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-[#5C5F62]">Growth Rate</span>
                    <span className="font-semibold text-[#2E7D32]">+7.8%</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Query Dialog */}
      <Dialog open={showQueryDialog} onOpenChange={setShowQueryDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Execute Custom Query</DialogTitle>
            <DialogDescription>
              Run SQL queries against {tableData.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <Textarea
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              placeholder={`SELECT * FROM ${tableData.name} WHERE ...`}
              className="font-mono text-sm min-h-[200px] border-[#E0E3E6]"
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowQueryDialog(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleExecuteQuery}
              disabled={isExecutingQuery}
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
            >
              {isExecutingQuery ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Executing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Execute
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Table Data</DialogTitle>
            <DialogDescription>
              Choose a format to export {filteredData.length} rows
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-auto p-4"
              onClick={() => handleExport('csv')}
            >
              <FileCode className="w-5 h-5 text-[#C21807]" />
              <div className="text-left">
                <p className="font-medium">CSV Format</p>
                <p className="text-xs text-[#5C5F62]">Comma-separated values</p>
              </div>
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-auto p-4"
              onClick={() => handleExport('json')}
            >
              <FileJson className="w-5 h-5 text-[#C21807]" />
              <div className="text-left">
                <p className="font-medium">JSON Format</p>
                <p className="text-xs text-[#5C5F62]">JavaScript Object Notation</p>
              </div>
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-auto p-4"
              onClick={() => handleExport('sql')}
            >
              <Database className="w-5 h-5 text-[#C21807]" />
              <div className="text-left">
                <p className="font-medium">SQL Format</p>
                <p className="text-xs text-[#5C5F62]">INSERT statements</p>
              </div>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
