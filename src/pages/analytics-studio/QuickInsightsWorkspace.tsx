import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { 
  Sparkles,
  Send,
  Pin,
  Download,
  MessageCircle,
  TrendingUp,
  Clock,
  Star,
  MoreVertical,
  Copy,
  Share2,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Trash2,
  Info,
  LayoutDashboard,
  ExternalLink,
  Table2
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { quickInsightsApi } from '../../api/analytics/quickInsightsApi';
import { ExplainabilityPanel } from './ExplainabilityPanel';
import { PinToDashboardModal } from './PinToDashboardModal';
import { DownloadModal } from './DownloadModal';
import { addPinnedWidget, ensureDashboardId } from './analyticsPinnedStore';
import { FollowUpModal } from './FollowUpModal';
import { MoreOptionsMenu } from './MoreOptionsMenu';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ScatterChart,
  Scatter,
  RadialBarChart,
  RadialBar,
  Treemap,
  FunnelChart,
  Funnel
} from 'recharts';

/** Multicolor palette for analytics (bar, pie, etc.): blue, green, orange, purple, teal, pink, indigo, amber */
const CHART_COLORS = [
  '#0052FF', '#10B981', '#F59E0B', '#8B5CF6',
  '#06B6D4', '#EC4899', '#6366F1', '#EAB308'
] as const;
const CHART_BAR_COLORS = CHART_COLORS;

/** Format number for tooltip display */
function formatTooltipValue(value: unknown): string {
  if (value == null) return '—';
  if (typeof value === 'number') return Number.isInteger(value) ? value.toLocaleString() : value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  return String(value);
}

/** Human-readable label for axis/key (e.g. "month" → "Month") */
function formatAxisLabel(key: string): string {
  if (!key) return 'Category';
  const s = key.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

/** User-friendly label for a key (e.g. total_distance_km → Total distance (km), vehicle_no → Vehicle number) */
function formatKeyForDisplay(key: string): string {
  if (!key) return '';
  const withSpaces = key.replace(/_/g, ' ');
  const title = withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1).toLowerCase();
  if (key.toLowerCase().endsWith('_km')) return title.replace(/\s*km$/i, '') + ' (km)';
  if (key.toLowerCase().endsWith('_id')) return title.replace(/\s*id$/i, '') + ' (ID)';
  if (key.toLowerCase().endsWith('_no')) return title.replace(/\s*no$/i, '') + ' number';
  return title;
}

/** True when result is a single row with one primary numeric value (e.g. COUNT, SUM) — show as KPI */
function isSingleAggregateResult(rawResults: Record<string, unknown>[]): boolean {
  if (!rawResults || rawResults.length !== 1) return false;
  const row = rawResults[0] as Record<string, unknown>;
  const keys = Object.keys(row);
  if (keys.length === 0) return false;
  const firstVal = row[keys[0]];
  const isNumeric = typeof firstVal === 'number' || (typeof firstVal === 'string' && /^\d+(\.\d+)?$/.test(firstVal));
  if (keys.length === 1) return isNumeric;
  if (keys.length === 2) return isNumeric || typeof row[keys[1]] === 'number';
  return false;
}

/** Format a value for display (numbers with locale, etc.) */
function formatValueForDisplay(value: unknown): string {
  if (value == null) return '—';
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return value.toLocaleString();
    return value.toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 0 });
  }
  return String(value);
}

/**
 * Format backend answer for user-friendly display when it contains Python-style dict(s).
 * Returns structured summary + rows for neat alignment, or null to show raw answer.
 */
function formatAnswerForDisplay(answer: string): { summary: string; rows: { label: string; value: string }[] } | null {
  if (!answer || typeof answer !== 'string') return null;
  const parsed = parseAnswerToTable(answer);
  if (!parsed || parsed.length === 0) return null;
  const count = parsed.length;
  const summary = count === 1 ? 'Found 1 result.' : `Found ${count} results.`;
  const first = parsed[0] as Record<string, unknown>;
  const rows: { label: string; value: string }[] = Object.keys(first).map((key) => ({
    label: formatKeyForDisplay(key),
    value: formatValueForDisplay(first[key])
  }));
  return { summary, rows };
}

/**
 * Parse backend answer string when it contains Python-style list of dicts
 * (e.g. "Found 3 results: {'breakdown_type': 'abc', 'is_active': True}, ...").
 * Returns array of objects for table display, or null if not parseable.
 * Data comes only from the backend answer string — no mock data.
 */
function parseAnswerToTable(answer: string): Record<string, unknown>[] | null {
  if (!answer || typeof answer !== 'string') return null;
  const trimmed = answer.trim();
  const match = trimmed.match(/\b(?:found\s+)?\d*\s*results?\s*:?\s*(.+)/i);
  const body = match ? match[1].trim() : trimmed;
  if (!body || body.startsWith('{') === false && !body.includes('{')) return null;
  const objStrings: string[] = [];
  let start = body.indexOf('{');
  if (start === -1) return null;
  let depth = 0;
  let currentStart = start;
  for (let i = start; i < body.length; i++) {
    const ch = body[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        objStrings.push(body.slice(currentStart, i + 1));
        const next = body.indexOf('{', i + 1);
        currentStart = next === -1 ? -1 : next;
        if (currentStart === -1) break;
        i = currentStart - 1;
      }
    }
  }
  if (objStrings.length === 0) return null;
  const out: Record<string, unknown>[] = [];
  for (const s of objStrings) {
    const normalized = s
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false')
      .replace(/\bNone\b/g, 'null')
      .replace(/'/g, '"');
    try {
      const obj = JSON.parse(normalized) as Record<string, unknown>;
      out.push(obj);
    } catch {
      return null;
    }
  }
  return out.length > 0 ? out : null;
}

/**
 * Parse answer string for a simple comma-separated list (e.g. "Found 3 results: abc, Battery, string").
 * Used when backend returns output_type pie but no results array, so we can still render a pie chart.
 */
function parseAnswerToSimpleList(answer: string): string[] | null {
  if (!answer || typeof answer !== 'string') return null;
  const trimmed = answer.trim();
  const match = trimmed.match(/(?:found\s+\d+\s*results?\s*:?\s*|results?\s*:?\s*)(.+)/i);
  const rest = match ? match[1].trim() : trimmed;
  if (!rest) return null;
  const parts = rest.split(',').map((s) => s.trim()).filter(Boolean);
  return parts.length > 0 ? parts : null;
}

/** Custom tooltip for bar/line charts: clear category + aligned metric rows when user hovers over a bar/point */
function AnalyticsChartTooltip({
  active,
  payload,
  label,
  xKeyLabel = 'Category'
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: unknown; color: string; dataKey: string }>;
  label?: string;
  xKeyLabel?: string;
}) {
  if (!active || !payload?.length || label == null) return null;
  const categoryLabel = formatAxisLabel(xKeyLabel);
  return (
    <div className="rounded-lg border border-[#E5E9F0] bg-white px-4 py-3 shadow-lg shadow-black/8 min-w-[180px]">
      <div className="border-b border-[#E5E9F0] pb-2 mb-2">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">{categoryLabel}</div>
        <div className="text-sm font-semibold text-[#111827] mt-0.5">{formatTooltipValue(label)}</div>
      </div>
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
              <span className="text-xs text-[#6B7280] truncate">{entry.name}</span>
            </span>
            <span className="text-xs font-semibold text-[#111827] tabular-nums">{formatTooltipValue(entry.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Backend output_type → supported chart kind for UI. All backend types map to a renderable kind. */
export type ChartKind =
  | 'line'
  | 'area'
  | 'bar'
  | 'horizontal_bar'
  | 'stacked_bar'
  | 'grouped_bar'
  | 'histogram'
  | 'pie'
  | 'donut'
  | 'treemap'
  | 'scatter'
  | 'bubble'
  | 'heatmap'
  | 'box'
  | 'funnel'
  | 'waterfall'
  | 'gauge'
  | 'kpi'
  | 'table';

/**
 * Map backend output_type → ChartKind.
 * Backend can send: line, area, bar, horizontal_bar, stacked_bar, grouped_bar, histogram,
 * pie, donut, treemap, scatter, bubble, heatmap, box, funnel, waterfall, gauge, kpi, table.
 * All of these are supported: UI renders the matching analytics type.
 */
const BACKEND_OUTPUT_TO_CHART: Record<string, ChartKind> = {
  line: 'line',
  area: 'area',
  bar: 'bar',
  horizontal_bar: 'horizontal_bar',
  stacked_bar: 'stacked_bar',
  grouped_bar: 'grouped_bar',
  histogram: 'histogram',
  pie: 'pie',
  donut: 'donut',
  treemap: 'treemap',
  scatter: 'scatter',
  bubble: 'bubble',
  heatmap: 'heatmap',
  box: 'box',
  funnel: 'funnel',
  waterfall: 'waterfall',
  gauge: 'gauge',
  kpi: 'kpi',
  table: 'table',
  // Human-readable / API variants
  'line chart': 'line',
  'bar chart': 'bar',
  'pie chart': 'pie',
  'donut chart': 'donut',
  'scatter plot': 'scatter',
  'stacked bar chart': 'stacked_bar',
  'horizontal bar chart': 'horizontal_bar',
  'grouped bar chart': 'grouped_bar',
  'kpi cards': 'kpi',
  'kpi card': 'kpi',
  line_chart: 'line',
  bar_chart: 'bar',
  pie_chart: 'pie',
  donut_chart: 'donut',
  scatter_plot: 'scatter',
  stacked_bar_chart: 'stacked_bar',
  horizontal_bar_chart: 'horizontal_bar',
  kpi_cards: 'kpi',
  treemap_chart: 'treemap',
  funnel_chart: 'funnel',
  heat_map: 'heatmap',
  box_plot: 'box',
  waterfall_chart: 'waterfall',
};

function normalizeOutputType(outputType: string | undefined): ChartKind {
  if (!outputType || !outputType.trim()) return 'table';
  const key = outputType.toLowerCase().trim();
  const normalized = BACKEND_OUTPUT_TO_CHART[key];
  if (normalized) return normalized;
  const withUnderscore = key.replace(/\s+/g, '_');
  return BACKEND_OUTPUT_TO_CHART[withUnderscore] ?? 'table';
}

interface ResultCard {
  id: string;
  type: 'chart' | 'table' | 'kpi';
  title: string;
  data?: any;
  chartType?: ChartKind;
  xKey?: string;
  yKey?: string;
}

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  results: ResultCard[];
}

/** Modeling studio: per-db table selection for nlp-query-multi-db */
export type DatabaseSelectionItem = { db_id: string; table_names: string[] };

interface QuickInsightsWorkspaceProps {
  onNavigate?: (page: string, params?: any) => void;
  onBack?: () => void;
  selectedDbId?: string;
  metadataTableName?: string;
  sessionId?: string | null;
  /** When set, use nlp-query-multi-db (modeling studio) instead of nlp-query-by-db-id */
  databaseSelections?: DatabaseSelectionItem[];
  /** Table names from extract-metadata-multi-db response; used for @ mention list on Query page */
  metadataTableNames?: string[];
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  type: 'assistant',
  content: "Hi! I'm your AI analytics assistant. Ask me anything about your data and I'll create visualizations and insights instantly.",
  timestamp: new Date(),
  results: []
};

const CHAT_STORAGE_KEY_PREFIX = 'analytics_studio_chat_';

/** Chat storage key from backend session id only; no hardcoded default. */
function getChatStorageKey(sessionId: string | null | undefined, isMultiDb: boolean): string {
  return `${CHAT_STORAGE_KEY_PREFIX}${sessionId ?? ''}_${isMultiDb ? 'modeling' : 'quick'}`;
}

function restoreMessagesFromStorage(key: string): Message[] {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return [WELCOME_MESSAGE];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return [WELCOME_MESSAGE];
    return parsed.map((m: Record<string, unknown>) => ({
      id: String(m.id ?? ''),
      type: (m.type === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: String(m.content ?? ''),
      timestamp: m.timestamp ? new Date(m.timestamp as string) : new Date(),
      results: Array.isArray(m.results) ? (m.results as ResultCard[]) : [],
    }));
  } catch {
    return [WELCOME_MESSAGE];
  }
}

export function QuickInsightsWorkspace({ onNavigate, onBack, selectedDbId, metadataTableName, sessionId, databaseSelections, metadataTableNames }: QuickInsightsWorkspaceProps = {}) {
  const isMultiDb = Boolean(databaseSelections && databaseSelections.length > 0 && metadataTableName);
  const isSingleDb = Boolean(selectedDbId && metadataTableName);
  const hasApiContext = isSingleDb || isMultiDb;
  const chatStorageKey = getChatStorageKey(sessionId, isMultiDb);
  const [messages, setMessages] = useState<Message[]>(() =>
    restoreMessagesFromStorage(getChatStorageKey(sessionId, Boolean(databaseSelections?.length && metadataTableName)))
  );

  // Persist chat to sessionStorage when messages change (so Back from Pinned Dashboard shows old chat)
  useEffect(() => {
    try {
      sessionStorage.setItem(chatStorageKey, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [chatStorageKey, messages]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const promptInputRef = useRef<HTMLInputElement>(null);

  // @ list = second metadata tables (from Confirm when available). Query API uses first metadata (metadataTableName) only.
  const mentionTables = isMultiDb
    ? (metadataTableNames && metadataTableNames.length > 0
        ? [...new Set(metadataTableNames)].filter(Boolean).sort()
        : databaseSelections
          ? [...new Set(databaseSelections.flatMap((d) => d.table_names || []))].filter(Boolean).sort() as string[]
          : [])
    : [];
  const lastAt = inputValue.lastIndexOf('@');
  const mentionFilter = lastAt >= 0 ? inputValue.slice(lastAt + 1) : '';
  const mentionOpen = isMultiDb && lastAt >= 0;
  const filteredMentionTables = mentionOpen
    ? mentionTables.filter((t) => t.toLowerCase().includes(mentionFilter.toLowerCase()))
    : [];

  const handleInsertTableMention = (tableName: string) => {
    if (lastAt < 0) return;
    const before = inputValue.slice(0, lastAt);
    const after = inputValue.slice(lastAt + 1 + mentionFilter.length);
    const newValue = (before + tableName + ' ' + after).trimStart();
    setInputValue(newValue);
    setTimeout(() => promptInputRef.current?.focus(), 0);
  };

  const handlePromptKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (mentionOpen && e.key === 'Escape') {
      setInputValue((v) => v.slice(0, lastAt));
      return;
    }
    if (e.key === 'Enter') {
      if (mentionOpen && filteredMentionTables.length > 0) {
        handleInsertTableMention(filteredMentionTables[0]);
        e.preventDefault();
      } else {
        handleSendMessage();
      }
    }
  };
  const [explainPanelOpen, setExplainPanelOpen] = useState(false);
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null);
  const [selectedResultTitle, setSelectedResultTitle] = useState<string>('');

  const queryHistory = messages
    .filter((m) => m.type === 'user')
    .slice(-10)
    .reverse()
    .map((m) => ({ query: m.content, time: m.timestamp.toLocaleString(), pinned: false }));

  const savedQuestions: string[] = [];

  const handlePinToDashboard = (dashboardId: string, resultCard: ResultCard) => {
    const id = ensureDashboardId(dashboardId);
    addPinnedWidget(id, {
      type: resultCard.type,
      title: resultCard.title,
      chartType: resultCard.chartType,
      xKey: resultCard.xKey,
      yKey: resultCard.yKey,
      data: resultCard.data,
    });
    toast.success('Pinned to dashboard');
  };

  const handleSendMessage = async () => {
    const question = inputValue.trim();
    if (!question) return;

    if (isMultiDb && (!metadataTableName || !databaseSelections?.length)) {
      toast.error('Metadata not ready. Please go back to Table Selection and click Continue to Analysis.');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: question,
      timestamp: new Date(),
      results: []
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    if (hasApiContext && metadataTableName) {
      try {
        // Modeling: nlp-query-multi-db only. Quick: nlp-query-by-db-id. Same result shape (output_type, results, x_axis, y_axis) for analytics rendering.
        const response = isMultiDb && databaseSelections
          ? await quickInsightsApi.nlpQueryMultiDb(
              {
                database_selections: databaseSelections,
                metadata_table_name: metadataTableName,
                question,
                output_type: 'table',
              },
              sessionId ?? undefined
            )
          : await quickInsightsApi.nlpQueryByDbId(selectedDbId!, metadataTableName, question, sessionId ?? undefined);
        let rawResults = response.results ?? [];
        const content = typeof response.answer === 'string' ? response.answer : '';
        if (rawResults.length === 0 && content && (response.x_axis || response.y_axis)) {
          const fromAnswer = parseAnswerToTable(content);
          if (fromAnswer?.length) rawResults = fromAnswer;
        }
        const results: ResultCard[] = [];

        if (!response.success) {
          setMessages(prev => [...prev, {
            id: (Date.now() + 1).toString(),
            type: 'assistant',
            content,
            timestamp: new Date(),
            results: []
          }]);
          if (content) toast.error(content);
        } else {
        const keys0 = rawResults[0] ? Object.keys(rawResults[0]) : [];
        const xKey = response.x_axis || keys0[0] || '';
        const yKey = response.y_axis || (keys0.length > 1 ? keys0[1] : '');
        const chartKind = normalizeOutputType(response.output_type);
        const hasTwoKeys = xKey && yKey && xKey !== yKey;

        if (chartKind === 'kpi' && rawResults.length > 0) {
          const row = rawResults[0] as Record<string, unknown>;
          const value = row.value ?? row.total ?? row.count ?? row.amount ?? keys0[0] ? row[keys0[0]] : '';
          results.push({
            id: `result-${Date.now()}`,
            type: 'kpi',
            title: keys0[0] ? formatKeyForDisplay(keys0[0]) : 'Result',
            data: {
              value: formatValueForDisplay(value ?? ''),
              change: String(row.change ?? row.delta ?? '—'),
              trend: (row.trend as string) === 'down' ? 'down' : 'up',
              accentColor: CHART_COLORS[0]
            }
          });
        } else if (chartKind === 'table' && rawResults.length > 0 && isSingleAggregateResult(rawResults)) {
          const row = rawResults[0] as Record<string, unknown>;
          const valueKey = keys0[0];
          const value = valueKey ? row[valueKey] : '';
          results.push({
            id: `result-${Date.now()}`,
            type: 'kpi',
            title: valueKey ? formatKeyForDisplay(valueKey) : 'Result',
            data: {
              value: formatValueForDisplay(value ?? ''),
              change: String(row.change ?? row.delta ?? '—'),
              trend: (row.trend as string) === 'down' ? 'down' : 'up',
              accentColor: CHART_COLORS[0]
            }
          });
        } else if (chartKind === 'table' && rawResults.length > 0) {
          results.push({
            id: `result-${Date.now()}`,
            type: 'table',
            title: 'Result',
            data: rawResults
          });
        } else if (rawResults.length > 0 && hasTwoKeys) {
          results.push({
            id: `result-${Date.now()}`,
            type: 'chart',
            title: 'Result',
            chartType: chartKind,
            data: rawResults as Record<string, unknown>[],
            xKey,
            yKey
          });
        } else if ((chartKind === 'pie' || chartKind === 'donut') && rawResults.length > 0 && keys0.length >= 1) {
          const singleKey = keys0[0];
          const secondKey = keys0.length > 1 ? keys0[1] : null;
          const countKey = secondKey && (typeof (rawResults[0] as Record<string, unknown>)[secondKey] === 'number' || String((rawResults[0] as Record<string, unknown>)[secondKey]).match(/^\d+$/)) ? secondKey : null;
          let pieData: { name: string; count: number }[];
          if (countKey) {
            pieData = (rawResults as Record<string, unknown>[]).map((row) => ({
              name: String(row[singleKey] ?? ''),
              count: Number(row[countKey]) || 0
            }));
          } else {
            const agg = new Map<string, number>();
            (rawResults as Record<string, unknown>[]).forEach((row) => {
              const name = String(row[singleKey] ?? '');
              agg.set(name, (agg.get(name) || 0) + 1);
            });
            pieData = Array.from(agg.entries()).map(([name, count]) => ({ name, count }));
          }
          results.push({
            id: `result-${Date.now()}`,
            type: 'chart',
            title: 'Result',
            chartType: chartKind,
            data: pieData,
            xKey: 'name',
            yKey: 'count'
          });
        } else if (rawResults.length > 0 && keys0.length === 1) {
          const singleKey = keys0[0];
          const chartData = (rawResults as Record<string, unknown>[]).map((row) => ({
            name: String(row[singleKey] ?? ''),
            count: 1
          }));
          results.push({
            id: `result-${Date.now()}`,
            type: 'chart',
            title: 'Result',
            chartType: (chartKind === 'pie' || chartKind === 'donut') ? chartKind : 'bar',
            data: chartData,
            xKey: 'name',
            yKey: 'count'
          });
        } else if (rawResults.length > 0) {
          results.push({
            id: `result-${Date.now()}`,
            type: 'table',
            title: 'Result',
            data: rawResults
          });
        } else if (
          rawResults.length === 0 &&
          (chartKind === 'pie' || chartKind === 'donut' || chartKind === 'bar' || chartKind === 'line') &&
          content
        ) {
          const parsed = parseAnswerToSimpleList(content);
          if (parsed && parsed.length > 0) {
            const chartData = parsed.map((name) => ({ name, count: 1 }));
            results.push({
              id: `result-${Date.now()}`,
              type: 'chart',
              title: 'Result',
              chartType: (chartKind === 'pie' || chartKind === 'donut') ? chartKind : (chartKind === 'line' ? 'line' : 'bar'),
              data: chartData,
              xKey: 'name',
              yKey: 'count'
            });
          }
        }
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content,
          timestamp: new Date(),
          results
        };
        setMessages(prev => [...prev, assistantMessage]);
        toast.success('Query processed successfully');
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Query failed';
        const isMetadataError = /metadata not found|invalid format|metadata.*invalid/i.test(errorMessage);
        const suggestion = isMetadataError
          ? ' Go back to Table Selection, click Confirm to refresh metadata, then Continue to Analysis and try again.'
          : '';
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: `Sorry, I couldn't run that query: ${errorMessage}.${suggestion}`,
          timestamp: new Date(),
          results: []
        }]);
        const friendlyToast = isMetadataError
          ? 'Metadata issue. Please refresh Table Selection and try again.'
          : /fetch|network|timeout|failed to load/i.test(errorMessage)
            ? 'Could not run query. Please check your connection and try again.'
            : errorMessage;
        toast.error(friendlyToast);
      } finally {
        setIsTyping(false);
      }
    } else {
      const noContextMessage = isMultiDb
        ? 'Please go back to Table Selection and click Continue to Analysis. Then you can ask questions here.'
        : 'Please go to Data Source and Table Selection first. Then you can ask questions here.';
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: noContextMessage,
        timestamp: new Date(),
        results: []
      }]);
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#FAFBFC] via-[#F9FAFB] to-[#FAFBFC] flex overflow-hidden">
      {/* Left Sidebar - Query History */}
      <motion.div
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-80 bg-white border-r border-[#E5E9F0] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E5E9F0]">
          <div className="flex items-center gap-3 mb-1">
            {onBack && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="h-8 w-8 p-0 shrink-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
                title="Back to previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            )}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00A3FF] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-sm font-bold text-[#111827]">Quick Insights</h2>
          </div>
          <p className="text-xs text-[#9CA3AF]">Ask questions in natural language</p>
        </div>

        {/* Query History */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-6">
            <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2 mb-3">
              Recent Questions
            </div>
            <div className="space-y-1">
              {queryHistory.map((item, index) => (
                <button
                  key={index}
                  className="w-full group flex items-start gap-2 p-3 rounded-lg hover:bg-[#F3F5F9] transition-colors text-left"
                >
                  <Clock className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#374151] font-medium line-clamp-2">
                      {item.query}
                    </div>
                    <div className="text-[10px] text-[#9CA3AF] mt-1">{item.time}</div>
                  </div>
                  {item.pinned && (
                    <Pin className="w-3.5 h-3.5 text-[#0052FF] flex-shrink-0 fill-[#0052FF]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Saved Questions */}
          <div>
            <div className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2 mb-3 flex items-center gap-2">
              <Star className="w-3 h-3" />
              Saved Questions
            </div>
            <div className="space-y-1">
              {savedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(question)}
                  className="w-full group flex items-center gap-2 p-3 rounded-lg hover:bg-[#F0F4FF] transition-colors text-left"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#0052FF] flex-shrink-0" />
                  <span className="text-xs text-[#374151] font-medium flex-1">
                    {question}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-4 border-t border-[#E5E9F0] space-y-2">
          <Button
            onClick={() => onNavigate && onNavigate('pinned-dashboard')}
            className="w-full h-10 text-xs bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/20"
          >
            <LayoutDashboard className="w-4 h-4 mr-2" />
            View Pinned Dashboards
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
          <Button
            variant="outline"
            className="w-full h-9 text-xs"
            onClick={() => {
              setMessages([WELCOME_MESSAGE]);
              try {
                sessionStorage.setItem(chatStorageKey, JSON.stringify([WELCOME_MESSAGE]));
              } catch {
                // ignore
              }
              toast.success('History cleared');
            }}
          >
            <Trash2 className="w-3.5 h-3.5 mr-2" />
            Clear History
          </Button>
        </div>
      </motion.div>

      {/* Main Content - Conversation Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <AnimatePresence mode="popLayout">
              {messages.map((message, messageIndex) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: messageIndex * 0.1 }}
                >
                  {message.type === 'user' ? (
                    // User Message
                    <div className="flex justify-end">
                      <div className="max-w-2xl">
                        <Card className="p-4 bg-gradient-to-br from-[#0052FF] to-[#00A3FF] border-none shadow-lg shadow-blue-500/20">
                          <p className="text-sm text-white leading-relaxed">
                            {message.content}
                          </p>
                        </Card>
                        <div className="text-xs text-[#9CA3AF] mt-2 text-right">
                          {message.timestamp.toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Assistant Message
                    <div className="flex justify-start">
                      <div className="max-w-3xl w-full">
                        {/* AI Avatar & Message */}
                        <div className="flex gap-3 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <Card className="p-4 bg-white border-[#E5E9F0]">
                              {(() => {
                                const formatted = formatAnswerForDisplay(message.content);
                                if (formatted) {
                                  return (
                                    <div className="space-y-3">
                                      <p className="text-sm font-medium text-[#111827]">
                                        {formatted.summary}
                                      </p>
                                      <dl className="grid gap-2 sm:grid-cols-1">
                                        {formatted.rows.map(({ label, value }, i) => (
                                          <div key={i} className="flex flex-wrap items-baseline gap-2 py-1.5 border-b border-[#F3F4F6] last:border-0">
                                            <dt className="text-xs font-medium text-[#6B7280] min-w-[8rem]">{label}</dt>
                                            <dd className="text-sm text-[#111827] font-medium">{value}</dd>
                                          </div>
                                        ))}
                                      </dl>
                                    </div>
                                  );
                                }
                                return (
                                  <p className="text-sm text-[#374151] leading-relaxed whitespace-pre-line">
                                    {message.content}
                                  </p>
                                );
                              })()}
                            </Card>
                            <div className="text-xs text-[#9CA3AF] mt-2">
                              {message.timestamp.toLocaleTimeString('en-US', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Analytics: charts and tables */}
                        {message.results && message.results.length > 0 && (
                          <div className="ml-11 space-y-4 mt-4">
                            <div className="flex items-center gap-2 mb-2">
                              <BarChart3 className="w-4 h-4 text-[#0052FF]" />
                              <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Analytics</span>
                            </div>
                            {message.results.map((result, resultIndex) => (
                              <motion.div
                                key={result.id}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ 
                                  duration: 0.5, 
                                  delay: resultIndex * 0.15,
                                  type: "spring",
                                  stiffness: 100
                                }}
                              >
                                <ResultCardComponent 
                                  result={result}
                                  setExplainPanelOpen={setExplainPanelOpen}
                                  setSelectedResultId={setSelectedResultId}
                                  setSelectedResultTitle={setSelectedResultTitle}
                                  onPinToDashboard={handlePinToDashboard}
                                />
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <Card className="p-4 bg-white border-[#E5E9F0]">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-[#9CA3AF] rounded-full"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity, 
                            delay: i * 0.2 
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#9CA3AF]">Analyzing your data...</span>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>

        {/* Sticky Prompt Input Bar */}
        <div className="border-t border-[#E5E9F0] bg-white/80 backdrop-blur-lg">
          <div className="max-w-4xl mx-auto p-6">
            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-[#9CA3AF] font-medium">Try asking:</span>
                  {savedQuestions.slice(0, 3).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => setInputValue(question)}
                      className="px-3 py-1.5 bg-[#F3F5F9] hover:bg-[#F0F4FF] hover:text-[#0052FF] rounded-lg text-xs text-[#6B7280] transition-colors border border-transparent hover:border-[#D0DFFF]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Modeling studio: when user types @, show tables in a small card above the input */}
            {mentionOpen && (
              <div className="mb-3 w-full max-w-sm min-h-[140px] p-4 rounded-xl border border-[#E5E9F0] bg-white shadow-sm flex flex-col">
                <div className="flex items-center gap-2 mb-3 shrink-0">
                  <Table2 className="w-4 h-4 text-[#0052FF] shrink-0" />
                  <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Tables — click to add to query</span>
                </div>
                <div className="flex flex-col gap-2 overflow-y-auto min-h-0 flex-1">
                  {filteredMentionTables.length === 0 ? (
                    <span className="text-xs text-[#9CA3AF]">No tables match</span>
                  ) : (
                    filteredMentionTables.map((tableName) => (
                      <button
                        key={tableName}
                        type="button"
                        onClick={() => handleInsertTableMention(tableName)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#111827] bg-[#F3F5F9] hover:bg-[#E0E7FF] hover:text-[#0052FF] border border-[#E5E9F0] hover:border-[#C7D2FE] transition-colors text-left w-full"
                      >
                        <Table2 className="w-3.5 h-3.5 text-[#0052FF] shrink-0" />
                        {tableName}
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Input - Modeling studio: @ shows table list in card above */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white border-2 border-[#E5E9F0] rounded-xl hover:border-[#D0DFFF] focus-within:border-[#0052FF] transition-colors shadow-sm">
              <input
                ref={promptInputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handlePromptKeyDown}
                placeholder="Ask anything about your data... (e.g., Show revenue by product category)"
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                size="sm"
                className="h-9 px-4 bg-gradient-to-r from-[#0052FF] to-[#00A3FF] hover:from-[#0041CC] hover:to-[#0082CC] text-white font-semibold shadow-lg shadow-blue-500/30 disabled:opacity-40"
              >
                <Send className="w-4 h-4 mr-1.5" />
                Ask
              </Button>
            </div>

            {/* Helper Text */}
            <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${hasApiContext ? 'bg-[#10B981]' : 'bg-[#9CA3AF]'}`} />
                <span>{hasApiContext ? 'Connected' : 'Select a database to get started'}</span>
              </div>
              <div className="w-px h-3 bg-[#E5E9F0]" />
              <span>Press Enter to send</span>
            </div>
          </div>
        </div>
      </div>

      {/* Explainability Panel */}
      <ExplainabilityPanel
        isOpen={explainPanelOpen}
        onClose={() => setExplainPanelOpen(false)}
        resultId={selectedResultId || ''}
        resultTitle={selectedResultTitle}
      />
    </div>
  );
}

function ResultCardComponent({ result, setExplainPanelOpen, setSelectedResultId, setSelectedResultTitle, onPinToDashboard }: { result: ResultCard; setExplainPanelOpen: (open: boolean) => void; setSelectedResultId: (id: string | null) => void; setSelectedResultTitle: (title: string) => void; onPinToDashboard: (dashboardId: string, resultCard: ResultCard) => void }) {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  if (result.type === 'kpi') {
    const accentColor = (result.data as { accentColor?: string }).accentColor ?? CHART_COLORS[0];
    return (
      <Card className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-lg transition-all group relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l" style={{ backgroundColor: accentColor }} />
        <div className="flex items-start justify-between pl-3">
          <div ref={chartContainerRef}>
            <div className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: accentColor }}>
              {result.title}
            </div>
            <div className="text-3xl font-bold text-[#111827] mb-2">
              {result.data.value}
            </div>
            <Badge className={`${
              result.data.trend === 'up'
                ? 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]'
                : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
            }`}>
              <TrendingUp className="w-3 h-3 mr-1" />
              {result.data.change}
            </Badge>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <ActionButtons
              result={result}
              resultId={result.id}
              resultTitle={result.title}
              chartContainerRef={chartContainerRef}
              setExplainPanelOpen={setExplainPanelOpen}
              setSelectedResultId={setSelectedResultId}
              setSelectedResultTitle={setSelectedResultTitle}
              onPinToDashboard={onPinToDashboard}
            />
          </div>
        </div>
      </Card>
    );
  }

  if (result.type === 'table' && Array.isArray(result.data) && result.data.length > 0) {
    const keys = Object.keys(result.data[0] as object);
    return (
      <Card className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] transition-all group w-full">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-sm font-semibold text-[#111827]">{result.title}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <ActionButtons
              result={result}
              resultId={result.id}
              resultTitle={result.title}
              chartContainerRef={chartContainerRef}
              setExplainPanelOpen={setExplainPanelOpen}
              setSelectedResultId={setSelectedResultId}
              setSelectedResultTitle={setSelectedResultTitle}
              onPinToDashboard={onPinToDashboard}
            />
          </div>
        </div>
        <div ref={chartContainerRef} className="w-full overflow-auto rounded-lg border border-[#E5E9F0] bg-[#FAFBFC]" style={{ maxHeight: 'min(28rem, 65vh)' }}>
          <table className="w-full text-sm border-collapse">
            <thead className="sticky top-0 z-10 bg-[#F9FAFB] shadow-sm">
              <tr className="border-b border-[#E5E9F0]">
                {keys.map((k) => (
                  <th key={k} className="px-4 py-3 text-left font-semibold text-[#6B7280] whitespace-nowrap">{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(result.data as Record<string, unknown>[]).map((row, i) => (
                <tr key={i} className="border-b border-[#F3F5F9] hover:bg-white">
                  {keys.map((k) => (
                    <td key={k} className="px-4 py-2.5 text-[#374151] align-middle">{String(row[k] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    );
  }

  if (result.type === 'chart') {
    const xKey = result.xKey || 'month';
    const yKey = result.yKey || 'value';
    const dataKeys = result.data?.[0] ? Object.keys(result.data[0] as object).filter((k) => k !== xKey) : [yKey];
    const kind = result.chartType || 'bar';
    const barColors = CHART_BAR_COLORS;
    const axisProps = { tick: { fill: '#9CA3AF', fontSize: 12 }, axisLine: { stroke: '#E5E9F0' }, tickLine: false };
    const yAxisProps = { ...axisProps, axisLine: false };
    const tooltipProps = {
      content: <AnalyticsChartTooltip xKeyLabel={xKey} />,
      contentStyle: { backgroundColor: '#FFFFFF', border: '1px solid #E5E9F0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' },
      wrapperStyle: { outline: 'none' as const }
    };

    const renderChart = () => {
      if (kind === 'line') {
        return (
          <LineChart data={result.data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Line key={dk} type="monotone" dataKey={dk} name={dk === 'count' ? 'Count' : dk} stroke={barColors[i % barColors.length]} strokeWidth={2} dot={{ fill: barColors[i % barColors.length], r: 4 }} />
            ))}
          </LineChart>
        );
      }
      if (kind === 'area') {
        return (
          <AreaChart data={result.data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Area key={dk} type="monotone" dataKey={dk} name={dk === 'count' ? 'Count' : dk} stroke={barColors[i % barColors.length]} fill={barColors[i % barColors.length]} fillOpacity={0.4} />
            ))}
          </AreaChart>
        );
      }
      if (kind === 'horizontal_bar') {
        return (
          <BarChart data={result.data} layout="vertical" margin={{ left: 40 }} barCategoryGap="20%" barGap={8} barSize={24}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" horizontal={false} />
            <XAxis type="number" {...axisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <YAxis type="category" dataKey={xKey} width={80} {...axisProps} />
            <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={barColors[i % barColors.length]} radius={[0, 4, 4, 0]}>
                {dataKeys.length === 1 && result.data
                  ? (result.data as Record<string, unknown>[]).map((_, idx) => <Cell key={idx} fill={barColors[idx % barColors.length]} />)
                  : null}
              </Bar>
            ))}
          </BarChart>
        );
      }
      if (kind === 'stacked_bar') {
        return (
          <BarChart data={result.data} barCategoryGap="20%" barGap={4} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} stackId="stack" fill={barColors[i % barColors.length]} radius={[0, 0, 0, 0]} />
            ))}
          </BarChart>
        );
      }
      if (kind === 'pie' || kind === 'donut') {
        const pieData = (result.data as { name: string; count: number }[] | undefined) ?? [];
        const total = pieData.reduce((s, d) => s + d.count, 0);
        return (
          <PieChart>
            <Pie
              data={pieData}
              dataKey="count"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={kind === 'donut' ? 50 : 0}
              outerRadius={80}
              paddingAngle={2}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((_, idx) => (
                <Cell key={idx} fill={barColors[idx % barColors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipProps.contentStyle}
              formatter={(value: number) => [total ? `${value} (${((value / total) * 100).toFixed(0)}%)` : value, 'Count']}
              labelFormatter={(name) => name}
            />
            <Legend iconType="circle" />
          </PieChart>
        );
      }
      if (kind === 'scatter' || kind === 'bubble') {
        const thirdKey = result.data?.[0] && Object.keys(result.data[0] as object).length > 2
          ? Object.keys(result.data[0] as object).find((k) => k !== xKey && k !== yKey)
          : null;
        return (
          <ScatterChart margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" />
            <XAxis dataKey={xKey} name={xKey} {...axisProps} />
            <YAxis dataKey={yKey} name={yKey} {...yAxisProps} />
            {kind === 'bubble' && thirdKey && <ZAxis dataKey={thirdKey} range={[50, 400]} name={thirdKey} />}
            <Tooltip {...tooltipProps} cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Result" data={result.data} fill={barColors[0]} fillOpacity={0.7}>
              {kind === 'bubble' && (result.data as Record<string, unknown>[]).map((_, idx) => <Cell key={idx} fill={barColors[idx % barColors.length]} />)}
            </Scatter>
          </ScatterChart>
        );
      }
      if (kind === 'gauge') {
        const gaugeData = (result.data as { name: string; count: number }[] | undefined)?.slice(0, 1);
        const value = gaugeData?.[0]?.count ?? (result.data as Record<string, unknown>[])?.[0]?.[yKey];
        const num = typeof value === 'number' ? value : Number(value) || 0;
        const max = Math.max(num * 1.5, 100);
        const gaugePct = Math.min(100, (num / max) * 100);
        return (
          <RadialBarChart innerRadius="60%" outerRadius="100%" data={[{ name: 'Value', value: gaugePct, fill: barColors[0] }]} startAngle={180} endAngle={0}>
            <RadialBar background dataKey="value" cornerRadius={8} />
            <Tooltip content={<AnalyticsChartTooltip xKeyLabel="Value" />} contentStyle={tooltipProps.contentStyle} />
            <Legend content={() => <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#111827" fontSize={20} fontWeight="bold">{String(num)}</text>} />
          </RadialBarChart>
        );
      }
      if (kind === 'treemap') {
        const raw = (result.data as Record<string, unknown>[]) ?? [];
        const treemapData = raw.map((row) => ({
          name: String(row[xKey] ?? ''),
          size: Number(row[yKey] ?? row[dataKeys[0]] ?? 0) || 0
        })).filter((d) => d.size > 0);
        return (
          <Treemap
            data={treemapData.length ? treemapData : [{ name: 'No data', size: 1 }]}
            dataKey="size"
            nameKey="name"
            aspectRatio={4 / 3}
            stroke="#fff"
            fill={barColors[0]}
          >
            <Tooltip contentStyle={tooltipProps.contentStyle} formatter={(value: number) => [value, 'Size']} />
          </Treemap>
        );
      }
      if (kind === 'funnel') {
        const funnelData = (result.data as Record<string, unknown>[]) ?? [];
        const valueKey = dataKeys[0] ?? yKey;
        return (
          <FunnelChart data={funnelData} margin={{ top: 12, right: 12, bottom: 12, left: 12 }}>
            <Tooltip {...tooltipProps} />
            <Funnel dataKey={valueKey} nameKey={xKey} isAnimationActive>
              {funnelData.map((_, idx) => (
                <Cell key={idx} fill={barColors[idx % barColors.length]} />
              ))}
            </Funnel>
          </FunnelChart>
        );
      }
      if (kind === 'heatmap') {
        const rows = (result.data as Record<string, unknown>[]) ?? [];
        const rowKey = xKey;
        const colKeys = rows[0] ? Object.keys(rows[0] as object).filter((k) => k !== rowKey && typeof (rows[0] as Record<string, unknown>)[k] === 'number') : [];
        const numCols = colKeys.length || 1;
        const maxVal = Math.max(1, ...rows.flatMap((r) => colKeys.map((k) => Number((r as Record<string, unknown>)[k]) || 0)));
        return (
          <div className="w-full h-full flex flex-col rounded-lg overflow-hidden border border-[#E5E9F0]">
            {rows.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-[#6B7280] text-sm">No data</div>
            ) : (
              <>
                <div className="grid gap-px bg-[#E5E9F0]" style={{ gridTemplateColumns: `120px repeat(${numCols}, 1fr)` }}>
                  <div className="bg-[#F9FAFB] px-2 py-2 text-xs font-semibold text-[#6B7280] border-b border-[#E5E9F0]">&nbsp;</div>
                  {colKeys.map((k) => (
                    <div key={k} className="bg-[#F9FAFB] px-2 py-2 text-xs font-semibold text-[#6B7280] truncate text-center border-b border-[#E5E9F0]">{k}</div>
                  ))}
                </div>
                <div className="flex-1 overflow-auto min-h-0">
                  {rows.map((row, ri) => (
                    <div key={ri} className="grid gap-px bg-[#E5E9F0]" style={{ gridTemplateColumns: `120px repeat(${numCols}, 1fr)` }}>
                      <div className="bg-white px-2 py-1.5 text-xs text-[#374151] truncate border-r border-[#E5E9F0]">{String((row as Record<string, unknown>)[rowKey] ?? '')}</div>
                      {colKeys.map((k) => {
                        const v = Number((row as Record<string, unknown>)[k]) || 0;
                        const pct = maxVal ? (v / maxVal) * 100 : 0;
                        const fill = pct >= 75 ? barColors[0] : pct >= 50 ? barColors[1] : pct >= 25 ? barColors[2] : '#F3F5F9';
                        return (
                          <div key={k} className="px-2 py-1.5 text-xs text-[#374151] text-center border-r border-[#E5E9F0]" style={{ backgroundColor: fill }} title={`${k}: ${v}`}>
                            {v}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      }
      if (kind === 'box') {
        return (
          <BarChart data={result.data} barCategoryGap="20%" barGap={8} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={barColors[i % barColors.length]} radius={[2, 2, 0, 0]} />
            ))}
          </BarChart>
        );
      }
      if (kind === 'waterfall') {
        return (
          <BarChart data={result.data} barCategoryGap="16%" barGap={4} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} stackId="waterfall" fill={barColors[i % barColors.length]} radius={[0, 0, 0, 0]} />
            ))}
          </BarChart>
        );
      }
      if (kind === 'bar' || kind === 'grouped_bar' || kind === 'histogram') {
        return (
          <BarChart data={result.data} barCategoryGap="20%" barGap={8} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
            <XAxis dataKey={xKey} {...axisProps} />
            <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
            <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
            <Legend iconType="circle" />
            {dataKeys.map((dk, i) => (
              <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={barColors[i % barColors.length]} radius={[4, 4, 0, 0]}>
                {dataKeys.length === 1 && result.data
                  ? (result.data as Record<string, unknown>[]).map((_, idx) => <Cell key={idx} fill={barColors[idx % barColors.length]} />)
                  : null}
              </Bar>
            ))}
          </BarChart>
        );
      }
      return (
        <BarChart data={result.data} barCategoryGap="20%" barGap={8} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F9" vertical={false} />
          <XAxis dataKey={xKey} {...axisProps} />
          <YAxis {...yAxisProps} tickFormatter={(v) => (typeof v === 'number' ? v.toLocaleString() : v)} />
          <Tooltip {...tooltipProps} cursor={{ fill: '#F3F5F9' }} />
          <Legend iconType="circle" />
          {dataKeys.map((dk, i) => (
            <Bar key={dk} dataKey={dk} name={dk === 'count' ? 'Count' : dk} fill={barColors[i % barColors.length]} radius={[4, 4, 0, 0]} />
          ))}
        </BarChart>
      );
    };

    return (
      <Card className="p-5 bg-white border-[#E5E9F0] hover:border-[#D0DFFF] hover:shadow-lg transition-all group">
        <div className="flex items-start justify-between mb-4">
          <div ref={chartContainerRef} className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-[#111827] mb-2">{result.title}</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                {renderChart()}
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <ActionButtons result={result} resultId={result.id} resultTitle={result.title} chartContainerRef={chartContainerRef} setExplainPanelOpen={setExplainPanelOpen} setSelectedResultId={setSelectedResultId} setSelectedResultTitle={setSelectedResultTitle} onPinToDashboard={onPinToDashboard} />
          </div>
        </div>
      </Card>
    );
  }

  return null;
}

function ActionButtons({
  result,
  resultId,
  resultTitle,
  chartContainerRef,
  setExplainPanelOpen,
  setSelectedResultId,
  setSelectedResultTitle,
  onPinToDashboard
}: {
  result: ResultCard;
  resultId: string;
  resultTitle: string;
  chartContainerRef?: React.RefObject<HTMLElement | null>;
  setExplainPanelOpen: (open: boolean) => void;
  setSelectedResultId: (id: string | null) => void;
  setSelectedResultTitle: (title: string) => void;
  onPinToDashboard: (dashboardId: string, resultCard: ResultCard) => void;
}) {
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [followUpModalOpen, setFollowUpModalOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement | null>(null);

  const handlePin = (dashboardId: string) => {
    onPinToDashboard(dashboardId, result);
    setPinModalOpen(false);
  };

  const handleFollowup = (question: string) => {
    setFollowUpModalOpen(false);
    // Add the follow-up question to the chat (e.g. append to messages)
  };

  useEffect(() => {
    if (!resultId) return;
    setFollowUpModalOpen(false);
    setMoreMenuOpen(false);
  }, [resultId]);

  const handleMoreAction = (action: string) => {
    setMoreMenuOpen(false);
    switch (action) {
      case 'copy':
        // Copy data to clipboard
        break;
      case 'share':
        // Copy share link
        break;
      case 'embed':
        // Copy embed code
        break;
      case 'delete':
        // Delete the result
        break;
      // ... handle other actions
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setPinModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Pin to dashboard"
      >
        <Pin className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setDownloadModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Download"
      >
        <Download className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setFollowUpModalOpen(true)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Ask follow-up"
      >
        <MessageCircle className="w-3.5 h-3.5" />
      </Button>
      <Button
        ref={moreButtonRef}
        variant="ghost"
        size="sm"
        onClick={() => setMoreMenuOpen(!moreMenuOpen)}
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="More options"
      >
        <MoreVertical className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-[#6B7280] hover:text-[#0052FF] hover:bg-[#F0F4FF]"
        title="Explain"
        onClick={() => {
          setExplainPanelOpen(true);
          setSelectedResultId(resultId);
          setSelectedResultTitle(resultTitle);
        }}
      >
        <Info className="w-3.5 h-3.5" />
      </Button>

      {/* Modals */}
      <PinToDashboardModal
        isOpen={pinModalOpen}
        onClose={() => setPinModalOpen(false)}
        resultTitle={resultTitle}
        onPin={handlePin}
      />

      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        resultTitle={resultTitle}
        resultType={result.type === 'kpi' ? 'kpi' : result.type === 'table' ? 'table' : 'chart'}
        resultData={result.data}
        chartContainerRef={chartContainerRef}
      />

      <FollowUpModal
        isOpen={followUpModalOpen}
        onClose={() => setFollowUpModalOpen(false)}
        resultTitle={resultTitle}
        onAskFollowup={handleFollowup}
      />

      <MoreOptionsMenu
        isOpen={moreMenuOpen}
        onClose={() => setMoreMenuOpen(false)}
        resultId={resultId}
        resultTitle={resultTitle}
        onAction={handleMoreAction}
        buttonRef={moreButtonRef as React.RefObject<HTMLButtonElement>}
      />
    </>
  );
}