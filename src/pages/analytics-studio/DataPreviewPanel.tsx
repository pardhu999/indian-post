import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, ArrowRight, Trash2, Edit3, Plus, AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

interface DataPreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  beforeData: Record<string, any>[];
  afterData: Record<string, any>[];
  changedColumns: string[];
  removedColumns: string[];
  addedColumns: string[];
  transformation: string;
}

export function DataPreviewPanel({
  isOpen,
  onClose,
  beforeData,
  afterData,
  changedColumns,
  removedColumns,
  addedColumns,
  transformation
}: DataPreviewPanelProps) {
  if (!isOpen) return null;

  const allBeforeColumns = beforeData.length > 0 ? Object.keys(beforeData[0]) : [];
  const allAfterColumns = afterData.length > 0 ? Object.keys(afterData[0]) : [];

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
            className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E5E9F0] bg-gradient-to-r from-[#F9FAFB] to-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">Data Preview</h2>
                    <p className="text-sm text-[#6B7280]">{transformation}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-[#F3F5F9] transition-colors"
                >
                  <X className="w-5 h-5 text-[#6B7280]" />
                </button>
              </div>

              {/* Change Summary */}
              {(changedColumns.length > 0 || removedColumns.length > 0 || addedColumns.length > 0) && (
                <div className="mt-4 flex items-center gap-3 flex-wrap">
                  {removedColumns.length > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FEE2E2] rounded-lg">
                      <Trash2 className="w-3.5 h-3.5 text-[#EF4444]" />
                      <span className="text-xs font-semibold text-[#DC2626]">
                        {removedColumns.length} column{removedColumns.length > 1 ? 's' : ''} removed
                      </span>
                      <Badge className="bg-white text-[#EF4444] border-[#FCA5A5] text-[10px]">
                        {removedColumns.join(', ')}
                      </Badge>
                    </div>
                  )}

                  {addedColumns.length > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#D1FAE5] rounded-lg">
                      <Plus className="w-3.5 h-3.5 text-[#10B981]" />
                      <span className="text-xs font-semibold text-[#059669]">
                        {addedColumns.length} column{addedColumns.length > 1 ? 's' : ''} added
                      </span>
                      <Badge className="bg-white text-[#10B981] border-[#A7F3D0] text-[10px]">
                        {addedColumns.join(', ')}
                      </Badge>
                    </div>
                  )}

                  {changedColumns.length > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FEF3C7] rounded-lg">
                      <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span className="text-xs font-semibold text-[#D97706]">
                        {changedColumns.length} column{changedColumns.length > 1 ? 's' : ''} modified
                      </span>
                      <Badge className="bg-white text-[#F59E0B] border-[#FDE68A] text-[10px]">
                        {changedColumns.join(', ')}
                      </Badge>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Content - Split View */}
            <div className="flex-1 overflow-hidden flex">
              {/* Before */}
              <div className="flex-1 flex flex-col border-r border-[#E5E9F0]">
                <div className="p-4 bg-[#FAFBFC] border-b border-[#E5E9F0]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#111827]">Before Transformation</h3>
                    <Badge className="bg-white text-[#6B7280] border-[#E5E9F0]">
                      {beforeData.length} rows preview
                    </Badge>
                  </div>
                </div>

                <div className="flex-1 overflow-auto p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead className="sticky top-0 bg-white z-10">
                        <tr className="border-b border-[#E5E9F0]">
                          {allBeforeColumns.map((column) => {
                            const isRemoved = removedColumns.includes(column);
                            const isChanged = changedColumns.includes(column);
                            return (
                              <th
                                key={column}
                                className={`px-3 py-2 text-left font-semibold text-[#374151] whitespace-nowrap ${
                                  isRemoved
                                    ? 'bg-[#FEE2E2] border-l-2 border-[#EF4444]'
                                    : isChanged
                                    ? 'bg-[#FEF3C7] border-l-2 border-[#F59E0B]'
                                    : 'bg-[#FAFBFC]'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span>{column}</span>
                                  {isRemoved && (
                                    <Badge className="bg-[#EF4444] text-white text-[9px]">
                                      Removed
                                    </Badge>
                                  )}
                                  {isChanged && (
                                    <Badge className="bg-[#F59E0B] text-white text-[9px]">
                                      Modified
                                    </Badge>
                                  )}
                                </div>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {beforeData.map((row, index) => (
                          <tr
                            key={index}
                            className="border-b border-[#F3F5F9] hover:bg-[#FAFBFC] transition-colors"
                          >
                            {allBeforeColumns.map((column) => {
                              const isRemoved = removedColumns.includes(column);
                              const isChanged = changedColumns.includes(column);
                              return (
                                <td
                                  key={column}
                                  className={`px-3 py-2 text-[#6B7280] whitespace-nowrap ${
                                    isRemoved
                                      ? 'bg-[#FEE2E2]/30 line-through'
                                      : isChanged
                                      ? 'bg-[#FEF3C7]/30'
                                      : ''
                                  }`}
                                >
                                  {row[column]}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Center Arrow */}
              <div className="w-16 flex items-center justify-center bg-gradient-to-r from-white via-[#F9FAFB] to-white">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* After */}
              <div className="flex-1 flex flex-col">
                <div className="p-4 bg-[#FAFBFC] border-b border-[#E5E9F0]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#111827]">After Transformation</h3>
                    <Badge className="bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]">
                      {afterData.length} rows preview
                    </Badge>
                  </div>
                </div>

                <div className="flex-1 overflow-auto p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse">
                      <thead className="sticky top-0 bg-white z-10">
                        <tr className="border-b border-[#E5E9F0]">
                          {allAfterColumns.map((column) => {
                            const isAdded = addedColumns.includes(column);
                            const isChanged = changedColumns.includes(column);
                            return (
                              <th
                                key={column}
                                className={`px-3 py-2 text-left font-semibold text-[#374151] whitespace-nowrap ${
                                  isAdded
                                    ? 'bg-[#D1FAE5] border-l-2 border-[#10B981]'
                                    : isChanged
                                    ? 'bg-[#FEF3C7] border-l-2 border-[#F59E0B]'
                                    : 'bg-[#FAFBFC]'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span>{column}</span>
                                  {isAdded && (
                                    <Badge className="bg-[#10B981] text-white text-[9px]">
                                      New
                                    </Badge>
                                  )}
                                  {isChanged && (
                                    <Badge className="bg-[#F59E0B] text-white text-[9px]">
                                      Modified
                                    </Badge>
                                  )}
                                </div>
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {afterData.map((row, index) => (
                          <tr
                            key={index}
                            className="border-b border-[#F3F5F9] hover:bg-[#FAFBFC] transition-colors"
                          >
                            {allAfterColumns.map((column) => {
                              const isAdded = addedColumns.includes(column);
                              const isChanged = changedColumns.includes(column);
                              return (
                                <td
                                  key={column}
                                  className={`px-3 py-2 text-[#6B7280] whitespace-nowrap ${
                                    isAdded
                                      ? 'bg-[#D1FAE5]/30 font-medium'
                                      : isChanged
                                      ? 'bg-[#FEF3C7]/30'
                                      : ''
                                  }`}
                                >
                                  {row[column]}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#E5E9F0] bg-[#F9FAFB] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <AlertCircle className="w-4 h-4" />
                <span>Showing first {Math.min(beforeData.length, afterData.length)} rows of the dataset</span>
              </div>
              <Button onClick={onClose} className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white">
                Close Preview
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
