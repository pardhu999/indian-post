/**
 * API Client (Backend Integration Removed)
 *
 * This file originally implemented a fetch-based client pointing to the
 * India Post backend. The network integration has now been disabled so
 * that the rest of the application can compile and run without making
 * any real HTTP requests.
 *
 * All methods exposed by `apiClient` keep the same TypeScript signatures,
 * but they immediately reject with an ApiError indicating that the
 * backend is not available.
 */

import { ApiError } from '../errors/handler';

/**
 * Request configuration options
 *
 * Kept for type compatibility only. The fields are no longer used to
 * perform real network requests.
 */
export interface RequestConfig extends RequestInit {
  params?: Record<string, any>;
  timeout?: number;
  _retry?: boolean;
}

/**
 * Response wrapper to match axios-like interface
 */
export interface ClientResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Headers;
  config: RequestConfig;
}

/**
 * Helper used by all methods to indicate that the backend
 * integration has been removed.
 */
async function backendRemoved<T = any>(): Promise<ClientResponse<T>> {
  throw new ApiError(
    'Backend integration has been removed. No API calls can be made.',
    503,
    'BACKEND_REMOVED'
  );
}

/**
 * API Client with axios-like interface
 */
export const apiClient = {
  /**
   * GET request
   */
  async get<T = any>(_endpoint: string, _config?: RequestConfig): Promise<ClientResponse<T>> {
    return backendRemoved<T>();
  },

  /**
   * POST request
   */
  async post<T = any>(
    _endpoint: string,
    _data?: any,
    _config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return backendRemoved<T>();
  },

  /**
   * PUT request
   */
  async put<T = any>(
    _endpoint: string,
    _data?: any,
    _config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return backendRemoved<T>();
  },

  /**
   * PATCH request
   */
  async patch<T = any>(
    _endpoint: string,
    _data?: any,
    _config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return backendRemoved<T>();
  },

  /**
   * DELETE request
   */
  async delete<T = any>(_endpoint: string, _config?: RequestConfig): Promise<ClientResponse<T>> {
    return backendRemoved<T>();
  },
};

/**
 * Export default client
 */
export default apiClient;
