import { motion, AnimatePresence } from 'motion/react';
import { X, LayoutDashboard, Plus, Check, Folder, Star } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { useState } from 'react';

interface PinToDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  resultTitle: string;
  onPin: (dashboardId: string) => void;
}

export function PinToDashboardModal({
  isOpen,
  onClose,
  resultTitle,
  onPin
}: PinToDashboardModalProps) {
  const [selectedDashboard, setSelectedDashboard] = useState<string | null>(null);
  const [showNewDashboard, setShowNewDashboard] = useState(false);
  const [newDashboardName, setNewDashboardName] = useState('');

  const dashboards = [
    { id: '1', name: 'Executive Overview', widgets: 12, starred: true },
    { id: '2', name: 'Revenue Analytics', widgets: 8, starred: false },
    { id: '3', name: 'Customer Insights', widgets: 15, starred: true },
    { id: '4', name: 'Operational Metrics', widgets: 6, starred: false },
    { id: '5', name: 'Regional Performance', widgets: 10, starred: false },
  ];

  const handlePin = () => {
    if (selectedDashboard) {
      onPin(selectedDashboard);
      onClose();
    }
  };

  const handleCreateAndPin = () => {
    if (newDashboardName.trim()) {
      // Create new dashboard and pin
      onPin('new-' + Date.now());
      onClose();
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
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">Pin to Dashboard</h2>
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
              {!showNewDashboard ? (
                <>
                  {/* Existing Dashboards */}
                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                      Select Dashboard
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {dashboards.map((dashboard) => (
                        <button
                          key={dashboard.id}
                          onClick={() => setSelectedDashboard(dashboard.id)}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            selectedDashboard === dashboard.id
                              ? 'border-[#0052FF] bg-[#F0F4FF]'
                              : 'border-[#E5E9F0] hover:border-[#D0DFFF] bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                selectedDashboard === dashboard.id
                                  ? 'bg-[#0052FF]'
                                  : 'bg-[#F3F5F9]'
                              }`}>
                                {selectedDashboard === dashboard.id ? (
                                  <Check className="w-5 h-5 text-white" />
                                ) : (
                                  <Folder className="w-5 h-5 text-[#6B7280]" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-[#111827]">
                                    {dashboard.name}
                                  </span>
                                  {dashboard.starred && (
                                    <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                                  )}
                                </div>
                                <span className="text-xs text-[#6B7280]">
                                  {dashboard.widgets} widgets
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Create New Dashboard Button */}
                  <button
                    onClick={() => setShowNewDashboard(true)}
                    className="w-full p-4 rounded-xl border-2 border-dashed border-[#D0DFFF] bg-[#F9FAFB] hover:bg-[#F0F4FF] hover:border-[#0052FF] transition-all"
                  >
                    <div className="flex items-center justify-center gap-2 text-[#0052FF]">
                      <Plus className="w-5 h-5" />
                      <span className="text-sm font-semibold">Create New Dashboard</span>
                    </div>
                  </button>
                </>
              ) : (
                /* New Dashboard Form */
                <div>
                  <h3 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
                    New Dashboard
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-[#374151] mb-2 block">
                        Dashboard Name
                      </label>
                      <input
                        type="text"
                        value={newDashboardName}
                        onChange={(e) => setNewDashboardName(e.target.value)}
                        placeholder="e.g., Sales Performance Q1"
                        className="w-full px-4 py-3 border-2 border-[#E5E9F0] rounded-xl focus:border-[#0052FF] focus:outline-none text-sm"
                        autoFocus
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => setShowNewDashboard(false)}
                        variant="outline"
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleCreateAndPin}
                        disabled={!newDashboardName.trim()}
                        className="flex-1 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create & Pin
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {!showNewDashboard && (
              <div className="p-4 border-t border-[#E5E9F0] bg-[#F9FAFB] flex items-center justify-between">
                <p className="text-xs text-[#6B7280]">
                  {selectedDashboard ? 'Widget will be added to the selected dashboard' : 'Select a dashboard to continue'}
                </p>
                <Button
                  onClick={handlePin}
                  disabled={!selectedDashboard}
                  className="bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white"
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Pin Widget
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
