/**
 * RAG Console API Service
 * Handles RAG (Retrieval-Augmented Generation) console API calls
 */

/**
 * RAG API Configuration
 * RAG service uses BASE_URL directly without version prefix
 */
const RAG_API_CONFIG = {
  /** Base API URL for RAG service */
  BASE_URL: 'http://192.168.100.202:8001',
};

/**
 * RAG API Endpoints
 * All endpoints are relative paths that will be combined with BASE_URL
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
 * Build RAG API URL
 * RAG service uses BASE_URL directly without version prefix
 * 
 * Final URL: BASE_URL + endpoint = http://192.168.100.202:8001/api/query
 */
function buildRAGUrl(endpoint: string): string {
  const baseUrl = RAG_API_CONFIG.BASE_URL.replace(/\/$/, '');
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
    // RAG API is at http://192.168.100.202:8001/api/query
    // Build URL manually with correct backend URL (doesn't use version prefix)
    const url = buildRAGUrl(RAG_ENDPOINTS.QUERY);
    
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
