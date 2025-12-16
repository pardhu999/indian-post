/**
 * API Error Handling
 * Centralized error handling and formatting
 */

import { toast } from 'sonner';

/**
 * API Error Response Structure
 */
export interface ApiErrorResponse {
  message: string;
  code?: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
  timestamp?: string;
}

/**
 * Custom API Error Class
 */
export class ApiError extends Error {
  code?: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
  timestamp?: string;

  constructor(message: string, statusCode?: number, code?: string, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.timestamp = new Date().toISOString();
  }
}

/**
 * Handle API errors and return formatted error
 */
export function handleApiError(error: unknown): ApiError {
  // If it's already an ApiError, return it
  if (error instanceof ApiError) {
    return error;
  }
  
  // Handle fetch Response errors
  if (error instanceof Response) {
    return new ApiError(
      `HTTP ${error.status}: ${error.statusText}`,
      error.status,
      'HTTP_ERROR'
    );
  }
  
  // Handle network errors
  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return new ApiError(
      'Network error. Please check your connection.',
      0,
      'NETWORK_ERROR'
    );
  }
  
  // Handle timeout errors
  if (error instanceof Error && error.name === 'AbortError') {
    return new ApiError(
      'Request timeout. Please try again.',
      408,
      'TIMEOUT'
    );
  }
  
  // Handle generic errors
  if (error instanceof Error) {
    return new ApiError(error.message, 500, 'UNKNOWN_ERROR');
  }
  
  // Handle unknown errors
  return new ApiError('An unexpected error occurred', 500, 'UNKNOWN_ERROR');
}

/**
 * Show error toast notification
 */
export function showErrorToast(error: ApiError, customMessage?: string) {
  const message = customMessage || error.message || 'An error occurred';
  
  toast.error(message, {
    description: error.code ? `Error Code: ${error.code}` : undefined,
    duration: 5000,
  });
}

/**
 * Handle error with toast notification
 */
export function handleErrorWithToast(error: unknown, customMessage?: string) {
  const apiError = handleApiError(error);
  showErrorToast(apiError, customMessage);
  return apiError;
}
