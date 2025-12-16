import { Download, FileText, FileSpreadsheet, FileJson, Calendar, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { toast } from 'sonner';
import { exportToCSV, exportToJSON } from '../../utils/performance';

interface ExportMenuProps {
  data: any[];
  filename?: string;
  onExport?: (format: string) => void;
}

export function ExportMenu({ data, filename = 'export', onExport }: ExportMenuProps) {
  const handleExport = (format: 'csv' | 'excel' | 'pdf' | 'json') => {
    if (onExport) {
      onExport(format);
      return;
    }

    // Default export handlers
    switch (format) {
      case 'csv':
        exportToCSV(data, `${filename}.csv`);
        toast.success('Data exported as CSV');
        break;
      case 'json':
        exportToJSON(data, `${filename}.json`);
        toast.success('Data exported as JSON');
        break;
      case 'excel':
        toast.info('Excel export coming soon');
        break;
      case 'pdf':
        toast.info('PDF export coming soon');
        break;
    }
  };

  const handleSchedule = () => {
    toast.info('Schedule export feature coming soon');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export
          <ChevronDown className="w-4 h-4 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={() => handleExport('csv')}>
          <FileText className="w-4 h-4 mr-2" />
          Export as CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport('excel')}>
          <FileSpreadsheet className="w-4 h-4 mr-2" />
          Export as Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport('pdf')}>
          <FileText className="w-4 h-4 mr-2" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport('json')}>
          <FileJson className="w-4 h-4 mr-2" />
          Export as JSON
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSchedule}>
          <Calendar className="w-4 h-4 mr-2" />
          Schedule Export
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
