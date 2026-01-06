/**
 * ML Notebook API
 * Integration with Python notebook backend
 *
 * Backend example (from curl):
 * curl -X 'POST' \
 *   'http://192.168.100.202:8002/api/session' \
 *   -H 'accept: application/json' \
 *   -H 'Content-Type: application/json' \
 *   -d '{
 *   "action": "create_cell",
 *   "data": {
 *     "cell_type": "code",
 *     "source": "a = 5\nb = 3\nprint(a + b)"
 *   }
 * }'
 */


import { getMLNotebookUrl, SERVICE_URLS } from '../config/serviceUrls';

export interface MLNotebookCellData {
  /**
   * Type of the cell to create or manipulate
   * e.g. "code", "markdown"
   */
  cell_type: string;
  /**
   * Source code / markdown content of the cell
   */
  source: string;
}

/**
 * Payload for creating a new notebook session
 * Mirrors:
 * {
 *   "action": "create_session"
 * }
 */
export interface MLNotebookCreateSessionPayload {
  action: 'create_session';
}

/**
 * Payload for creating a cell inside a notebook
 * Mirrors:
 * {
 *   "action": "create_cell",
 *   "data": { "cell_type": "...", "source": "..." }
 * }
 */
export interface MLNotebookCreateCellPayload {
  action: 'create_cell';
  data: MLNotebookCellData;
}

export interface MLNotebookRunCellData {
  /**
   * ID of the cell to run (from create_cell response)
   */
  cell_id: number;
  /**
   * Code to execute for this cell
   */
  code: string;
}

export interface MLNotebookRunCellPayload {
  action: 'run_cell';
  data: MLNotebookRunCellData;
}

export interface MLNotebookSessionResponse {
  session_id: string;
  notebook_id: number;
  status: string;
}

export interface MLNotebookCellCreateResponse {
  cell_id: number;
  status: string;
}

export interface MLNotebookRunCellResponse {
  execution_id: number;
  output: string;
  error: string;
  status: string;
}

export interface MLNotebookUploadResponse {
  status: string;
  filename: string;
  path: string;
}

export interface MLNotebookFileInfo {
  name: string;
  size: number;
  is_notebook: boolean;
}

export interface MLNotebookFilesResponse {
  files: MLNotebookFileInfo[];
}

export interface MLNotebookSummary {
  id: number;
  session_id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface MLNotebookListResponse {
  notebooks: MLNotebookSummary[];
}

export interface MLNotebookCell {
  id: number;
  cell_type: string;
  source: string;
  output: string | null;
  order_index: number;
}

export interface MLNotebookDetail {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
  cells: MLNotebookCell[];
}

export interface MLNotebookDetailResponse {
  notebook: MLNotebookDetail;
}

export interface MLNotebookApiConfig {
  /**
   * Full base URL of the ML notebook backend,
   * e.g. "http://192.168.100.202:8002"
   *
   * Defaults to the service URL from gateway.
   */
  baseUrl?: string;
}

/**
 * Get ML Notebook service base URL
 * Uses cached URL if available, otherwise fetches from gateway
 */
async function getMLNotebookServiceUrl(): Promise<string> {
  // Try cached URL first for performance
  if (SERVICE_URLS.ML_NOTEBOOK) {
    return SERVICE_URLS.ML_NOTEBOOK;
  }
  // Fallback to fetching from gateway
  return await getMLNotebookUrl();
}


/**
 * Simple wrapper over fetch specifically for the ML Notebook backend.
 * This intentionally does NOT use the shared apiClient because it targets
 * a different host/base path.
 */
export const mlNotebookApi = {
  /**
   * Create or update notebook session / cell.
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.202:8002/api/session' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: application/json' \
   *   -d '{ "action": "...", "data": { ... } }'
   */
  async session(
    payload: MLNotebookCreateSessionPayload,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookSessionResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/session`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook session request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookSessionResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * Create a cell in an existing notebook session.
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.202:8002/api/notebook/{session_id}' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: application/json' \
   *   -d '{ "action": "create_cell", "data": { ... } }'
   */
  async notebook(
    sessionId: string,
    payload: MLNotebookCreateCellPayload,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookCellCreateResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook cell request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookCellCreateResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * Run an existing cell in a notebook session.
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.202:8002/api/notebook/{session_id}' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: application/json' \
   *   -d '{ "action": "run_cell", "data": { "cell_id": 200, "code": "a=..." } }'
   */
  async runCell(
    sessionId: string,
    payload: MLNotebookRunCellPayload,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookRunCellResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook run_cell request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookRunCellResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * Upload a file (e.g., PDF) to be associated with a notebook session.
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.202:8002/api/upload/{session_id}' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: multipart/form-data' \
   *   -F 'file=@Running-notes--devops.pdf;type=application/pdf'
   */
  async upload(
    sessionId: string,
    file: File,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookUploadResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/upload/${sessionId}`;

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        // NOTE: let the browser set the multipart/form-data boundary
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook upload request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookUploadResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * List files associated with a notebook session.
   *
   * Mirrors:
   * curl -X 'GET' \
   *   'http://192.168.100.202:8002/api/files/{session_id}' \
   *   -H 'accept: application/json'
   */
  async listFiles(
    sessionId: string,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookFilesResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/files/${sessionId}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook files request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookFilesResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * List all notebooks.
   *
   * Mirrors:
   * curl -X 'GET' \
   *   'http://192.168.100.202:8002/api/notebooks' \
   *   -H 'accept: application/json'
   */
  async listNotebooks(
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookListResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/notebooks`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });

    if (!response.ok) {
      // If the endpoint is not implemented on the backend yet, gracefully
      // fall back to an empty list instead of throwing.
      if (response.status === 404) {
        return { notebooks: [] };
      }

      const errorText = await response.text();
      throw new Error(
        `ML Notebook list notebooks request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookListResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },

  /**
   * Get a single notebook (with cells) by session id.
   *
   * Mirrors:
   * curl -X 'GET' \
   *   'http://192.168.100.202:8002/api/notebook/{session_id}' \
   *   -H 'accept: application/json'
   */
  async getNotebook(
    sessionId: string,
    config?: MLNotebookApiConfig
  ): Promise<MLNotebookDetailResponse> {
    const baseUrl = config?.baseUrl ?? await getMLNotebookServiceUrl();
    const url = `${baseUrl}/api/notebook/${sessionId}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ML Notebook detail request failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as MLNotebookDetailResponse;
    }

    throw new Error('ML Notebook API returned non-JSON response');
  },
};

export default mlNotebookApi;

 