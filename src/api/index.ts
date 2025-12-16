/**
 * API Module Index
 * Central export point for all API-related functionality
 */

// Config
export { apiClient, default as client } from './config/client';
export { API_CONFIG, API_ENDPOINTS } from './config/constants';

// Services
export * from './services';

// Types
export * from './types/common';

// Hooks
export { useApiQuery, useApiMutation, usePaginatedQuery } from './hooks/useApi';

// Errors
export { ApiError, handleApiError, handleErrorWithToast, showErrorToast } from './errors/handler';
export type { ApiErrorResponse } from './errors/handler';

