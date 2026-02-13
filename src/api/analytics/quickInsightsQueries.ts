/**
 * React Query hooks for Quick Insights / Analytics Studio.
 * Cached data is shown when navigating back (no loading flash). One request per query key (reduces duplicate/preflight calls).
 */

import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { quickInsightsApi } from './quickInsightsApi';
import type { MetadataExtractResponse } from './quickInsightsApi';

export function useTablesQuery(dbId: string | null, sessionId: string | null | undefined) {
  return useQuery({
    queryKey: ['quickInsights', 'tables', dbId ?? '', sessionId ?? 'no-session'],
    queryFn: () => quickInsightsApi.getTables(dbId!, sessionId ?? undefined),
    enabled: !!dbId,
    placeholderData: keepPreviousData,
  });
}

export function useTablesMultiDbQuery(
  dbIds: string[],
  sessionId: string | null | undefined
) {
  const key = dbIds.slice().sort().join(',');
  return useQuery({
    queryKey: ['quickInsights', 'tablesMultiDb', key, sessionId ?? 'no-session'],
    queryFn: () => quickInsightsApi.getTablesMultiDb(dbIds, sessionId ?? undefined),
    enabled: dbIds.length > 0,
    placeholderData: keepPreviousData,
  });
}

export function useExtractMetadataByDbIdQuery(
  dbId: string | null,
  sessionId: string | null | undefined
) {
  return useQuery({
    queryKey: ['quickInsights', 'extractMetadata', dbId ?? '', sessionId ?? 'no-session'],
    queryFn: (): Promise<MetadataExtractResponse> =>
      quickInsightsApi.extractMetadataByDbId(dbId!, sessionId ?? undefined),
    enabled: !!dbId,
    placeholderData: keepPreviousData,
  });
}

export function useExtractMetadataMultiDbQuery(
  params: {
    db_type: string;
    database_selections: Array<{ db_id: string; table_names?: string[] }>;
  } | null,
  sessionId: string | null | undefined
) {
  const paramKey = params
    ? `${params.db_type}:${params.database_selections.map((d) => d.db_id).join(',')}`
    : '';
  return useQuery({
    queryKey: ['quickInsights', 'extractMetadataMultiDb', paramKey, sessionId ?? 'no-session'],
    queryFn: () =>
      quickInsightsApi.extractMetadataMultiDb(params!, sessionId ?? undefined),
    enabled: !!params && params.database_selections.length > 0 && !!params.db_type,
    placeholderData: keepPreviousData,
  });
}
