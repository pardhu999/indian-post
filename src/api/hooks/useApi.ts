/**
 * Custom React Hooks for API Calls
 * Provides hooks for common API patterns (query, mutation, etc.)
 */

import { useState, useEffect, useCallback } from 'react';
import { ApiError, handleErrorWithToast } from '../errors/handler';

/**
 * Generic API Query Hook
 * Handles GET requests with loading and error states
 */
export function useApiQuery<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = [],
  options?: {
    enabled?: boolean;
    onSuccess?: (data: T) => void;
    onError?: (error: ApiError) => void;
    showErrorToast?: boolean;
  }
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchData = useCallback(async () => {
    if (options?.enabled === false) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await apiCall();
      setData(result);
      options?.onSuccess?.(result);
    } catch (err) {
      const apiError = options?.showErrorToast !== false 
        ? handleErrorWithToast(err)
        : handleErrorWithToast(err);
      setError(apiError);
      options?.onError?.(apiError);
    } finally {
      setLoading(false);
    }
  }, [...dependencies, options?.enabled]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}

/**
 * Generic API Mutation Hook
 * Handles POST/PUT/DELETE requests with loading and error states
 */
export function useApiMutation<TData, TVariables = void>(
  apiCall: (variables: TVariables) => Promise<TData>,
  options?: {
    onSuccess?: (data: TData) => void;
    onError?: (error: ApiError) => void;
    showErrorToast?: boolean;
    showSuccessToast?: boolean;
    successMessage?: string;
  }
) {
  const [data, setData] = useState<TData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ApiError | null>(null);

  const mutate = useCallback(
    async (variables: TVariables) => {
      setLoading(true);
      setError(null);

      try {
        const result = await apiCall(variables);
        setData(result);
        options?.onSuccess?.(result);
        
        if (options?.showSuccessToast && options?.successMessage) {
          const { toast } = await import('sonner');
          toast.success(options.successMessage);
        }
        
        return result;
      } catch (err) {
        const apiError = options?.showErrorToast !== false 
          ? handleErrorWithToast(err)
          : handleErrorWithToast(err);
        setError(apiError);
        options?.onError?.(apiError);
        throw apiError;
      } finally {
        setLoading(false);
      }
    },
    [apiCall, options]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { mutate, data, loading, error, reset };
}

/**
 * Paginated Query Hook
 * Handles paginated API calls
 */
export function usePaginatedQuery<T>(
  apiCall: (params: { page: number; limit: number }) => Promise<{
    data: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }>,
  initialPage: number = 1,
  limit: number = 10
) {
  const [page, setPage] = useState(initialPage);
  const [allData, setAllData] = useState<T[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const { data, loading, error, refetch } = useApiQuery(
    () => apiCall({ page, limit }),
    [page, limit]
  );

  useEffect(() => {
    if (data) {
      setAllData(data.data);
      setPagination(data.pagination);
    }
  }, [data]);

  const nextPage = useCallback(() => {
    if (page < pagination.totalPages) {
      setPage(page + 1);
    }
  }, [page, pagination.totalPages]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      setPage(page - 1);
    }
  }, [page]);

  const goToPage = useCallback((newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPage(newPage);
    }
  }, [pagination.totalPages]);

  return {
    data: allData,
    loading,
    error,
    pagination,
    page,
    nextPage,
    prevPage,
    goToPage,
    refetch,
  };
}

