import { useState, useEffect } from 'react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { 
  Activity, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  TrendingUp,
  CheckCircle2,
  XCircle,
  Eye
} from 'lucide-react';

interface ObservabilityScreenProps {
  agentData: any;
}

export function ObservabilityScreen({ agentData }: ObservabilityScreenProps) {
  const [metrics, setMetrics] = useState({
    latency: { current: 0, trend: 0 },
    errors: { current: 0, trend: 0 },
    requests: { current: 0, trend: 0 },
    cpu: { current: 0, trend: 0 }
  });

  const [pods, setPods] = useState([
    { id: 'pod-1', status: 'running', cpu: 0, memory: 0, restarts: 0 },
    { id: 'pod-2', status: 'running', cpu: 0, memory: 0, restarts: 0 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        latency: { 
          current: 120 + Math.random() * 50, 
          trend: (Math.random() - 0.5) * 10 
        },
        errors: { 
          current: Math.floor(Math.random() * 5), 
          trend: (Math.random() - 0.5) * 2 
        },
        requests: { 
          current: 850 + Math.floor(Math.random() * 200), 
          trend: (Math.random() - 0.5) * 50 
        },
        cpu: { 
          current: 35 + Math.random() * 20, 
          trend: (Math.random() - 0.5) * 5 
        }
      });

      setPods(prev => prev.map(pod => ({
        ...pod,
        cpu: 30 + Math.random() * 40,
        memory: 40 + Math.random() * 30
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const metricCards = [
    {
      label: 'Avg Latency',
      value: `${metrics.latency.current.toFixed(0)}ms`,
      trend: metrics.latency.trend,
      icon: Clock,
      color: 'text-blue-600'
    },
    {
      label: 'Error Rate',
      value: `${metrics.errors.current.toFixed(1)}%`,
      trend: metrics.errors.trend,
      icon: AlertTriangle,
      color: 'text-amber-600'
    },
    {
      label: 'Requests/min',
      value: metrics.requests.current.toFixed(0),
      trend: metrics.requests.trend,
      icon: Activity,
      color: 'text-green-600'
    },
    {
      label: 'CPU Usage',
      value: `${metrics.cpu.current.toFixed(0)}%`,
      trend: metrics.cpu.trend,
      icon: Cpu,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="h-full p-4 sm:p-6 lg:p-8 overflow-y-auto bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        <div>
          <h2 className="text-gray-900 text-2xl font-semibold mb-2">Observability Dashboard</h2>
          <p className="text-gray-600 text-sm">
            Real-time metrics and health monitoring for deployed agent
          </p>
        </div>

        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-gray-900 font-semibold">Agent Status: Live</h3>
                <p className="text-gray-600 text-sm">
                  Agent ID: <span className="text-[#3B82F6] font-mono">{agentData.agentId}</span>
                </p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-600 border-green-500/30 px-3 py-1">
              HEALTHY
            </Badge>
          </div>
        </Card>

        <div className="grid grid-cols-4 gap-4">
          {metricCards.map((metric) => {
            const Icon = metric.icon;
            const isPositiveTrend = metric.trend > 0;

            return (
              <Card key={metric.label} className="bg-white border-gray-200 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-5 h-5 ${metric.color}`} />
                  <div className={`flex items-center gap-1 text-xs ${
                    isPositiveTrend ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`w-3 h-3 ${isPositiveTrend ? '' : 'rotate-180'}`} />
                    <span>{Math.abs(metric.trend).toFixed(1)}%</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                <div className="text-xs text-gray-500">{metric.label}</div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            <h3 className="text-gray-900 font-semibold mb-4">Latency Trend (Last Hour)</h3>
            <div className="h-48 flex items-end justify-between gap-2">
              {Array.from({ length: 20 }).map((_, i) => {
                const height = 30 + Math.random() * 70;
                return (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-[#3B82F6] to-[#2563EB] rounded-t"
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>1h ago</span>
              <span>Now</span>
            </div>
          </Card>

          <Card className="bg-white border-gray-200 p-6 shadow-sm">
            <h3 className="text-gray-900 font-semibold mb-4">Error Rate (Last Hour)</h3>
            <div className="h-48 flex items-end justify-between gap-2">
              {Array.from({ length: 20 }).map((_, i) => {
                const height = Math.random() * 40;
                return (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-amber-500 to-amber-400 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>1h ago</span>
              <span>Now</span>
            </div>
          </Card>
        </div>

        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4">Pod Health</h3>
          <div className="space-y-3">
            {pods.map((pod) => (
              <div key={pod.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-gray-900 font-mono text-sm">{pod.id}</span>
                    <Badge className="bg-green-500/20 text-green-600 border-green-500/30 text-xs">
                      {pod.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500">
                    Restarts: {pod.restarts}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">CPU</span>
                      <span className="text-xs text-gray-900 font-mono">{pod.cpu.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-300"
                        style={{ width: `${pod.cpu}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">Memory</span>
                      <span className="text-xs text-gray-900 font-mono">{pod.memory.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all duration-300"
                        style={{ width: `${pod.memory}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-white border-gray-200 p-6 shadow-sm">
          <h3 className="text-gray-900 font-semibold mb-4">Recent Events</h3>
          <div className="space-y-2">
            {[
              { type: 'success', message: 'Pod scaled to 3 replicas', time: '2m ago' },
              { type: 'info', message: 'Health check passed', time: '5m ago' },
              { type: 'success', message: 'Deployment completed successfully', time: '12m ago' },
              { type: 'warning', message: 'High latency detected on pod-2', time: '18m ago' }
            ].map((event, i) => {
              const colors = {
                success: 'text-green-600',
                info: 'text-blue-600',
                warning: 'text-amber-600',
                error: 'text-red-600'
              };

              return (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className={`w-2 h-2 rounded-full ${
                    event.type === 'success' ? 'bg-green-500' :
                    event.type === 'info' ? 'bg-blue-500' :
                    event.type === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                  }`} />
                  <span className={`text-sm flex-1 ${colors[event.type as keyof typeof colors]}`}>
                    {event.message}
                  </span>
                  <span className="text-xs text-gray-500">{event.time}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}