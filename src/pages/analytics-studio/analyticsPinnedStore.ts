/**
 * Store for pinned analytics dashboards and widgets.
 * Uses localStorage so data persists across sessions. No hardcoded data.
 */

const STORAGE_KEY_DASHBOARDS = 'analytics-pinned-dashboards';
const STORAGE_KEY_WIDGETS = 'analytics-pinned-widgets';

export interface StoredDashboard {
  id: string;
  name: string;
  createdAt: string;
  widgetCount: number;
}

export interface StoredWidget {
  id: string;
  dashboardId: string;
  type: 'chart' | 'table' | 'kpi';
  title: string;
  chartType?: string;
  xKey?: string;
  yKey?: string;
  data?: unknown;
  pinnedAt: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function getDashboards(): StoredDashboard[] {
  const list = readJson<StoredDashboard[]>(STORAGE_KEY_DASHBOARDS, []);
  const dashboards = Array.isArray(list) ? list : [];
  const widgets = getPinnedWidgets();
  return dashboards.map((d) => ({
    ...d,
    widgetCount: widgets.filter((w) => w.dashboardId === d.id).length,
  }));
}

export function getPinnedWidgets(): StoredWidget[] {
  const list = readJson<StoredWidget[]>(STORAGE_KEY_WIDGETS, []);
  return Array.isArray(list) ? list : [];
}

export function getWidgetsByDashboard(dashboardId: string): StoredWidget[] {
  return getPinnedWidgets().filter((w) => w.dashboardId === dashboardId);
}

export function addDashboard(name: string): StoredDashboard {
  const dashboards = getDashboards();
  const id = 'dash-' + Date.now();
  const newDash: StoredDashboard = {
    id,
    name: name.trim() || 'Untitled Dashboard',
    createdAt: new Date().toISOString(),
    widgetCount: 0,
  };
  dashboards.push(newDash);
  writeJson(STORAGE_KEY_DASHBOARDS, dashboards);
  return newDash;
}

export function addPinnedWidget(
  dashboardId: string,
  widget: Omit<StoredWidget, 'id' | 'dashboardId' | 'pinnedAt'>
): StoredWidget {
  const widgets = getPinnedWidgets();
  const id = `widget-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const newWidget: StoredWidget = {
    ...widget,
    id,
    dashboardId,
    pinnedAt: new Date().toISOString(),
  };
  widgets.push(newWidget);
  writeJson(STORAGE_KEY_WIDGETS, widgets);
  const dashboards = getDashboards().map((d) => ({
    ...d,
    widgetCount: widgets.filter((w) => w.dashboardId === d.id).length,
  }));
  writeJson(STORAGE_KEY_DASHBOARDS, dashboards);
  return newWidget;
}

export function ensureDashboardId(dashboardId: string): string {
  if (dashboardId.startsWith('new-')) {
    const name = 'My Dashboard ' + new Date().toLocaleDateString();
    const d = addDashboard(name);
    return d.id;
  }
  return dashboardId;
}

export function deleteWidget(widgetId: string): void {
  const widgets = getPinnedWidgets().filter((w) => w.id !== widgetId);
  writeJson(STORAGE_KEY_WIDGETS, widgets);
  const dashboards = getDashboards().map((d) => ({
    ...d,
    widgetCount: widgets.filter((w) => w.dashboardId === d.id).length,
  }));
  writeJson(STORAGE_KEY_DASHBOARDS, dashboards);
}

export function deleteDashboard(dashboardId: string): void {
  const widgets = getPinnedWidgets().filter((w) => w.dashboardId !== dashboardId);
  writeJson(STORAGE_KEY_WIDGETS, widgets);
  const dashboards = getDashboards().filter((d) => d.id !== dashboardId).map((d) => ({
    ...d,
    widgetCount: widgets.filter((w) => w.dashboardId === d.id).length,
  }));
  writeJson(STORAGE_KEY_DASHBOARDS, dashboards);
}
