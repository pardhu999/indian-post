/**
 * ML Notebook API
 * Integration with ML Notebook backend for session management and code execution
 *
 * Uses dynamic service discovery via gateway
 */

import { getMLNotebookUrl, SERVICE_URLS } from '../config/serviceUrls';

// Default fallback URL for ML Notebook service
const DEFAULT_BASE_URL = 'http://192.168.100.120:8000/api';



/**
 * Get ML Notebook service base URL
 * Uses cached URL if available, otherwise fetches from gateway
 */
async function getBaseUrl(): Promise<string> {
  // Try cached URL first for performance
  if (SERVICE_URLS.ML_NOTEBOOK) {
    return SERVICE_URLS.ML_NOTEBOOK;
  }
  // Fallback to fetching from gateway
  try {
    const url = await getMLNotebookUrl();
    return url || DEFAULT_BASE_URL;
  } catch (error) {
    console.warn('Failed to get ML Notebook URL from gateway, using default:', error);
    return DEFAULT_BASE_URL;
  }
}

/* =========================
   Request / Response Types
   ========================= */

export interface MLNotebookSessionRequest {
  /** Action name like: create_session, create_cell, run_cell, etc */
  action: string;
  /** Payload data required for the action */
  data: Record<string, any>;
}

export interface MLNotebookSessionResponse {
  success?: boolean;
  message?: string;
  session_id?: string;
  result?: any;
  output?: string;
  error?: string;
  [key: string]: any;
}

export interface MLNotebookUploadResponse {
  success?: boolean;
  message?: string;
  filename?: string;
  file_path?: string;
  file_id?: string;
  file_size?: number;
  file_type?: string;
  uploaded_at?: string;
  [key: string]: any;
}

export interface MLNotebookDataResponse {
  session_id?: string;
  title?: string;
  cells?: any[];
  files?: any[];
  created_at?: string;
  updated_at?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface MLNotebookListItem {
  id?: number;
  session_id?: string;
  title?: string;
  created_at?: string;
  updated_at?: string;
  cells_count?: number;
  files_count?: number;
  [key: string]: any;
}

export interface MLNotebooksListResponse {
  notebooks?: MLNotebookListItem[];
  data?: MLNotebookListItem[];
  count?: number;
  [key: string]: any;
}

export interface MLNotebookApiConfig {
  baseUrl?: string;
}

/* =========================
   Helper
   ========================= */

async function parseJsonSafe<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await response.json()) as T;
  }
  return {} as T;
}

/* =========================
   API Wrapper
   ========================= */

export const mlNotebookApi = {
  /* -------- Session -------- */

  async session(
    payload: MLNotebookSessionRequest,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookSessionResponse> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/session`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        `Session API failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookSessionResponse>(response);
  },

  async deleteSession(
    sessionId: string,
    config?: MLNotebookApiConfig
  ): Promise<{ success?: boolean; message?: string }> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/session/${sessionId}`;

    const response = await fetch(url, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(
        `Delete session failed (${response.status}): ${await response.text()}`
      );
    }

    if (response.status === 204) {
      return { success: true, message: 'Session deleted successfully' };
    }

    return parseJsonSafe(response);
  },

  /* -------- Notebooks -------- */

  async getNotebooks(
    config?: MLNotebookApiConfig
  ): Promise<MLNotebooksListResponse> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/notebooks`;

    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(
        `Get notebooks failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebooksListResponse>(response);
  },

  async getNotebook(
    sessionId: string,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookDataResponse> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(
        `Get notebook failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookDataResponse>(response);
  },

  async notebook(
    sessionId: string,
    payload: MLNotebookSessionRequest,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookSessionResponse> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        `Notebook action failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookSessionResponse>(response);
  },

  async runCell(
    sessionId: string,
    cellId: string | number,
    code: string,
    stdin?: string,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookSessionResponse> {
    const baseUrl = config?.baseUrl ?? await getBaseUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const payload: MLNotebookSessionRequest = {
      action: 'run_cell',
      data: {
        session_id: sessionId,
        cell_id: cellId,
        code: code,
      },
    };

    // Include stdin if provided
    if (stdin !== undefined && stdin !== null && stdin !== '') {
      payload.data.stdin = stdin;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(
        `Run cell failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookSessionResponse>(response);
  },
};

export default mlNotebookApi;
