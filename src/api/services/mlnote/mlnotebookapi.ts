
import { getMLNotebookUrl, SERVICE_URLS } from '../../config/serviceUrls';

async function resolveBaseUrl(config?: MLNotebookApiConfig): Promise<string> {
  if (config?.baseUrl) return config.baseUrl;
  try {
    // Prefer cached URL when available for performance
    async function getMLNotebookServiceUrl(): Promise<string> {
      if (SERVICE_URLS.ML_NOTEBOOK) {
        return SERVICE_URLS.ML_NOTEBOOK;
      }
      return await getMLNotebookUrl();
    }

    const url = await getMLNotebookServiceUrl();
    if (url) return url.replace(/\/$/, '');
  } catch (e) {
    // bubble up error
    throw e;
  }
  throw new Error('ML Notebook service URL not found. Provide `config.baseUrl` or ensure gateway exposes `ml-notebook`.');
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

export interface MLNotebookFileItem {
  id?: string;
  file_id?: string;
  filename?: string;
  file_path?: string;
  file_size?: number;
  file_type?: string;
  uploaded_at?: string;
  [key: string]: any;
}

export interface MLNotebookFilesResponse {
  files?: MLNotebookFileItem[];
  data?: MLNotebookFileItem[];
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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/session`;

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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/session/${sessionId}`;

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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/notebooks`;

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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/notebook/${sessionId}`;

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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/notebook/${sessionId}`;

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
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/notebook/${sessionId}`;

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

  /* -------- Cells -------- */

  async deleteCell(
    cellId: string | number,
    config?: MLNotebookApiConfig
  ): Promise<{ success?: boolean; message?: string }> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/cell/${cellId}`;

    const response = await fetch(url, {
      method: 'DELETE',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(
        `Delete cell failed (${response.status}): ${await response.text()}`
      );
    }

    if (response.status === 204) {
      return { success: true, message: 'Cell deleted successfully' };
    }

    return parseJsonSafe<{ success?: boolean; message?: string }>(response);
  },

  /* -------- Files -------- */

  async uploadFile(
    sessionId: string,
    file: File,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookUploadResponse> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/upload/${sessionId}`;

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        // DO NOT set Content-Type manually for FormData
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(
        `File upload failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookUploadResponse>(response);
  },

  async getFiles(
    sessionId: string,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookFilesResponse> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/files/${sessionId}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(
        `Get files failed (${response.status}): ${await response.text()}`
      );
    }

    return parseJsonSafe<MLNotebookFilesResponse>(response);
  },
};

export default mlNotebookApi;
