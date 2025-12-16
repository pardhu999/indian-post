import { useState } from 'react';
import { X, Copy, Check, Rocket, Workflow, Settings } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../ui/dialog';
import { Button } from '../../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';

interface DeploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  modelName?: string;
}

export function DeploymentModal({ isOpen, onClose, modelName = 'Fraud Detection Model' }: DeploymentModalProps) {
  const [copied, setCopied] = useState(false);
  const [version, setVersion] = useState('v2.1');
  const apiEndpoint = 'https://api.indiapost.gov.in/ml/fraud-detection/predict';

  const handleCopy = () => {
    // Fallback method for copying text
    const textArea = document.createElement('textarea');
    textArea.value = apiEndpoint;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
    document.body.removeChild(textArea);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-[#0B1B34] border border-[#2a3441] text-gray-300">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-white">
            <Rocket className="w-5 h-5 text-[#F5C518]" />
            Deploy Model
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Model Info */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Model Name</label>
                <div className="text-sm text-gray-300">{modelName}</div>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Version</label>
                <Select value={version} onValueChange={setVersion}>
                  <SelectTrigger className="bg-[#0f1621] border-[#2a3441]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                    <SelectItem value="v2.1">v2.1 (Latest)</SelectItem>
                    <SelectItem value="v2.0">v2.0</SelectItem>
                    <SelectItem value="v1.9">v1.9</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* API Endpoint */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <label className="text-xs text-gray-400 mb-2 block">API Endpoint</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#0f1621] border border-[#2a3441] rounded px-3 py-2 text-sm font-mono text-gray-300">
                {apiEndpoint}
              </div>
              <Button
                size="sm"
                onClick={handleCopy}
                className="bg-[#1a2840] hover:bg-[#2a3441]"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Sample Request */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <label className="text-xs text-gray-400 mb-2 block">Sample Request</label>
            <pre className="bg-[#0f1621] border border-[#2a3441] rounded p-3 text-xs font-mono text-gray-300 overflow-x-auto">
{`curl -X POST "${apiEndpoint}" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "transaction_id": "TXN123456",
    "amount": 50000,
    "location": "Delhi",
    "customer_id": "CUST789"
  }'`}
            </pre>
          </div>

          {/* Sample Response */}
          <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
            <label className="text-xs text-gray-400 mb-2 block">Sample Response</label>
            <pre className="bg-[#0f1621] border border-[#2a3441] rounded p-3 text-xs font-mono text-gray-300 overflow-x-auto">
{`{
  "prediction": "fraud",
  "confidence": 0.978,
  "risk_score": 0.92,
  "factors": ["unusual_location", "high_amount"],
  "timestamp": "2024-11-06T14:23:45Z"
}`}
            </pre>
          </div>

          {/* Deployment Options */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Settings className="w-4 h-4 text-[#F5C518]" />
                <span className="text-sm font-medium">Deployment Settings</span>
              </div>
              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-gray-400">Enable auto-scaling</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="text-gray-400">Enable monitoring</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-gray-400">Enable A/B testing</span>
                </label>
              </div>
            </div>

            <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Workflow className="w-4 h-4 text-[#F5C518]" />
                <span className="text-sm font-medium">Convert to AI Agent</span>
              </div>
              <p className="text-xs text-gray-400 mb-3">
                Deploy this model as an autonomous AI agent that can execute actions automatically.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-[#F5C518] text-[#F5C518] hover:bg-[#F5C518]/10"
              >
                <Workflow className="w-4 h-4 mr-2" />
                Create Agent
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#2a3441]">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-[#2a3441] hover:bg-[#1a2840]"
            >
              Cancel
            </Button>
            <Button
              className="bg-[#C21807] hover:bg-[#A11505] text-white"
            >
              <Rocket className="w-4 h-4 mr-2" />
              Deploy to Production
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
