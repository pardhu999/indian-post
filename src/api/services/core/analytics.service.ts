/**
 * Analytics API Service
 * Handles analytics and reporting API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse, QueryParams } from '../../types/common';

/**
 * Analytics Query Request
 */
export interface AnalyticsQueryRequest {
  query: string;
  filters?: Record<string, any>;
  dateRange?: {
    start: string;
    end: string;
  };
}

/**
 * Analytics Query Response
 */
export interface AnalyticsQueryResponse {
  results: any[];
  insights: string[];
  visualizations: VisualizationData[];
  executionTime: number;
}

export interface VisualizationData {
  type: 'bar' | 'line' | 'pie' | 'table';
  data: any;
  config?: any;
}

/**
 * Analytics Service
 */
export const analyticsService = {
  /**
   * Execute natural language query
   */
  async query(request: AnalyticsQueryRequest): Promise<AnalyticsQueryResponse> {
    const response = await apiClient.post<ApiResponse<AnalyticsQueryResponse>>(
      API_ENDPOINTS.ANALYTICS.QUERY,
      request
    );
    return response.data.data;
  },

  /**
   * Get AI-powered insights
   */
  async getInsights(params?: QueryParams): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      API_ENDPOINTS.ANALYTICS.INSIGHTS,
      { params }
    );
    return response.data.data;
  },

  /**
   * Generate report
   */
  async generateReport(params: {
    type: string;
    filters?: Record<string, any>;
    format?: 'pdf' | 'excel' | 'csv';
  }): Promise<Blob> {
    const response = await apiClient.post(
      API_ENDPOINTS.ANALYTICS.REPORTS,
      params,
      { responseType: 'blob' }
    );
    return response.data;
  },

  /**
   * Export data
   */
  async exportData(params: {
    query: string;
    format: 'csv' | 'excel' | 'json';
  }): Promise<Blob> {
    const response = await apiClient.post(
      API_ENDPOINTS.ANALYTICS.EXPORT,
      params,
      { responseType: 'blob' }
    );
    return response.data;
  },
};

export default analyticsService;

