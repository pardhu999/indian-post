/**
 * Custom Fetch-Based API Client
 * Replaces axios with native fetch API
 */

import { API_CONFIG } from './constants';
import { ApiError, handleApiError } from '../errors/handler';

/**
 * Request configuration options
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
 * Create full URL with query parameters
 *
 * IMPORTANT:
 * - We build URLs manually instead of relying on the URL constructor with a
 *   leading slash, because `new URL('/path', base)` will DROP any path segments
 *   after the host (e.g. `/api/v1`) from the base URL.
 * - Endpoints in `API_ENDPOINTS` are defined as absolute paths like `/databases`,
 *   so we concatenate them onto `<BASE_URL>/<VERSION>` safely.
 */
function buildUrl(endpoint: string, params?: Record<string, any>): string {
  const base = API_CONFIG.VERSION
    ? `${API_CONFIG.BASE_URL.replace(/\/$/, '')}/${API_CONFIG.VERSION.replace(/^\/|\/$/g, '')}`
    : API_CONFIG.BASE_URL.replace(/\/$/, '');

  // Ensure exactly one slash between base and endpoint
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(base + path);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((item) => url.searchParams.append(key, String(item)));
        } else {
          url.searchParams.set(key, String(value));
        }
      }
    });
  }

  return url.toString();
}

/**
 * Create timeout promise
 */
function createTimeoutPromise(timeout: number): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new ApiError('Request timeout', 408, 'TIMEOUT'));
    }, timeout);
  });
}

/**
 * Get default headers
 */
function getDefaultHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  // Add auth token
  const token = localStorage.getItem('auth_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // Add request ID for tracking
  headers['X-Request-ID'] = crypto.randomUUID();
  
  return headers;
}

/**
 * Make API request with fetch
 */
async function request<T = any>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<ClientResponse<T>> {
  const {
    params,
    timeout = API_CONFIG.TIMEOUT,
    headers: customHeaders,
    ...fetchConfig
  } = config;

  const url = buildUrl(endpoint, params);
  const defaultHeaders = getDefaultHeaders();
  
  // Merge headers
  const headers = {
    ...defaultHeaders,
    ...customHeaders,
  };

  // Log request in development
  if (import.meta.env.DEV) {
    console.log(`[API Request] ${fetchConfig.method || 'GET'} ${url}`, {
      params,
      body: fetchConfig.body,
    });
  }

  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    // Make request with timeout
    const response = await Promise.race([
      fetch(url, {
        ...fetchConfig,
        headers,
        signal: controller.signal,
      }),
      createTimeoutPromise(timeout),
    ]);

    clearTimeout(timeoutId);

    // Log response in development
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${fetchConfig.method || 'GET'} ${url}`, {
        status: response.status,
      });
    }

    // Handle non-OK responses
    if (!response.ok) {
      let errorData: any;
      const contentType = response.headers.get('content-type');
      
      try {
        if (contentType?.includes('application/json')) {
          errorData = await response.json();
        } else {
          errorData = { message: await response.text() };
        }
      } catch {
        errorData = { message: response.statusText };
      }

      const error = new ApiError(
        errorData.message || response.statusText || 'An error occurred',
        response.status,
        errorData.code,
        errorData.errors
      );

      // Handle 401 Unauthorized - Token refresh
      if (response.status === 401 && !config._retry) {
        return handleTokenRefresh(endpoint, config);
      }

      throw error;
    }

    // Parse response
    let data: T;
    const responseContentType = response.headers.get('content-type');
    
    if (responseContentType?.includes('application/json')) {
      data = await response.json();
    } else {
      data = (await response.text()) as unknown as T;
    }

    return {
      data,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      config: config as RequestConfig,
    };
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Handle abort (timeout)
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408, 'TIMEOUT');
    }
    
    // Handle network errors
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new ApiError(
        'Network error. Please check your connection.',
        0,
        'NETWORK_ERROR'
      );
    }
    
    throw handleApiError(error);
  }
}

/**
 * Handle token refresh on 401 errors
 */
async function handleTokenRefresh<T>(
  endpoint: string,
  config: RequestConfig
): Promise<ClientResponse<T>> {
  const refreshToken = localStorage.getItem('refresh_token');
  
  if (!refreshToken) {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/login';
    throw new ApiError('Authentication required', 401, 'AUTH_REQUIRED');
  }

  try {
    // Attempt to refresh token
    const refreshUrl = buildUrl('/auth/refresh');
    const response = await fetch(refreshUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      throw new Error('Token refresh failed');
    }

    const { token } = await response.json();
    localStorage.setItem('auth_token', token);

    // Retry original request with new token
    const retryConfig: RequestConfig = {
      ...config,
      _retry: true,
      headers: {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      },
    };

    return request<T>(endpoint, retryConfig);
  } catch (refreshError) {
    // Refresh failed, redirect to login
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/login';
    throw new ApiError('Session expired', 401, 'SESSION_EXPIRED');
  }
}

/**
 * API Client with axios-like interface
 */
export const apiClient = {
  /**
   * GET request
   */
  async get<T = any>(endpoint: string, config?: RequestConfig): Promise<ClientResponse<T>> {
    return request<T>(endpoint, { ...config, method: 'GET' });
  },

  /**
   * POST request
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  },

  /**
   * PUT request
   */
  async put<T = any>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  },

  /**
   * PATCH request
   */
  async patch<T = any>(
    endpoint: string,
    data?: any,
    config?: RequestConfig
  ): Promise<ClientResponse<T>> {
    return request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  },

  /**
   * DELETE request
   */
  async delete<T = any>(endpoint: string, config?: RequestConfig): Promise<ClientResponse<T>> {
    return request<T>(endpoint, { ...config, method: 'DELETE' });
  },
};

/**
 * Export default client
 */
export default apiClient;
