import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileImage, FileSpreadsheet, FileJson, FileText, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { useState } from 'react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  resultTitle: string;
  resultType: 'chart' | 'table' | 'kpi';
}

export function DownloadModal({
  isOpen,
  onClose,
  resultTitle,
  resultType
}: DownloadModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const formats = [
    {
      id: 'png',
      name: 'PNG Image',
      icon: FileImage,
      description: 'High quality image for presentations',
      size: '~2.4 MB',
      available: resultType === 'chart' || resultType === 'kpi'
    },
    {
      id: 'svg',
      name: 'SVG Vector',
      icon: FileImage,
      description: 'Scalable vector format',
      size: '~145 KB',
      available: resultType === 'chart'
    },
    {
      id: 'csv',
      name: 'CSV Data',
      icon: FileSpreadsheet,
      description: 'Comma-separated values',
      size: '~86 KB',
      available: true
    },
    {
      id: 'excel',
      name: 'Excel Workbook',
      icon: FileSpreadsheet,
      description: 'XLSX format with formatting',
      size: '~124 KB',
      available: true
    },
    {
      id: 'json',
      name: 'JSON Data',
      icon: FileJson,
      description: 'Structured data format',
      size: '~92 KB',
      available: true
    },
    {
      id: 'pdf',
      name: 'PDF Report',
      icon: FileText,
      description: 'Printable document format',
      size: '~1.8 MB',
      available: true
    },
  ];

  const handleDownload = () => {
    if (!selectedFormat) return;
    
    setIsDownloading(true);
    
    // Simulate download
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadComplete(true);
      
      // Auto close after success
      setTimeout(() => {
        onClose();
        setDownloadComplete(false);
        setSelectedFormat(null);
      }, 1500);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E5E9F0] bg-gradient-to-r from-[#F9FAFB] to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center">
                    <Download className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">Download Insight</h2>
                    <p className="text-sm text-[#6B7280]">{resultTitle}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                >
                  <X className="w-5 h-5 text-[#6B7280]" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {!downloadComplete ? (
                <>
                  <h3 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                    Select Format
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {formats.filter(f => f.available).map((format) => {
                      const Icon = format.icon;
                      return (
                        <button
                          key={format.id}
                          onClick={() => setSelectedFormat(format.id)}
                          disabled={!format.available}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            selectedFormat === format.id
                              ? 'border-[#10B981] bg-[#D1FAE5]'
                              : 'border-[#E5E9F0] hover:border-[#A7F3D0] bg-white'
                          } ${!format.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              selectedFormat === format.id
                                ? 'bg-[#10B981]'
                                : 'bg-[#F3F5F9]'
                            }`}>
                              <Icon className={`w-5 h-5 ${
                                selectedFormat === format.id ? 'text-white' : 'text-[#6B7280]'
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-[#111827] mb-0.5">
                                {format.name}
                              </div>
                              <div className="text-xs text-[#6B7280] mb-2">
                                {format.description}
                              </div>
                              <Badge className="bg-white text-[#6B7280] border-[#E5E9F0] text-[10px]">
                                {format.size}
                              </Badge>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                /* Success State */
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 rounded-full bg-[#D1FAE5] flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 className="w-10 h-10 text-[#10B981]" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-[#111827] mb-2">Download Complete!</h3>
                  <p className="text-sm text-[#6B7280]">
                    Your file has been downloaded successfully
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {!downloadComplete && (
              <div className="p-4 border-t border-[#E5E9F0] bg-[#F9FAFB] flex items-center justify-between">
                <p className="text-xs text-[#6B7280]">
                  {selectedFormat 
                    ? `Ready to download in ${formats.find(f => f.id === selectedFormat)?.name}` 
                    : 'Select a format to continue'}
                </p>
                <Button
                  onClick={handleDownload}
                  disabled={!selectedFormat || isDownloading}
                  className="bg-gradient-to-r from-[#10B981] to-[#34D399] hover:from-[#059669] hover:to-[#10B981] text-white"
                >
                  {isDownloading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="mr-2"
                      >
                        <Download className="w-4 h-4" />
                      </motion.div>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </>
                  )}
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
