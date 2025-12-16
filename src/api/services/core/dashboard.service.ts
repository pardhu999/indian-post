/**
 * Dashboard API Service
 * Handles all dashboard-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse } from '../../types/common';

/**
 * Dashboard Overview Data
 */
export interface DashboardOverview {
  totalKpis: number;
  activeAlerts: number;
  recentActivity: ActivityItem[];
  trends: TrendData[];
}

export interface ActivityItem {
  id: string;
  type: string;
  message: string;
  timestamp: string;
  icon?: string;
}

export interface TrendData {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

/**
 * KPI Data
 */
export interface KPIData {
  id: string;
  label: string;
  value: number | string;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon?: string;
  color?: string;
}

/**
 * Dashboard Service
 */
export const dashboardService = {
  /**
   * Get dashboard overview
   */
  async getOverview(): Promise<DashboardOverview> {
    const response = await apiClient.get<ApiResponse<DashboardOverview>>(
      API_ENDPOINTS.DASHBOARD.OVERVIEW
    );
    return response.data.data;
  },

  /**
   * Get dashboard KPIs
   */
  async getKPIs(): Promise<KPIData[]> {
    const response = await apiClient.get<ApiResponse<KPIData[]>>(
      API_ENDPOINTS.DASHBOARD.KPIS
    );
    return response.data.data;
  },

  /**
   * Get dashboard metrics
   */
  async getMetrics(params?: { dateRange?: { start: string; end: string } }): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_ENDPOINTS.DASHBOARD.METRICS,
      { params }
    );
    return response.data.data;
  },

  /**
   * Get recent activity
   */
  async getActivity(limit?: number): Promise<ActivityItem[]> {
    const response = await apiClient.get<ApiResponse<ActivityItem[]>>(
      API_ENDPOINTS.DASHBOARD.ACTIVITY,
      { params: { limit } }
    );
    return response.data.data;
  },
};

export default dashboardService;

