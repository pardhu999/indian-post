/**
 * RAG Console API Service
 * Handles RAG (Retrieval-Augmented Generation) console API calls
 */

import { getRAGConsoleUrl, SERVICE_URLS } from '../../config/serviceUrls';

/**
 * RAG API Endpoints
 * All endpoints are relative paths that will be combined with BASE_API_URL
 */
const RAG_ENDPOINTS = {
  /** Query RAG system */
  QUERY: '/api/query',
};

/**
 * RAG Query Request
 * Matches the backend request payload 1:1
 *
 * Example:
 * {
 *   "session_id": "session_123",
 *   "user_id": "user_456",
 *   "query": "What is the complaint resolution process?"
 * }
 */
export interface RAGQueryRequest {
  session_id?: string;
  user_id?: string;
  query: string;
}

/**
 * RAG Query Response Data
 * Matches the backend response data structure
 */
export interface RAGQueryResponseData {
  type: string;
  title: string;
  summary: string;
  sources: Array<{ name?: string; confidence?: number; url?: string }>;
  columns: any[] | null;
  rows: any[] | null;
}

/**
 * RAG Query Response
 * Matches the backend response structure 1:1
 *
 * Example:
 * {
 *   "status": "success",
 *   "data": {
 *     "type": "text",
 *     "title": "Response",
 *     "summary": "...",
 *     "sources": [],
 *     "columns": null,
 *     "rows": null
 *   },
 *   "response_time_ms": 129.45
 * }
 */
export interface RAGQueryResponse {
  status: string;
  data: RAGQueryResponseData;
  response_time_ms: number;
}

/**
 * Get RAG Console service base URL
 * Uses cached URL if available, otherwise fetches from gateway
 */
async function getRAGServiceBaseUrl(): Promise<string> {
  // Try cached URL first for performance
  if (SERVICE_URLS.RAG_CONSOLE) {
    return SERVICE_URLS.RAG_CONSOLE;
  }
  // Fallback to fetching from gateway
  return await getRAGConsoleUrl();
}

/**
 * Build RAG API URL
 * RAG service uses service URL from gateway
 * 
 * Final URL: RAG_CONSOLE_URL + endpoint
 */
async function buildRAGUrl(endpoint: string): Promise<string> {
  const baseUrl = (await getRAGServiceBaseUrl()).replace(/\/$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${baseUrl}${path}`;
}

/**
 * RAG Console Service
 */
export const ragConsoleApi = {
  /**
   * Query RAG system
   */
  async query(request: RAGQueryRequest): Promise<RAGQueryResponse> {
    // RAG API is at RAG_CONSOLE_URL/api/query
    // Build URL manually with correct backend URL (doesn't use version prefix)
    const url = await buildRAGUrl(RAG_ENDPOINTS.QUERY);
    
    const authToken = localStorage.getItem('auth_token');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'accept': 'application/json',
    };
    
    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        session_id: request.session_id || 'default',
        user_id: request.user_id || 'default',
        query: request.query,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.message || 'Failed to query RAG system');
    }

    const result: RAGQueryResponse = await response.json();
    return result;
  },
};

export default ragConsoleApi;
