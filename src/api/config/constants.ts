/**
 * API Configuration Constants
 * Centralized configuration for API endpoints and settings
 */

/**
 * Base API URL for all backend services
 */
export const BASE_API_URL = 'http://192.168.100.193:8000';

/**
 * API Endpoints
 * Previously hardcoded here, now provided dynamically from the backend.
 * We keep a minimal structure so existing imports of `API_ENDPOINTS` do not break.
 */
export const API_ENDPOINTS = {
  DASHBOARD: {
    OVERVIEW: '/dashboard/overview',
    KPIS: '/dashboard/kpis',
    METRICS: '/dashboard/metrics',
    ACTIVITY: '/dashboard/activity',
  },
  // Complaints domain endpoints
  COMPLAINTS: {
    LIST: '/complaints',
    CREATE: '/complaints',
    GET: (id: string) => `/complaints/${id}`,
    UPDATE: (id: string) => `/complaints/${id}`,
    RESOLVE: (id: string) => `/complaints/${id}/resolve`,
  },
  // Add other domain endpoint groups here as needed
};

