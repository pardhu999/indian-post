import { useEffect, useState, useRef, ChangeEvent } from 'react';
import { NotebookCell } from '../../components/features/ml-notebook/NotebookCell';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Save,
  Plus,
  FileCode,
  BookOpen,
  Trash2,
  Edit2,
  Check,
  X,
  Download,
} from 'lucide-react';
import { mlNotebookApi } from '../../api/services/mlnote/mlnotebookapi';

interface NotebookItem {
  id: number;
  session_id?: string;
  title: string;
  created_at?: string;
  updated_at?: string;
  cells_count?: number;
  files_count?: number;
  apiData?: any;
}

export function MLNotebookIntegrated() {
  const [cells, setCells] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [notebooks, setNotebooks] = useState<NotebookItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [runningCellId, setRunningCellId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState('notebooks');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [notebookMetadata, setNotebookMetadata] = useState<any>(null);
  const [kernelServerUrl, setKernelServerUrl] = useState('');
  const [kernelUrlError, setKernelUrlError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const kernelUrlErrorTimeoutRef = useRef<number | null>(null);
  const [notebookName] = useState('');
  const [editingNotebookId, setEditingNotebookId] = useState<number | string | null>(null);
  const [editingNotebookTitle, setEditingNotebookTitle] = useState('');
  const notebookTitleInputRefs = useRef<Map<number | string, HTMLInputElement>>(new Map());
  const hasRestoredNotebook = useRef(false);
  const lastOpenedNotebookRef = useRef<string | null>(null);
  const [deleteConfirmDialog, setDeleteConfirmDialog] = useState<{ show: boolean; notebook: NotebookItem | null }>({ show: false, notebook: null });
  const [showRefreshDialog, setShowRefreshDialog] = useState(false);
  const pendingSessionRef = useRef<string | null>(null);
  const pendingNotebookTitleRef = useRef<string>('Notebook');

  const LAST_NOTEBOOK_STORAGE_KEY = 'ml-notebook:last-opened-session-id';
  const PENDING_SESSION_KEY = 'ml-notebook:pending-session';
  const PENDING_TITLE_KEY = 'ml-notebook:pending-title';

  const sanitizeNotebookTitleInput = (value: string) => value.replace(/[^A-Za-z ]/g, '');

  const handleDownloadFile = async (file: any, e?: React.MouseEvent) => {
    // Prevent event propagation if event is provided
    if (e) {
      e.stopPropagation();
    }

    // If copy_path is available, use it directly for download
    if (file.copy_path) {
      try {
        const response = await fetch(file.copy_path);
        if (!response.ok) {
          throw new Error('Download failed');
        }
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name || file.filename || 'download';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        return;
      } catch (error) {
        // Fallback to API method if copy_path fails
      }
    }

    // Fallback to API method
    const sessionId = currentSessionId || notebooks[0]?.session_id;

    if (!sessionId) {
      return;
    }

    const filename = file.filename || file.name;
    if (!filename) {
      return;
    }

    try {
      setLoading(true);
      const result = await mlNotebookApi.downloadFile(sessionId, filename);

      const url = window.URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename || filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // Silently ignore download errors for now; could add toast/notification here
    } finally {
      setLoading(false);
    }
  };

  // Set body background color to match dark theme
  useEffect(() => {
    const originalBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#0B1B34';
    document.documentElement.style.backgroundColor = '#0B1B34';
   
    return () => {
      document.body.style.backgroundColor = originalBg;
      document.documentElement.style.backgroundColor = '';
    };
  }, []);

  // Check for pending session on mount
  useEffect(() => {
    const pendingSession = sessionStorage.getItem(PENDING_SESSION_KEY);
    const pendingTitle = sessionStorage.getItem(PENDING_TITLE_KEY);
    if (pendingSession) {
      pendingSessionRef.current = pendingSession;
      pendingNotebookTitleRef.current = pendingTitle || 'Notebook';
      setShowRefreshDialog(true);
    }
  }, []);

  // Load notebooks list on mount from API
  useEffect(() => {
    const fetchNotebooks = async () => {
      try {
        setLoading(true);
        // Use GET /api/notebooks endpoint to fetch all notebooks
        const response = await mlNotebookApi.getNotebooks();
        
        // Parse notebooks from API response
        let notebooksData: any[] = [];
        if (response.notebooks && Array.isArray(response.notebooks)) {
          notebooksData = response.notebooks;
        } else if (response.data && Array.isArray(response.data)) {
          notebooksData = response.data;
        }

        // Map API response to notebook format
        const mappedNotebooks = notebooksData.map((notebook: any) => ({
          id: notebook.id || Date.now() + Math.random(),
          session_id: notebook.session_id,
          title: notebook.title || 'Untitled Notebook',
          created_at: notebook.created_at,
          updated_at: notebook.updated_at,
          cells_count: notebook.cells_count,
          files_count: notebook.files_count,
          apiData: notebook, // Store full API response
        }));

        setNotebooks(mappedNotebooks);
      } catch (error) {
        // Fallback: try session API
        try {
          const fallbackResponse = await mlNotebookApi.session({
            action: 'list_notebooks',
            data: {},
          });
          
          if (fallbackResponse.notebooks && Array.isArray(fallbackResponse.notebooks)) {
            setNotebooks(fallbackResponse.notebooks);
          } else if (fallbackResponse.data && Array.isArray(fallbackResponse.data)) {
            setNotebooks(fallbackResponse.data);
          } else {
            setNotebooks([]);
          }
        } catch (fallbackError) {
          setNotebooks([]);
        }
      } finally {
        setLoading(false);
      }
    };

    void fetchNotebooks();
  }, []);

  // Restore last opened notebook on mount once notebooks list is available
  useEffect(() => {
    if (hasRestoredNotebook.current) {
      return;
    }

    if (loading) {
      return;
    }

    if (!notebooks || notebooks.length === 0) {
      return;
    }

    const lastNotebookId = localStorage.getItem(LAST_NOTEBOOK_STORAGE_KEY);
    if (!lastNotebookId) {
      hasRestoredNotebook.current = true;
      return;
    }

    const match = notebooks.find((n) => n.session_id === lastNotebookId);
    if (!match) {
      localStorage.removeItem(LAST_NOTEBOOK_STORAGE_KEY);
      hasRestoredNotebook.current = true;
      return;
    }

    hasRestoredNotebook.current = true;
    void loadNotebookBySessionId(match.session_id as string, match);
  }, [notebooks, loading]);


  /**
   * Ensure we have an active notebook session.
   * If none exists, create one via API.
   */
  const getOrCreateSession = async () => {
    if (currentSessionId) {
      const existing = notebooks.find((n) => n.session_id === currentSessionId);
      if (existing) {
        return existing;
      }
    }

    // Create new session via API
    try {
      const response = await mlNotebookApi.session({
        action: 'create_session',
        data: {},
      });

      if (response.session_id) {
        const newNotebook: NotebookItem = {
          id: Date.now(),
          session_id: response.session_id,
          title: response.title || notebookName || 'Notebook',
          created_at: response.created_at || new Date().toISOString(),
          updated_at: response.updated_at || new Date().toISOString(),
        };

        setCurrentSessionId(response.session_id);
        setNotebooks((prev) => [newNotebook, ...prev]);
        return newNotebook;
      }

      throw new Error('Failed to create session: no session_id in response');
    } catch (error) {
      throw error;
    }
  };

  const handleUpdateCellContent = async (
    cellId: string | number,
    content: string,
  ) => {
    // Update cell content locally
    setCells((prev) => {
      return prev.map((c) => (c.id === cellId ? { ...c, source: content } : c));
    });

    // Save to backend using notebook API if session exists
    if (currentSessionId) {
      try {
        await mlNotebookApi.notebook(currentSessionId, {
          action: 'update_cell',
          data: {
            cell_id: cellId,
            source: content,
          },
        });
      } catch (error) {
        // Continue with local update even if backend fails
      }
    }
  };

  const parseNotebookExecutionResponse = (response: any) => {
    const outputText =
      response?.output !== undefined && response?.output !== null
        ? String(response.output)
        : response?.result !== undefined && response?.result !== null
          ? String(response.result)
          : response?.stdout !== undefined && response?.stdout !== null
            ? String(response.stdout)
            : response?.data?.output !== undefined && response?.data?.output !== null
              ? String(response.data.output)
              : response?.data?.result !== undefined && response?.data?.result !== null
                ? String(response.data.result)
                : response?.data?.stdout !== undefined && response?.data?.stdout !== null
                  ? String(response.data.stdout)
                  : '';

    const errorText =
      response?.error !== undefined && response?.error !== null
        ? String(response.error)
        : response?.stderr !== undefined && response?.stderr !== null
          ? String(response.stderr)
          : '';

    const extractInputRequest = (text?: string) => {
      if (!text) return null;
      const lines = text.split('\n');
      const line = lines.find((l) => l.trim().startsWith('INPUT_REQUIRED:'));
      if (!line) return null;
      const raw = line.trim().slice('INPUT_REQUIRED:'.length);
      const firstColon = raw.indexOf(':');
      if (firstColon === -1) {
        const idOnly = raw.trim();
        return idOnly ? { id: idOnly, prompt: '' } : null;
      }
      const id = raw.slice(0, firstColon).trim();
      const prompt = raw.slice(firstColon + 1).trim();
      if (!id) return null;
      return { id, prompt };
    };

    const status =
      response?.status ||
      response?.data?.status ||
      response?.result?.status ||
      '';

    const parsedInput =
      response?.input_id ||
      response?.prompt ||
      response?.data?.input_id ||
      response?.data?.prompt
        ? {
            id: response?.input_id || response?.data?.input_id,
            prompt: response?.prompt || response?.data?.prompt || '',
          }
        : extractInputRequest(outputText);

    const inputRequestId =
      response?.input_id ??
      response?.inputId ??
      response?.data?.input_id ??
      response?.data?.inputId ??
      response?.result?.input_id ??
      response?.result?.inputId ??
      response?.prompt?.input_id ??
      response?.prompt?.inputId ??
      response?.input?.id ??
      response?.input?.input_id ??
      parsedInput?.id ??
      null;

    let finalOutput = '';

    if (parsedInput?.id) {
      finalOutput = parsedInput.prompt || 'Input required';
    } else if (errorText && errorText.trim().length > 0) {
      finalOutput = `Error: ${errorText}`;
      if (outputText && outputText.length > 0) {
        finalOutput += `\n\nOutput:\n${outputText}`;
      }
    } else if (
      outputText !== undefined &&
      outputText !== null &&
      outputText !== ''
    ) {
      finalOutput = outputText;
    } else if (inputRequestId || status === 'input_required') {
      finalOutput = 'Input required';
    } else if (status === 'completed' && outputText === '') {
      finalOutput = '';
    } else {
      finalOutput = 'No output';
    }

    const executionTime =
      response?.execution_time ||
      response?.executionTime ||
      response?.data?.execution_time ||
      0;

    const images = response?.images || response?.data?.images || [];
    const imageData = images.map((img: any) => ({
      type: img.type || 'image/png',
      data: img.data || '',
      width: img.width,
      height: img.height,
    }));

    return {
      finalOutput,
      executionTime,
      imageData,
      inputRequestId,
      status,
      outputText,
    };
  };

  const extractCellsArray = (responseObj: any): any[] => {
    if (!responseObj || typeof responseObj !== 'object') return [];
    if (Array.isArray(responseObj.cells)) return responseObj.cells;
    if (Array.isArray(responseObj.data)) return responseObj.data;
    if (Array.isArray(responseObj.data?.cells)) return responseObj.data.cells;
    if (Array.isArray(responseObj.notebook?.cells)) return responseObj.notebook.cells;
    return [];
  };

  const extractCellOutput = (cellData: any) => {
    const outputText =
      cellData?.output !== undefined && cellData?.output !== null
        ? String(cellData.output)
        : cellData?.result !== undefined && cellData?.result !== null
          ? String(cellData.result)
          : cellData?.stdout !== undefined && cellData?.stdout !== null
            ? String(cellData.stdout)
            : '';

    const executionTime =
      cellData?.execution_time || cellData?.executionTime || 0;

    const images = cellData?.images || cellData?.apiResponse?.images || [];
    const imageData = images.length > 0 ? images.map((img: any) => ({
      type: img.type || 'image/png',
      data: img.data || '',
      width: img.width,
      height: img.height,
    })) : undefined;

    return { outputText, executionTime, imageData };
  };

  const refreshCellOutputFromServer = async (
    sessionId: string,
    cellId: string,
    backendCellId?: string | number,
    attempts: number = 3
  ) => {
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      try {
        const response = await mlNotebookApi.getNotebook(sessionId);
        const cellsData = extractCellsArray(response);
        const targetId = backendCellId ?? cellId;
        const serverCell = cellsData.find(
          (c: any) =>
            String(c.id || c.cell_id) === String(targetId)
        );
        if (!serverCell) {
          if (attempt < attempts - 1) {
            await new Promise((resolve) => setTimeout(resolve, 300));
            continue;
          }
          return;
        }

        const { outputText, executionTime, imageData } =
          extractCellOutput(serverCell);

        if (outputText === '' && (!imageData || imageData.length === 0)) {
          if (attempt < attempts - 1) {
            await new Promise((resolve) => setTimeout(resolve, 300));
            continue;
          }
          return;
        }

        setCells((prev) =>
          prev.map((c) =>
            String(c.id) === String(cellId)
              ? {
                  ...c,
                  output: outputText || c.output,
                  executionTime: executionTime || c.executionTime,
                  images: imageData ?? c.images,
                }
              : c,
          ),
        );
        return;
      } catch {
        if (attempt < attempts - 1) {
          await new Promise((resolve) => setTimeout(resolve, 300));
          continue;
        }
        return;
      }
    }
  };

  const handleRunCell = async (cellId: string) => {
    const cell = cells.find((c) => String(c.id) === String(cellId));
    if (!cell) {
      return;
    }

    setRunningCellId(cellId);
    setLoading(true);

    try {
      const notebookSession = await getOrCreateSession();
      const sessionId = notebookSession.session_id || currentSessionId;

      if (!sessionId) {
        throw new Error('No active session');
      }

      // Execute code via runCell API method
      const response = await mlNotebookApi.runCell(
        sessionId,
        Number(cellId) || cellId,
        cell.source || ''
      );

      const { finalOutput, executionTime, imageData, inputRequestId, status, outputText } =
        parseNotebookExecutionResponse(response);

      // Update cell with output - ensure we preserve the full output
      setCells((prev) =>
        prev.map((c) =>
          String(c.id) === String(cellId)
            ? {
                ...c,
                output: finalOutput === '' ? c.output : finalOutput, // avoid wiping output
                executionTime: executionTime,
                // Store full API response for debugging/display
                apiResponse: response,
                // Store image data for display
                images: imageData.length > 0 ? imageData : undefined,
                inputRequestId: inputRequestId || undefined,
              }
            : c,
        ),
      );

      const hasOutput =
        (outputText && outputText.trim().length > 0) ||
        (imageData && imageData.length > 0);

      if (!hasOutput && (!inputRequestId || status === 'completed')) {
        const backendId = cell.backendCellId ?? cellId;
        await refreshCellOutputFromServer(sessionId, String(cellId), backendId);
      }

      // Update notebook timestamp
      if (response.updated_at) {
        setNotebooks((prev) =>
          prev.map((n) =>
            n.session_id === sessionId
              ? { ...n, updated_at: response.updated_at }
              : n,
          ),
        );
      }
    } catch (error: any) {
      const errorMessage = error?.message || 'Error running cell. See console for details.';
      
      // Store error in cell for display
      setCells((prev) =>
        prev.map((c) =>
          String(c.id) === String(cellId)
            ? {
                ...c,
                output: `Error: ${errorMessage}`,
                apiResponse: { success: false, error: errorMessage },
              }
            : c,
        ),
      );
    } finally {
      setRunningCellId(null);
      setLoading(false);
    }
  };

  const normalizeUserInputs = (raw: string) => {
    return raw
      .split(/[\n,]+/)
      .map((part) => {
        const trimmed = part.trim();
        if (!trimmed) return '';
        const eqIndex = trimmed.indexOf('=');
        return eqIndex >= 0 ? trimmed.slice(eqIndex + 1).trim() : trimmed;
      })
      .filter((value) => value.length > 0);
  };

  const handleProvideInput = async (cellId: string, userInput: string) => {
    const cell = cells.find((c) => String(c.id) === String(cellId));
    if (!cell || !cell.inputRequestId) {
      return;
    }

    const normalizedInputs = normalizeUserInputs(userInput);
    if (normalizedInputs.length === 0) {
      return;
    }

    const [firstInput, ...remainingInputs] = normalizedInputs;

    setRunningCellId(cellId);
    setLoading(true);

    try {
      const notebookSession = await getOrCreateSession();
      const sessionId = notebookSession.session_id || currentSessionId;

      if (!sessionId) {
        throw new Error('No active session');
      }

      let currentInputId = String(cell.inputRequestId);
      let currentValue = firstInput;
      let pendingQueue = [...remainingInputs];

      while (currentInputId && currentValue !== undefined) {
        const response = await mlNotebookApi.provideInput(
          sessionId,
          currentInputId,
          currentValue
        );

        const {
          finalOutput,
          executionTime,
          imageData,
          inputRequestId,
          status,
          outputText,
        } = parseNotebookExecutionResponse(response);

        setCells((prev) =>
          prev.map((c) =>
            String(c.id) === String(cellId)
              ? {
                  ...c,
                  output: finalOutput === '' ? c.output : finalOutput,
                  executionTime: executionTime,
                  apiResponse: response,
                  images: imageData.length > 0 ? imageData : undefined,
                  inputRequestId: inputRequestId || undefined,
                  inputValue: inputRequestId ? c.inputValue : '',
                  inputQueue: pendingQueue,
                }
              : c,
          ),
        );

        if (response.updated_at) {
          setNotebooks((prev) =>
            prev.map((n) =>
              n.session_id === sessionId
                ? { ...n, updated_at: response.updated_at }
                : n,
            ),
          );
        }

        const hasOutput =
          (outputText && outputText.trim().length > 0) ||
          (imageData && imageData.length > 0);

        if (!hasOutput && (!inputRequestId || status === 'completed')) {
          const backendId = cell.backendCellId ?? cellId;
          await refreshCellOutputFromServer(sessionId, String(cellId), backendId);
        }

        if (inputRequestId && pendingQueue.length > 0) {
          currentInputId = String(inputRequestId);
          currentValue = pendingQueue.shift() as string;
          continue;
        }

        break;
      }
    } catch (error: any) {
      const errorMessage =
        error?.message || 'Error providing input. See console for details.';

      setCells((prev) =>
        prev.map((c) =>
          String(c.id) === String(cellId)
            ? {
                ...c,
                output: `Error: ${errorMessage}`,
                apiResponse: { success: false, error: errorMessage },
              }
            : c,
        ),
      );
    } finally {
      setRunningCellId(null);
      setLoading(false);
    }
  };

  const handleResetSession = async () => {
    if (!currentSessionId) {
      setCells([]);
      setFiles([]);
      return;
    }

    try {
      setLoading(true);
      await mlNotebookApi.session({
        action: 'reset_session',
        data: {
          session_id: currentSessionId,
        },
      });

      setCells([]);
      setFiles([]);
    } catch (error) {
      // Clear local state anyway
      setCells([]);
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSession = async () => {
    try {
      setLoading(true);

      const response = await mlNotebookApi.session({
        action: 'create_session',
        data: {},
      });

      if (response.session_id) {
        // Store session ID in sessionStorage for refresh detection
        sessionStorage.setItem(PENDING_SESSION_KEY, response.session_id);
        
        const newNotebook: NotebookItem = {
          id: Date.now(),
          session_id: response.session_id,
          title: response.title || notebookName || 'Notebook',
          created_at: response.created_at || new Date().toISOString(),
          updated_at: response.updated_at || new Date().toISOString(),
        };

        setCurrentSessionId(response.session_id);
        setNotebooks((prev) => [newNotebook, ...prev]);
        setCells([]);
        setFiles([]);
      } else {
        throw new Error('Failed to create session: no session_id in response');
      }
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNewNotebook = async () => {
    const sessionId = pendingSessionRef.current;
    const title = pendingNotebookTitleRef.current;
    if (!sessionId) {
      setShowRefreshDialog(false);
      sessionStorage.removeItem(PENDING_SESSION_KEY);
      sessionStorage.removeItem(PENDING_TITLE_KEY);
      return;
    }

    try {
      setLoading(true);

      // Save the notebook with the edited title
      await mlNotebookApi.notebook(sessionId, {
        action: 'save_notebook',
        data: {
          title: title,
          cells: [],
        },
      });

      sessionStorage.removeItem(PENDING_SESSION_KEY);
      sessionStorage.removeItem(PENDING_TITLE_KEY);
      setShowRefreshDialog(false);
      
      // Reload notebooks list
      const response = await mlNotebookApi.getNotebooks();
      let notebooksData: any[] = [];
      if (response.notebooks && Array.isArray(response.notebooks)) {
        notebooksData = response.notebooks;
      } else if (response.data && Array.isArray(response.data)) {
        notebooksData = response.data;
      }

      const mappedNotebooks = notebooksData.map((notebook: any) => ({
        id: notebook.id || Date.now() + Math.random(),
        session_id: notebook.session_id,
        title: notebook.title || 'Untitled Notebook',
        created_at: notebook.created_at,
        updated_at: notebook.updated_at,
        cells_count: notebook.cells_count,
        files_count: notebook.files_count,
        apiData: notebook,
      }));

      setNotebooks(mappedNotebooks);
    } catch (error) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleCancelNewNotebook = () => {
    sessionStorage.removeItem(PENDING_SESSION_KEY);
    sessionStorage.removeItem(PENDING_TITLE_KEY);
    setShowRefreshDialog(false);
    pendingSessionRef.current = null;
    pendingNotebookTitleRef.current = 'Notebook';
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      const notebookSession = await getOrCreateSession();
      const sessionId = notebookSession.session_id || currentSessionId;

      if (!sessionId) {
        throw new Error('No active session');
      }

      // Upload file using the upload API endpoint
      const response = await mlNotebookApi.uploadFile(sessionId, file);

      // Create file object from API response
      const uploadedFile = {
        id: response.file_id || Date.now(),
        file_id: response.file_id,
        name: response.filename || file.name,
        filename: response.filename || file.name,
        size: response.file_size || file.size,
        file_size: response.file_size || file.size,
        type: response.file_type || file.type,
        file_type: response.file_type || file.type,
        path: response.file_path || response.path || `uploaded://${file.name}`,
        file_path: response.file_path || response.path,
        copy_path: response.copy_path, // Store copy_path for direct download
        blob_name: response.blob_name, // Store blob_name
        last_modified: response.last_modified, // Store last_modified
        status: response.success !== false ? 'uploaded' : 'error',
        uploaded_at: response.uploaded_at || response.last_modified || new Date().toISOString(),
        created_at: response.created_at || response.uploaded_at || response.last_modified,
        apiResponse: response, // Store full API response for display
      };

      setFiles((prev) => [...prev, uploadedFile]);
    } catch (error: any) {
      
      // Add error file entry to show in UI
      const errorFile = {
        id: Date.now(),
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'error',
        error: error?.message || 'Upload failed',
        apiResponse: { success: false, error: error?.message },
      };
      setFiles((prev) => [...prev, errorFile]);
    } finally {
      // Reset input so the same file can be chosen again if needed
      e.target.value = '';
      setLoading(false);
    }
  };

  const handleAddCell = async () => {
    setLoading(true);
    try {
      const notebookSession = await getOrCreateSession();
      const sessionId = notebookSession.session_id || currentSessionId;

      if (!sessionId) {
        throw new Error('No active session');
      }

      // Store session ID in sessionStorage for refresh detection
      sessionStorage.setItem(PENDING_SESSION_KEY, sessionId);
      // Store current title (or default) for refresh detection
      const currentTitle = notebookSession.title || notebooks.find(n => n.session_id === sessionId)?.title || 'Notebook';
      sessionStorage.setItem(PENDING_TITLE_KEY, currentTitle);
      pendingNotebookTitleRef.current = currentTitle;

      // Use the new notebook API endpoint for creating cells
      const response = await mlNotebookApi.notebook(sessionId, {
        action: 'create_cell',
        data: {
          session_id: sessionId,
          cell_type: 'code',
          source: '',
        },
      });

      // Extract cell data from API response
      const newCell = {
        id: response.cell_id || response.id || Date.now(),
        backendCellId: response.cell_id || response.id,
        cell_type: response.cell_type || response.data?.cell_type || 'code',
        language: response.language || response.data?.language || 'python',
        source: response.source || response.data?.source || '',
        output: response.output || '',
        executionTime: response.execution_time || 0,
      };

      setCells((prev) => [...prev, newCell]);
    } catch (error) {
      // Fallback: add cell locally if API fails
      const newId = cells.length > 0 ? Math.max(...cells.map((c) => Number(c.id) || 0)) + 1 : 1;
      const newCell = {
        id: newId,
        backendCellId: newId,
        cell_type: 'code',
        language: 'python',
        source: '',
        output: '',
        executionTime: 0,
      };
      setCells((prev) => [...prev, newCell]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCell = async (cellId: string | number) => {
    const cell = cells.find((c) => String(c.id) === String(cellId));
    const backendId = cell?.backendCellId ?? cellId;

    // If no session, just remove locally
    if (!currentSessionId) {
      setCells((prev) => prev.filter((c) => String(c.id) !== String(cellId)));
      return;
    }

    try {
      setLoading(true);

      // Use DELETE /api/cell/{sessionId}/{cellId} endpoint
      try {
        await mlNotebookApi.deleteCell(currentSessionId, backendId as string | number);
      } catch (err) {
        // Fallback to session API if dedicated endpoint not available
        await mlNotebookApi.session({
          action: 'delete_cell',
          data: {
            session_id: currentSessionId,
            cell_id: backendId,
          },
        });
      }

      // Remove locally after successful delete
      setCells((prev) => prev.filter((c) => String(c.id) !== String(cellId)));
    } catch (error) {
      // On error, still remove locally to keep UI responsive
      setCells((prev) => prev.filter((c) => String(c.id) !== String(cellId)));
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotebook = async () => {
    // Find the current active notebook by session_id
    const currentNotebook = notebooks.find((n) => n.session_id === currentSessionId) || notebooks[0];
    const currentTitle = currentNotebook?.title || 'Notebook';
    const sessionId = currentNotebook?.session_id || currentSessionId;

    if (!sessionId) {
      return;
    }

    try {
      setLoading(true);

      // Prepare cells data with all information including outputs
      const cellsToSave = cells.map((cell) => ({
        id: cell.id,
        cell_id: cell.backendCellId || cell.id,
        cell_type: cell.cell_type || 'code',
        language: cell.language || 'python',
        source: cell.source || '',
        output: cell.output || '', // Save output data
        execution_time: cell.executionTime || 0,
        // Include any additional metadata
        apiResponse: cell.apiResponse,
      }));

      // Try using notebook API endpoint first (more appropriate for notebook operations)
      let response;
      try {
        response = await mlNotebookApi.notebook(sessionId, {
          action: 'save_notebook',
          data: {
            title: currentTitle,
            cells: cellsToSave,
          },
        });
      } catch (notebookError) {
        // Fallback to session API if notebook API fails
        response = await mlNotebookApi.session({
          action: 'save_notebook',
          data: {
            session_id: sessionId,
            title: currentTitle,
            cells: cellsToSave,
          },
        });
      }

      if (response.success !== false) {
        // Update notebooks list with saved data
        setNotebooks((prev) =>
          prev.map((n) =>
            n.session_id === sessionId
              ? {
                  ...n,
                  title: response.title || currentTitle,
                  updated_at: response.updated_at || new Date().toISOString(),
                  cells_count: cells.length,
                }
              : n,
          ),
        );
      }
    } catch (err: any) {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateKernel = async () => {
    if (kernelUrlErrorTimeoutRef.current) {
      window.clearTimeout(kernelUrlErrorTimeoutRef.current);
      kernelUrlErrorTimeoutRef.current = null;
    }

    const trimmedUrl = kernelServerUrl.trim();
    if (!trimmedUrl) {
      setKernelUrlError(true);
      kernelUrlErrorTimeoutRef.current = window.setTimeout(() => {
        setKernelUrlError(false);
        kernelUrlErrorTimeoutRef.current = null;
      }, 2500);
      return;
    }

    try {
      setLoading(true);
      setKernelUrlError(false);
      const notebookSession = await getOrCreateSession();
      const sessionId = notebookSession.session_id || currentSessionId;

      if (!sessionId) {
        throw new Error('No active session');
      }

      await mlNotebookApi.updateKernel(sessionId, trimmedUrl);
    } catch (error: any) {
    } finally {
      setLoading(false);
    }
  };

  const handleStartEditNotebook = (notebook: NotebookItem, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering notebook load
    setEditingNotebookId(notebook.id);
    setEditingNotebookTitle(sanitizeNotebookTitleInput(notebook.title || 'Notebook'));
    setTimeout(() => {
      const input = notebookTitleInputRefs.current.get(notebook.id);
      if (input) {
        input.focus();
        input.select();
      }
    }, 0);
  };

  const handleSaveNotebookTitle = async (notebook: NotebookItem) => {
    if (!editingNotebookTitle.trim()) {
      setEditingNotebookId(null);
      return;
    }

    const title = sanitizeNotebookTitleInput(editingNotebookTitle).trim();
    const sessionId = notebook.session_id;

    if (!sessionId) {
      setEditingNotebookId(null);
      return;
    }

    // Store the edited title in sessionStorage for refresh detection
    sessionStorage.setItem(PENDING_TITLE_KEY, title);
    pendingNotebookTitleRef.current = title;

    try {
      setLoading(true);

      // Try using notebook API endpoint first (more appropriate for notebook operations)
      let response;
      try {
        response = await mlNotebookApi.notebook(sessionId, {
          action: 'update_notebook_title',
          data: {
            title: title,
          },
        });
      } catch (notebookError) {
        // Fallback to session API if notebook API fails
        response = await mlNotebookApi.session({
          action: 'update_notebook_title',
          data: {
            session_id: sessionId,
            title: title,
          },
        });
      }

      // Update state regardless of response.success (as long as no error was thrown)
      // The API call succeeded, so we update the local state
      setNotebooks((prev) =>
        prev.map((n) =>
          n.id === notebook.id
            ? {
                ...n,
                title: response.title || title,
                updated_at: response.updated_at || new Date().toISOString(),
              }
            : n,
        ),
      );

      // Update the pending title ref to reflect the new title
      pendingNotebookTitleRef.current = response.title || title;

      setEditingNotebookId(null);
    } catch (err: any) {
      // Still update locally even if API fails (optimistic update)
      setNotebooks((prev) =>
        prev.map((n) =>
          n.id === notebook.id
            ? {
                ...n,
                title: title,
                updated_at: new Date().toISOString(),
              }
            : n,
        ),
      );
      
      // Update the pending title ref even on error
      pendingNotebookTitleRef.current = title;
      
      setEditingNotebookId(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEditNotebook = () => {
    setEditingNotebookId(null);
    setEditingNotebookTitle('');
  };

  const handleDeleteNotebook = async (notebook: NotebookItem, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering notebook load

    if (!notebook.session_id && !notebook.id) {
      // Remove from local list anyway
      setNotebooks((prev) => prev.filter((n) => n.id !== notebook.id));
      return;
    }

    // Show custom confirmation dialog
    setDeleteConfirmDialog({ show: true, notebook });
  };

  const confirmDeleteNotebook = async () => {
    const notebook = deleteConfirmDialog.notebook;
    if (!notebook) return;

    setDeleteConfirmDialog({ show: false, notebook: null });

    try {
      setLoading(true);

      // Prefer deleting by notebook id if available, fallback to session id
      if (notebook.id !== undefined && notebook.id !== null) {
        await mlNotebookApi.deleteNotebook(notebook.id);
      } else if (notebook.session_id) {
        await mlNotebookApi.deleteSession(notebook.session_id);
      }

      // Remove from notebooks list
      setNotebooks((prev) => prev.filter((n) => n.id !== notebook.id));

      // If deleted notebook was active, clear current session
      if (currentSessionId === notebook.session_id) {
        setCurrentSessionId(null);
        setCells([]);
        setFiles([]);
        setNotebookMetadata(null);
      }
    } catch (error: any) {
      // Still remove from local list even if API fails
      setNotebooks((prev) => prev.filter((n) => n.id !== notebook.id));
      
      if (currentSessionId === notebook.session_id) {
        setCurrentSessionId(null);
        setCells([]);
        setFiles([]);
        setNotebookMetadata(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const cancelDeleteNotebook = () => {
    setDeleteConfirmDialog({ show: false, notebook: null });
  };

  const loadNotebookBySessionId = async (sessionId: string, notebook?: NotebookItem) => {
    if (!sessionId) {
      return;
    }

    if (lastOpenedNotebookRef.current === sessionId) {
      return;
    }

    try {
      setLoading(true);

      // Use GET notebook API to fetch all notebook data
      const response = await mlNotebookApi.getNotebook(sessionId);

      // Ensure response is treated as an object (not array)
      const responseObj = Array.isArray(response) ? {} : response;

      // Parse cells from API response - handle multiple possible response structures
      let cellsData: any[] = [];
      if (responseObj && typeof responseObj === 'object') {
        if (responseObj.cells && Array.isArray(responseObj.cells)) {
          cellsData = responseObj.cells;
        } else if (responseObj.data && Array.isArray(responseObj.data)) {
          cellsData = responseObj.data;
        } else if (responseObj.data?.cells && Array.isArray(responseObj.data.cells)) {
          cellsData = responseObj.data.cells;
        } else if (responseObj.notebook?.cells && Array.isArray(responseObj.notebook.cells)) {
          cellsData = responseObj.notebook.cells;
        }
      }

      // Map API response to cell format - ensure all data is restored including outputs
      const mappedCells = cellsData.map((cell: any, index: number) => {
        // Extract image data if available
        const images = cell.images || (cell.apiResponse?.images) || [];
        const imageData = images.length > 0 ? images.map((img: any) => ({
          type: img.type || 'image/png',
          data: img.data || '',
          width: img.width,
          height: img.height,
        })) : undefined;

        return {
          id: cell.id || cell.cell_id || `cell-${Date.now()}-${index}`,
          backendCellId: cell.id || cell.cell_id,
          cell_type: cell.cell_type || cell.type || 'code',
          language: cell.language || 'python',
          source: cell.source || cell.content || cell.code || '',
          output: cell.output || cell.result || cell.stdout || '', // Restore saved output
          executionTime: cell.execution_time || cell.executionTime || 0,
          apiResponse: cell, // Store full API response
          // Preserve any additional metadata
          inputValue: cell.inputValue,
          inputRequestId:
            cell.inputRequestId || cell.input_id || cell.inputId || undefined,
          images: imageData, // Restore saved images
        };
      });

      // Always set cells, even if empty array
      setCells(mappedCells);

      // Parse files from API response
      if (responseObj && typeof responseObj === 'object' && 'files' in responseObj && Array.isArray(responseObj.files)) {
        setFiles(responseObj.files);
      }

      // Update notebook with API data
      const matchingNotebook = notebook || notebooks.find((n) => n.session_id === sessionId);
      const updatedNotebook: NotebookItem = matchingNotebook
        ? {
            ...matchingNotebook,
            title:
              (responseObj && typeof responseObj === 'object' && 'title' in responseObj ? responseObj.title : null) ||
              matchingNotebook.title,
            created_at:
              (responseObj && typeof responseObj === 'object' && 'created_at' in responseObj ? responseObj.created_at : null) ||
              matchingNotebook.created_at,
            updated_at:
              (responseObj && typeof responseObj === 'object' && 'updated_at' in responseObj ? responseObj.updated_at : null) ||
              matchingNotebook.updated_at,
          }
        : {
            id: Date.now(),
            session_id: sessionId,
            title:
              (responseObj && typeof responseObj === 'object' && 'title' in responseObj ? responseObj.title : null) || 'Notebook',
            created_at:
              (responseObj && typeof responseObj === 'object' && 'created_at' in responseObj ? responseObj.created_at : null) ||
              new Date().toISOString(),
            updated_at:
              (responseObj && typeof responseObj === 'object' && 'updated_at' in responseObj ? responseObj.updated_at : null) ||
              new Date().toISOString(),
          };

      // Store notebook metadata from API
      setNotebookMetadata({
        session_id: (responseObj && typeof responseObj === 'object' && 'session_id' in responseObj ? responseObj.session_id : null) || sessionId,
        title: (responseObj && typeof responseObj === 'object' && 'title' in responseObj ? responseObj.title : null),
        created_at: (responseObj && typeof responseObj === 'object' && 'created_at' in responseObj ? responseObj.created_at : null),
        updated_at: (responseObj && typeof responseObj === 'object' && 'updated_at' in responseObj ? responseObj.updated_at : null),
        metadata: (responseObj && typeof responseObj === 'object' && 'metadata' in responseObj ? responseObj.metadata : null),
        cells_count: mappedCells.length,
        files_count: (responseObj && typeof responseObj === 'object' && 'files' in responseObj && Array.isArray(responseObj.files) ? responseObj.files.length : 0),
      });

      setCurrentSessionId(sessionId);
      lastOpenedNotebookRef.current = sessionId;
      localStorage.setItem(LAST_NOTEBOOK_STORAGE_KEY, sessionId);

      // Ensure the selected notebook is at the top of the list with updated data
      setNotebooks((prev) => {
        return [
          updatedNotebook,
          ...prev.filter((n) => n.session_id !== sessionId),
        ];
      });
    } catch (error) {
      // Fallback: try POST notebook API with get_cells action
      try {
        const fallbackResponse = await mlNotebookApi.notebook(sessionId, {
          action: 'get_cells',
          data: {},
        });

        let cellsData: any[] = [];
        const fallbackResponseObj = Array.isArray(fallbackResponse) ? {} : fallbackResponse;
        
        if (fallbackResponseObj && typeof fallbackResponseObj === 'object') {
          if (fallbackResponseObj.cells && Array.isArray(fallbackResponseObj.cells)) {
            cellsData = fallbackResponseObj.cells;
          } else if (fallbackResponseObj.data && Array.isArray(fallbackResponseObj.data)) {
            cellsData = fallbackResponseObj.data;
          } else if (fallbackResponseObj.data?.cells && Array.isArray(fallbackResponseObj.data.cells)) {
            cellsData = fallbackResponseObj.data.cells;
          }
        }

        const mappedCells = cellsData.map((cell: any, index: number) => ({
          id: cell.id || cell.cell_id || `cell-${Date.now()}-${index}`,
          backendCellId: cell.id || cell.cell_id,
          cell_type: cell.cell_type || cell.type || 'code',
          language: cell.language || 'python',
          source: cell.source || cell.content || cell.code || '',
          output: cell.output || cell.result || cell.stdout || '',
          executionTime: cell.execution_time || cell.executionTime || 0,
          apiResponse: cell,
          inputValue: cell.inputValue,
          inputRequestId:
            cell.inputRequestId || cell.input_id || cell.inputId || undefined,
        }));

        setCells(mappedCells);
        
        // Also set metadata if available
        if (mappedCells.length > 0) {
          setNotebookMetadata({
            session_id: sessionId,
            cells_count: mappedCells.length,
          });
        }

        setCurrentSessionId(sessionId);
        lastOpenedNotebookRef.current = sessionId;
        localStorage.setItem(LAST_NOTEBOOK_STORAGE_KEY, sessionId);
      } catch (fallbackError) {
        setCells([]);
        setCurrentSessionId(null);
        localStorage.removeItem(LAST_NOTEBOOK_STORAGE_KEY);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoadNotebook = async (notebook: NotebookItem) => {
    if (!notebook.session_id) {
      return;
    }

    await loadNotebookBySessionId(notebook.session_id, notebook);
  };

  // Load data from API when tabs are opened - only fetch data for the active tab
  useEffect(() => {
    const fetchTabData = async () => {
      const sessionId = currentSessionId || notebooks[0]?.session_id;

      // Clear unrelated data when switching tabs
      if (leftTab === 'notebooks') {
        // Notebooks tab - only show notebooks, clear other data
        setFiles([]);
        return; // Notebooks are already loaded on mount
      } else if (leftTab === 'files') {
        // Files tab - only show files, clear other data
        if (!sessionId) {
          setFiles([]);
          return;
        }

        try {
          setLoading(true);
          // Use GET /api/files/{session_id} endpoint to fetch files
          const response = await mlNotebookApi.getFiles(sessionId);

          // Parse files from API response
          let filesData: any[] = [];
          if (response.files && Array.isArray(response.files)) {
            filesData = response.files;
          } else if (response.data && Array.isArray(response.data)) {
            filesData = response.data;
          }

          // Map API response to file format
          const mappedFiles = filesData.map((file: any) => ({
            id: file.id || file.file_id || Date.now() + Math.random(),
            file_id: file.file_id || file.id,
            name: file.name || file.filename,
            filename: file.filename || file.name,
            path: file.path || file.file_path,
            file_path: file.file_path || file.path,
            copy_path: file.copy_path, // Store copy_path for direct download
            blob_name: file.blob_name, // Store blob_name
            last_modified: file.last_modified, // Store last_modified
            size: file.size || file.file_size,
            file_size: file.file_size || file.size,
            type: file.type || file.file_type,
            file_type: file.file_type || file.type,
            uploaded_at: file.uploaded_at || file.created_at || file.last_modified,
            created_at: file.created_at || file.uploaded_at || file.last_modified,
            status: 'uploaded',
            apiResponse: file, // Store full API response
          }));

          setFiles(mappedFiles);
        } catch (error) {
          // Fallback: try session API
          try {
            const fallbackResponse = await mlNotebookApi.session({
              action: 'list_files',
              data: {
                session_id: sessionId,
              },
            });

            if (fallbackResponse.files && Array.isArray(fallbackResponse.files)) {
              setFiles(fallbackResponse.files);
            } else if (fallbackResponse.data && Array.isArray(fallbackResponse.data)) {
              setFiles(fallbackResponse.data);
            } else {
              setFiles([]);
            }
          } catch (fallbackError) {
            setFiles([]);
          }
        } finally {
          setLoading(false);
        }
      }
    };

    void fetchTabData();
  }, [leftTab, currentSessionId, notebooks]);

  return (
    <div className="flex w-full bg-[#0B1B34] min-w-0">
      {/* Left Sidebar */}
      <div className="w-72 bg-[#0f1f38] border-r border-[#1a2840] flex flex-col shrink-0 h-[calc(100vh-72px)] sm:fixed sm:left-16 sm:top-[72px] sm:z-40 sm:overflow-y-auto">
        <Tabs value={leftTab} onValueChange={setLeftTab} className="flex-1 flex flex-col min-h-0">
          <TabsList className="grid grid-cols-2 bg-[#1a2332] border-b border-[#1a2840] rounded-none h-12 text-xs text-gray-400">
            <TabsTrigger
              value="notebooks"
              className="flex items-center justify-center text-gray-300 hover:text-white data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
            >
              <BookOpen className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger
              value="files"
              className="flex items-center justify-center text-gray-300 hover:text-white data-[state=active]:bg-[#C21807] data-[state=active]:text-white"
            >
              <FileCode className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notebooks" className="flex-1 h-full overflow-y-auto p-4 mt-0 bg-[#0f1f38] min-h-0">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-medium text-gray-400">SAVED NOTEBOOKS</h4>
              {notebooks.length > 0 && (
                <span className="text-xs text-gray-500">
                  {notebooks.length} {notebooks.length === 1 ? 'notebook' : 'notebooks'}
                </span>
              )}
            </div>
            <div className="space-y-2 h-[400px] overflow-y-auto scrollbar-thin scrollbar-track-[#1a2840] scrollbar-thumb-[#C21807] hover:scrollbar-thumb-[#C21807]/80">
              {notebooks && notebooks.length > 0 ? (
                notebooks.map((notebook: NotebookItem) => (
                  <div
                    key={notebook.id}
                    onClick={() => handleLoadNotebook(notebook)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleLoadNotebook(notebook);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open notebook ${notebook.title || notebook.id}`}
                    className={`bg-[#1a2840]/50 border rounded-lg p-3 hover:border-[#C21807]/30 hover:bg-[#1a2840]/70 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C21807]/60 ${
                      currentSessionId === notebook.session_id
                        ? 'border-[#C21807]/50 bg-[#1a2840]/70'
                        : 'border-[#2a3441]'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2 gap-2 overflow-hidden">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <BookOpen className="w-4 h-4 text-[#F5C518] shrink-0" />
                        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                          {editingNotebookId === notebook.id ? (
                            <div className="flex items-center gap-1">
                              <Input
                                ref={(el) => {
                                  if (el) {
                                    notebookTitleInputRefs.current.set(notebook.id, el);
                                  } else {
                                    notebookTitleInputRefs.current.delete(notebook.id);
                                  }
                                }}
                                value={editingNotebookTitle}
                                onChange={(e) => setEditingNotebookTitle(sanitizeNotebookTitleInput(e.target.value))}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    handleSaveNotebookTitle(notebook);
                                  } else if (e.key === 'Escape') {
                                    handleCancelEditNotebook();
                                  }
                                }}
                                className="h-7 text-sm bg-[#1a2840] border-[#2a3441] text-gray-300 flex-1"
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                              />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSaveNotebookTitle(notebook);
                                }}
                                className="p-1 hover:bg-green-900/30 rounded border border-green-800/30 hover:border-green-700/50 transition-colors shrink-0"
                                title="Save"
                                disabled={loading}
                              >
                                <Check className="w-3 h-3 text-green-400" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCancelEditNotebook();
                                }}
                                className="p-1 hover:bg-gray-900/30 rounded border border-gray-800/30 hover:border-gray-700/50 transition-colors shrink-0"
                                title="Cancel"
                                disabled={loading}
                              >
                                <X className="w-3 h-3 text-gray-400" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <span
                                className="text-sm text-gray-300 font-medium truncate hover:text-white transition-colors"
                                title="Click anywhere to open"
                              >
                                {notebook.title || `Notebook ${notebook.id}`}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      {/* Action Buttons */}
                      <div className="flex items-center gap-1 shrink-0 flex-wrap">
                        {/* API Status Indicator */}
                        {notebook.session_id && (
                          <>
                            {currentSessionId === notebook.session_id && (
                              <span className="px-2 py-0.5 bg-[#C21807]/30 text-[#C21807] rounded border border-[#C21807]/50 text-xs whitespace-nowrap">
                                Active
                              </span>
                            )}
                            {/* Edit Button */}
                            {editingNotebookId !== notebook.id && (
                              <button
                                onClick={(e) => handleStartEditNotebook(notebook, e)}
                                className="p-1 hover:bg-blue-900/30 rounded border border-blue-800/30 hover:border-blue-700/50 transition-colors shrink-0"
                                title="Edit notebook name"
                                disabled={loading}
                              >
                                <Edit2 className="w-3 h-3 text-blue-400" />
                              </button>
                            )}
                            {/* Delete Button */}
                            <button
                              onClick={(e) => handleDeleteNotebook(notebook, e)}
                              className="p-1 hover:bg-red-900/30 rounded border border-red-800/30 hover:border-red-700/50 transition-colors shrink-0"
                              title="Delete notebook"
                              disabled={loading}
                            >
                              <Trash2 className="w-3 h-3 text-red-400" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-gray-500">
                      <span className="text-[10px] text-gray-400">
                        Click anywhere on this card to open the notebook
                      </span>
                      {/* Show API data if available */}
                      {(notebook.cells_count !== undefined || notebook.files_count !== undefined) && (
                        <div className="flex items-center gap-2 mb-1">
                          {notebook.cells_count !== undefined && (
                            <span className="px-1.5 py-0.5 bg-blue-900/30 text-blue-400 rounded text-[10px]">
                              {notebook.cells_count} cells
                            </span>
                          )}
                          {notebook.files_count !== undefined && notebook.files_count > 0 && (
                            <span className="px-1.5 py-0.5 bg-purple-900/30 text-purple-400 rounded text-[10px]">
                              {notebook.files_count} files
                            </span>
                          )}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span>
                          {notebook.created_at
                            ? new Date(notebook.created_at).toLocaleDateString()
                            : '-'}
                        </span>
                        {notebook.updated_at && (
                          <span>
                            Updated: {new Date(notebook.updated_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No saved notebooks yet. Click "Create Session" to start.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="files" className="p-4 mt-0 bg-[#0f1f38]">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-medium text-gray-400">UPLOADED FILES</h4>
              {files.length > 0 && (
                <span className="text-xs text-gray-500">
                  {files.length} {files.length === 1 ? 'file' : 'files'}
                </span>
              )}
            </div>
            <div className="space-y-2">
              {files && files.length > 0 ? (
                files.map((file: any, index: number) => (
                  <div
                    key={file.id || index}
                    className={`bg-[#1a2840]/50 border rounded-lg p-3 ${
                      file.status === 'error'
                        ? 'border-red-800/50'
                        : file.status === 'uploaded'
                        ? 'border-green-800/50'
                        : 'border-[#2a3441]'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <FileCode className="w-4 h-4 text-[#F5C518] shrink-0" />
                        <div className="flex flex-col flex-1 min-w-0">
                          <span className="text-sm text-gray-300 font-medium truncate">
                            {file.name ||
                              file.filename ||
                              file.originalName ||
                              `File ${index + 1}`}
                          </span>
                          {file.copy_path && (
                            <span className="text-xs text-gray-500 font-mono truncate" title={file.copy_path}>
                              {file.copy_path}
                            </span>
                          )}
                          {!file.copy_path && file.path && (
                            <span className="text-xs text-gray-500 font-mono truncate" title={file.path}>
                              {file.path}
                            </span>
                          )}
                          {file.uploaded_at && (
                            <span className="text-xs text-gray-500">
                              Uploaded: {new Date(file.uploaded_at).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        {/* Error Status Indicator */}
                        {file.status === 'error' && (
                          <span className="px-2 py-0.5 bg-red-900/30 text-red-400 rounded border border-red-800/50 text-xs">
                            Error
                          </span>
                        )}
                        {/* Download Button */}
                        {file.status !== 'error' && (
                          <button
                            onClick={(e) => handleDownloadFile(file, e)}
                            className="p-1.5 hover:bg-[#C21807]/20 rounded border border-[#C21807]/30 hover:border-[#C21807]/50 transition-colors shrink-0"
                            title="Download file"
                            disabled={loading}
                          >
                            <Download className="w-4 h-4 text-[#C21807]" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      {file.size && (
                        <span className="text-gray-500">
                          {(file.size / 1024).toFixed(2)} KB
                        </span>
                      )}
                      {file.type && (
                        <span className="text-gray-500">
                          {file.type}
                        </span>
                      )}
                      {file.file_id && (
                        <span className="text-[#F5C518] font-mono text-[10px]">
                          ID: {file.file_id}
                        </span>
                      )}
                    </div>
                    {file.error && (
                      <div className="mt-2 text-xs text-red-400 bg-red-900/20 p-2 rounded border border-red-800/30">
                        {file.error}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No files uploaded yet. Click "Upload File" to add files.
                </div>
              )}
            </div>
          </TabsContent>

        </Tabs>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 ml-0 sm:ml-72">
        {/* Toolbar */}
        <div className="h-14 bg-[#0f1f38] border-b border-[#1a2840] flex items-center justify-between px-6 shrink-0 fixed top-[72px] left-0 right-0 sm:left-[22rem] z-30">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="*/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <FileCode className="w-5 h-5 text-[#F5C518]" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-gray-300 font-medium px-2 py-1 truncate max-w-[220px] sm:max-w-[320px]">
                  {notebooks[0]?.title || 'Notebook'}
                </span>
                {notebookMetadata && (
                  <div className="flex items-center gap-2 min-w-0">
                    {notebookMetadata.cells_count !== undefined && (
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {notebookMetadata.cells_count} cells
                      </span>
                    )}
                    {notebookMetadata.files_count !== undefined && notebookMetadata.files_count > 0 && (
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {notebookMetadata.files_count} files
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden xl:flex items-center gap-2 relative">
              <Input
                value={kernelServerUrl}
                onChange={(e) => {
                  setKernelServerUrl(e.target.value);
                  if (kernelUrlError) {
                    setKernelUrlError(false);
                  }
                }}
                placeholder={kernelUrlError ? 'Kernel URL required' : 'Kernel server URL'}
                className={`h-9 w-45 bg-[#1a2840] text-gray-300 text-sm ${
                  kernelUrlError
                    ? 'border-red-500 ring-1 ring-red-400/50 placeholder:text-red-300'
                    : 'border-[#2a3441]'
                }`}
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleUpdateKernel}
                disabled={loading}
                className="h-9 border-[#2a3441] bg-background text-foreground hover:bg-background hover:text-foreground"
              >
                Connect Kernel
              </Button>
            </div>
            {/* <Select value={runtime} onValueChange={setRuntime}>
              <SelectTrigger className="w-32 h-9 bg-[#1a2840] border-[#2a3441] text-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                <SelectItem value="cpu">CPU</SelectItem>
                <SelectItem value="gpu">GPU</SelectItem>
                <SelectItem value="tpu">TPU</SelectItem>
              </SelectContent>
            </Select> */}

            {/* <Button
              size="sm"
              variant="outline"
              onClick={handleRunAll}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              <Play className="w-4 h-4 mr-2" />
              {loading ? 'Running...' : 'Run All'}
            </Button> */}
            <Button
              size="sm"
              variant="outline"
              onClick={handleResetSession}
              disabled={loading}
              className="h-9 border-[#2a3441] bg-background text-foreground hover:bg-background hover:text-foreground"
            >
              Reset Session
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCreateSession}
              disabled={loading}
              className="h-9 border-[#2a3441] bg-background text-foreground hover:bg-background hover:text-foreground"
            >
              Create Session
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleUploadClick}
              disabled={loading}
              className="h-9 border-[#2a3441] bg-background text-foreground hover:bg-background hover:text-foreground"
            >
              Upload File
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSaveNotebook}
              disabled={loading}
              className="h-9 border-[#2a3441] bg-background text-foreground hover:bg-background hover:text-foreground"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>

        {/* Notebook Content */}
        <div className="flex-1 bg-[#0B1B34] h-[calc(100vh-72px)] overflow-y-auto pt-14">
          <div className="max-w-5xl mx-auto p-6 pb-12">
            {loading && cells.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#F5C518] mb-4"></div>
                <p className="text-gray-400 text-sm">Loading notebook data...</p>
              </div>
            ) : cells.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <BookOpen className="w-16 h-16 text-gray-600 mb-4" />
                <p className="text-gray-400 text-lg mb-2">No cells in this notebook</p>
                <p className="text-gray-500 text-sm mb-6">Click "Add Cell" to start creating your notebook</p>
                <Button
                  variant="outline"
                  onClick={handleAddCell}
                  className="border-[#2a3441] hover:bg-[#1a2840]"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Cell
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cells.map((cell) => (
                <div key={cell.id} className="relative">
                  <NotebookCell
                    id={String(cell.id)}
                    type={cell.cell_type}
                    content={cell.source}
                    output={cell.output}
                    executionTime={cell.executionTime}
                    onRun={() => handleRunCell(String(cell.id))}
                    isRunning={runningCellId === cell.id}
                    inputValue={cell.inputValue}
                    inputRequestId={cell.inputRequestId}
                    showInput={Boolean(cell.inputRequestId)}
                    images={cell.images}
                    onInputChange={(value) =>
                      setCells((prev) =>
                        prev.map((c) =>
                          c.id === cell.id ? { ...c, inputValue: value } : c,
                        ),
                      )
                    }
                    onInputSubmit={(value) =>
                      handleProvideInput(String(cell.id), value)
                    }
                    onContentChange={(content) =>
                      handleUpdateCellContent(cell.id, content)
                    }
                    onDelete={() => handleDeleteCell(cell.id)}
                  />
                  {/* Execution Time Indicator */}
                  {cell.executionTime && cell.executionTime > 0 && (
                    <div className="absolute top-2 right-2 flex items-center gap-2 text-xs">
                      <span className="px-2 py-1 bg-blue-900/30 text-blue-400 rounded border border-blue-800/50">
                        {cell.executionTime}ms
                      </span>
                    </div>
                  )}
                </div>
                ))}
              </div>
            )}

            {cells.length > 0 && (
              <div className="mt-6 mb-6 flex justify-center">
              <Button
                variant="outline"
                onClick={handleAddCell}
                className="border-[#2a3441] hover:bg-[#1a2840]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Cell
              </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom Delete Confirmation Dialog */}
      {deleteConfirmDialog.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#0f1f38] border border-[#2a3441] rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Delete Notebook</h3>
            <p className="text-gray-400 mb-6">
              Are you sure you want to delete "{deleteConfirmDialog.notebook?.title}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={cancelDeleteNotebook}
                className="border-[#2a3441] hover:bg-[#1a2840]"
              >
                Cancel
              </Button>
              <Button
                onClick={confirmDeleteNotebook}
                className="bg-[#C21807] hover:bg-[#C21807]/90 text-white"
              >
                OK
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Save Notebook Dialog */}
      {showRefreshDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#0f1f38] border border-[#2a3441] rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Save Notebook?</h3>
            <p className="text-gray-400 mb-6">
              You have unsaved changes. Would you like to save your notebook before refreshing?
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={handleCancelNewNotebook}
                className="border-[#2a3441] hover:bg-[#1a2840]"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveNewNotebook}
                className="bg-[#C21807] hover:bg-[#C21807]/90 text-white"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


