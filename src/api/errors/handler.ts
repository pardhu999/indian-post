/**
 * API Error Handling
 * Centralized error handling and formatting
 */

import { AxiosError } from 'axios';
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
  if (error instanceof AxiosError) {
    const response = error.response;
    
    if (response) {
      // Server responded with error
      const errorData = response.data as ApiErrorResponse;
      
      return new ApiError(
        errorData.message || error.message || 'An error occurred',
        response.status,
        errorData.code,
        errorData.errors
      );
    } else if (error.request) {
      // Request made but no response received
      return new ApiError(
        'Network error. Please check your connection.',
        0,
        'NETWORK_ERROR'
      );
    }
  }
  
  // Unknown error
  if (error instanceof Error) {
    return new ApiError(error.message, 500, 'UNKNOWN_ERROR');
  }
  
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

