import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileImage, FileSpreadsheet, FileJson, FileText, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { useState } from 'react';
import type { RefObject } from 'react';
import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  resultTitle: string;
  resultType: 'chart' | 'table' | 'kpi';
  /** Chart/table data for CSV/JSON/Excel download. Array of objects or KPI object. Not modified; used as-is. */
  resultData?: unknown;
  /** Optional ref to the chart/card container for PNG/SVG/PDF export. Export uses same size (no scaling). */
  chartContainerRef?: RefObject<HTMLElement | null>;
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  a.setAttribute('rel', 'noopener');
  document.body.appendChild(a);
  a.click();
  // Revoke after delay so the browser can start and complete the download (avoids 0 B or missing file)
  setTimeout(() => {
    try {
      if (a.parentNode) document.body.removeChild(a);
    } catch (_) {}
    URL.revokeObjectURL(url);
  }, 8000);
}

/** Chart SVG is SVGGraphicsElement (has getBBox). */
type ChartSvg = SVGElement & { getBBox(): DOMRect };

/** Find the chart SVG (Recharts) inside the container - prefer the main chart, not icons. */
function getChartSvg(container: HTMLElement): ChartSvg | null {
  const wrapper = container.querySelector('.recharts-wrapper');
  const svg = (wrapper?.querySelector('svg') ?? container.querySelector('svg')) as ChartSvg | null;
  if (svg && 'getBBox' in svg) return svg;
  // Fallback: largest SVG (chart is usually bigger than icons)
  const all = container.querySelectorAll('svg');
  let best: ChartSvg | null = null;
  let bestArea = 0;
  all.forEach((s) => {
    const g = s as ChartSvg;
    if (typeof g.getBBox !== 'function') return;
    const b = g.getBBox();
    const area = b.width * b.height;
    if (area > bestArea) {
      bestArea = area;
      best = g;
    }
  });
  return best;
}

/** Serialize SVG with explicit width/height/viewBox so it displays when opened as standalone file. */
function serializeSvgForDownload(svg: ChartSvg, fallbackWidth = 800, fallbackHeight = 400): string {
  const clone = svg.cloneNode(true) as SVGElement;
  let w = Number(clone.getAttribute('width')) || svg.clientWidth || (svg.parentElement?.clientWidth) || fallbackWidth;
  let h = Number(clone.getAttribute('height')) || svg.clientHeight || (svg.parentElement?.clientHeight) || fallbackHeight;
  const bbox = svg.getBBox();
  if (bbox.width && bbox.height) {
    clone.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
    if (!clone.getAttribute('width')) w = bbox.width;
    if (!clone.getAttribute('height')) h = bbox.height;
  }
  clone.setAttribute('width', String(w));
  clone.setAttribute('height', String(h));
  if (!clone.getAttribute('xmlns')) clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
}

/** Convert SVG string to PNG blob via canvas (so PNG/PDF show the chart). */
function svgToPngBlob(svgString: string, width: number, height: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('No canvas context'));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (b) => {
            URL.revokeObjectURL(url);
            if (b) resolve(b);
            else reject(new Error('Canvas export failed (possibly tainted)'));
          },
          'image/png',
          1
        );
      } catch (e) {
        URL.revokeObjectURL(url);
        reject(e);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Image load failed'));
    };
    img.src = url;
  });
}

export function DownloadModal({
  isOpen,
  onClose,
  resultTitle,
  resultType,
  resultData,
  chartContainerRef
}: DownloadModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  // Same formats for Quick Insights and Modeling — do not add other formats.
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

  const handleDownload = async () => {
    if (!selectedFormat) return;

    setIsDownloading(true);
    const safeTitle = (resultTitle || 'analytics').replace(/[^a-zA-Z0-9-_]/g, '_').slice(0, 40);

    const done = () => {
      setIsDownloading(false);
      setDownloadComplete(true);
      setTimeout(() => {
        onClose();
        setDownloadComplete(false);
        setSelectedFormat(null);
      }, 1500);
    };

    try {
      if (selectedFormat === 'csv') {
        const rows = resultData != null ? (Array.isArray(resultData) ? resultData : [resultData]) : [];
        const objs = rows as Record<string, unknown>[];
        const keys = objs.length > 0 && typeof objs[0] === 'object' && objs[0] !== null ? Object.keys(objs[0] as object) : [];
        const header = keys.join(',');
        const body = objs.map((r) => keys.map((k) => JSON.stringify(r[k] ?? '')).join(',')).join('\n');
        const csv = '\uFEFF' + header + (body ? '\n' + body : '');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        downloadBlob(blob, `${safeTitle}.csv`);
        done();
        return;
      }

      if (selectedFormat === 'json') {
        const json = resultData != null ? JSON.stringify(resultData, null, 2) : '[]';
        const blob = new Blob([json], { type: 'application/json' });
        downloadBlob(blob, `${safeTitle}.json`);
        done();
        return;
      }

      if (selectedFormat === 'excel') {
        const rows = resultData != null ? (Array.isArray(resultData) ? resultData : [resultData]) : [];
        const objs = rows as Record<string, unknown>[];
        const sheet = objs.length > 0 && typeof objs[0] === 'object' && objs[0] !== null
          ? XLSX.utils.json_to_sheet(objs)
          : XLSX.utils.aoa_to_sheet([['No data']]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, sheet, 'Data');
        const xlsxBlob = new Blob(
          [XLSX.write(wb, { bookType: 'xlsx', type: 'array' })],
          { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
        );
        downloadBlob(xlsxBlob, `${safeTitle}.xlsx`);
        done();
        return;
      }

      // Capture container at click time so we export the correct card (ref can be null if unmounted)
      const el = chartContainerRef?.current ?? null;
      if ((selectedFormat === 'png' || selectedFormat === 'svg') && !el && (resultType === 'chart' || resultType === 'kpi')) {
        toast.error('Chart not available for export. Close and open the download again, or use CSV/Excel.');
        setIsDownloading(false);
        onClose();
        setSelectedFormat(null);
        return;
      }
      const chartSvg = el ? getChartSvg(el) : null;

      if (selectedFormat === 'svg' && chartSvg) {
        const svgString = serializeSvgForDownload(chartSvg);
        const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
        downloadBlob(blob, `${safeTitle}.svg`);
        done();
        return;
      }
      if (selectedFormat === 'svg' && !chartSvg) {
        toast.error('Could not capture chart for SVG. Ensure the chart is visible and try again, or use CSV/Excel.');
        setIsDownloading(false);
        onClose();
        setSelectedFormat(null);
        return;
      }

      if (selectedFormat === 'png' && chartSvg) {
        const svgString = serializeSvgForDownload(chartSvg);
        const bbox = chartSvg.getBBox();
        const w = Math.max(bbox?.width || 800, 400);
        const h = Math.max(bbox?.height || 400, 300);
        const blob = await svgToPngBlob(svgString, w, h);
        downloadBlob(blob, `${safeTitle}.png`);
        done();
        return;
      }
      if (selectedFormat === 'png' && el && !chartSvg) {
        const canvas = await html2canvas(el, { scale: 1, useCORS: true, logging: false });
        canvas.toBlob((blob) => {
          if (blob) downloadBlob(blob, `${safeTitle}.png`);
          done();
        }, 'image/png');
        return;
      }
      if (selectedFormat === 'png') {
        toast.error('Could not capture chart for PNG. Ensure the chart is visible and try again, or use CSV/Excel.');
        setIsDownloading(false);
        onClose();
        setSelectedFormat(null);
        return;
      }

      if (selectedFormat === 'pdf') {
        let pdfBlob: Blob | null = null;
        if (chartSvg) {
          const svgString = serializeSvgForDownload(chartSvg);
          const bbox = chartSvg.getBBox();
          const w = Math.max(bbox?.width || 800, 400);
          const h = Math.max(bbox?.height || 400, 300);
          const imgBlob = await svgToPngBlob(svgString, w, h);
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result as string);
            r.onerror = reject;
            r.readAsDataURL(imgBlob);
          });
          const pdf = new jsPDF({
            orientation: w > h ? 'landscape' : 'portrait',
            unit: 'px',
            format: [w, h]
          });
          pdf.addImage(dataUrl, 'PNG', 0, 0, w, h);
          pdfBlob = pdf.output('blob');
        } else if (el) {
          const canvas = await html2canvas(el, { scale: 1, useCORS: true, logging: false });
          const hasValidCapture = canvas.width > 50 && canvas.height > 50;
          if (hasValidCapture) {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
              orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
              unit: 'px',
              format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdfBlob = pdf.output('blob');
          } else if (resultData != null) {
            const pdf = new jsPDF();
            const rows = Array.isArray(resultData) ? resultData : [resultData];
            const objs = rows as Record<string, unknown>[];
            if (objs.length > 0 && typeof objs[0] === 'object' && objs[0] !== null) {
              const keys = Object.keys(objs[0] as object);
              const colW = 40;
              const rowH = 6;
              const margin = 10;
              const pageH = pdf.internal.pageSize.getHeight();
              pdf.setFontSize(10);
              keys.forEach((k, i) => pdf.text(String(k), margin + i * colW, margin));
              let y = margin + rowH;
              objs.forEach((r) => {
                if (y + rowH > pageH - margin) {
                  pdf.addPage();
                  y = margin;
                }
                keys.forEach((k, i) => pdf.text(String(r[k] ?? ''), margin + i * colW, y));
                y += rowH;
              });
              pdfBlob = pdf.output('blob');
            }
          }
        } else if (resultData != null) {
          const pdf = new jsPDF();
          const rows = Array.isArray(resultData) ? resultData : [resultData];
          const objs = rows as Record<string, unknown>[];
          if (objs.length > 0 && typeof objs[0] === 'object' && objs[0] !== null) {
            const keys = Object.keys(objs[0] as object);
            const colW = 40;
            const rowH = 6;
            const margin = 10;
            const pageH = pdf.internal.pageSize.getHeight();
            pdf.setFontSize(10);
            keys.forEach((k, i) => pdf.text(String(k), margin + i * colW, margin));
            let y = margin + rowH;
            objs.forEach((r) => {
              if (y + rowH > pageH - margin) {
                pdf.addPage();
                y = margin;
              }
              keys.forEach((k, i) => pdf.text(String(r[k] ?? ''), margin + i * colW, y));
              y += rowH;
            });
            pdfBlob = pdf.output('blob');
          }
        }
        if (pdfBlob) {
          downloadBlob(pdfBlob, `${safeTitle}.pdf`);
          done();
        } else {
          toast.error('Could not generate PDF. Try again or use CSV/Excel.');
          setIsDownloading(false);
          setDownloadComplete(false);
          onClose();
          setSelectedFormat(null);
        }
        return;
      }

      done();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Export failed';
      toast.error(`${msg}. Try CSV/Excel or try again.`);
      done();
    }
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
                    {formats.map((format) => {
                      const Icon = format.icon;
                      const available = format.available;
                      return (
                        <button
                          key={format.id}
                          type="button"
                          onClick={() => available && setSelectedFormat(format.id)}
                          disabled={!available}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            selectedFormat === format.id
                              ? 'border-[#10B981] bg-[#D1FAE5]'
                              : 'border-[#E5E9F0] hover:border-[#A7F3D0] bg-white'
                          } ${!available ? 'opacity-50 cursor-not-allowed' : ''}`}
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
                  disabled={!selectedFormat || isDownloading || !formats.find(f => f.id === selectedFormat)?.available}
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
