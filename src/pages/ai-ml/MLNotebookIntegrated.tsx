import { useEffect, useState, useRef, ChangeEvent } from 'react';
import { NotebookCell } from '../../components/features/ml-notebook/NotebookCell';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { 
  Play, 
  Save, 
  Plus,
  FileCode,
  Database,
  Brain,
  Settings as SettingsIcon,
  BookOpen,
} from 'lucide-react';
import { mlNotebookApi } from '../../api/services';
interface NotebookItem {
  id: number;
  session_id?: string;
  title: string;
  created_at?: string;
  updated_at?: string;
}

export function MLNotebookIntegrated() {
  const [runtime, setRuntime] = useState('gpu');
  const [cells, setCells] = useState<any[]>([]);
  const [_trainingData] = useState<any[]>([]);
  const [datasets] = useState<any[]>([]);
  const [models] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [notebooks, setNotebooks] = useState<NotebookItem[]>([]);
  const [_logs] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [runningCellId, setRunningCellId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState('notebooks');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [notebookName, setNotebookName] = useState('');

  // Load notebooks list from backend on mount
  useEffect(() => {
    const fetchNotebooks = async () => {
      try {
        setLoading(true);
        const response = await mlNotebookApi.listNotebooks();
        setNotebooks(response.notebooks || []);
      } catch (error) {
        console.error('Failed to fetch notebooks from ML Notebook API', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchNotebooks();
  }, []);

  const handleRunAll = async () => {
    // TODO: wire to ML backend run-all endpoint when available
  };

  /**
   * Ensure we have an active backend notebook session.
   * If none exists, create one via the /api/session endpoint (create_session).
   */
  const getOrCreateSession = async () => {
    const existing = notebooks[0];
    if (existing?.session_id) {
      return existing;
    }

    const sessionResponse = await mlNotebookApi.session({
      action: 'create_session',
    });

    const nowIso = new Date().toISOString();
    const newNotebook: NotebookItem = {
      id: sessionResponse.notebook_id,
      session_id: sessionResponse.session_id,
      title: notebookName || 'Notebook',
      created_at: nowIso,
      updated_at: nowIso,
    };

    setNotebooks([newNotebook]);
    return newNotebook;
  };

  const handleUpdateCellContent = async (
    cellId: string | number,
    content: string,
  ) => {
    // Local-only update (no backend)
    setCells((prev) =>
      prev.map((c) => (c.id === cellId ? { ...c, source: content } : c)),
    );
  };

  const handleRunCell = async (cellId: string) => {
    const cell = cells.find((c) => String(c.id) === String(cellId));
    if (!cell) {
      console.warn('Cell not found for run:', cellId);
      return;
    }

    setRunningCellId(cellId);
    setLoading(true);

    try {
      const notebookSession = await getOrCreateSession();
      const backendCellId = Number(cell.backendCellId ?? cell.id);

      const response = await mlNotebookApi.runCell(notebookSession.session_id!, {
        action: 'run_cell',
        data: {
          cell_id: backendCellId,
          code: cell.source,
        },
      });

      setCells((prev) =>
        prev.map((c) =>
          String(c.id) === String(cellId)
            ? {
                ...c,
                // Show only the actual execution output (or error), no extra status text
                output:
                  response.error && response.error.trim().length > 0
                    ? `Error: ${response.error}`
                    : response.output || '',
              }
            : c,
        ),
      );

      const nowIso = new Date().toISOString();
      setNotebooks((prev) => {
        const current = prev[0] || notebookSession;
        return [
          {
            ...current,
            updated_at: nowIso,
          },
        ];
      });
    } catch (error) {
      console.error('Failed to run cell via ML Notebook API', error);
      setCells((prev) =>
        prev.map((c) =>
          String(c.id) === String(cellId)
            ? {
                ...c,
                output: 'Error while calling ML Notebook API. See console for details.',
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
    // Clear local UI state only for now
    setCells([]);
    setFiles([]);
  };

  const handleCreateSession = async () => {
    try {
      setLoading(true);
      const sessionResponse = await mlNotebookApi.session({
        action: 'create_session',
      });

      const nowIso = new Date().toISOString();
      const newNotebook: NotebookItem = {
        id: sessionResponse.notebook_id,
        session_id: sessionResponse.session_id,
        title: notebookName || 'Notebook',
        created_at: nowIso,
        updated_at: nowIso,
      };

      setNotebooks((prev) => [newNotebook, ...prev]);
      setCells([]);
      setFiles([]);
    } catch (error) {
      console.error('Failed to create session via ML Notebook API', error);
    } finally {
      setLoading(false);
    }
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

      const uploadResult = await mlNotebookApi.upload(
        notebookSession.session_id!,
        file,
      );

      // Track uploaded file info from API in state
      setFiles((prev) => [
        ...prev,
        {
          name: uploadResult.filename,
          size: file.size,
          status: uploadResult.status,
          path: uploadResult.path,
        },
      ]);
    } catch (error) {
      console.error('Failed to upload file via ML Notebook API', error);
    } finally {
      // Reset input so the same file can be chosen again if needed
      e.target.value = '';
      setLoading(false);
    }
  };

  const handleAddCell = async () => {
    setLoading(true);
    try {
      const defaultSource = '';
      const notebookSession = await getOrCreateSession();
      const response = await mlNotebookApi.notebook(notebookSession.session_id!, {
        action: 'create_cell',
        data: {
          cell_type: 'code',
          source: defaultSource,
        },
      });

      const newId =
        cells.length > 0 ? Math.max(...cells.map((c) => Number(c.id) || 0)) + 1 : 1;

      const newCell = {
        id: newId,
        backendCellId: response.cell_id ?? newId,
        cell_type: 'code',
        language: 'python',
        source: defaultSource,
        // Start with empty output; user will see real output after running the cell
        output: '',
        executionTime: 0,
      };

      setCells((prev) => [...prev, newCell]);

      const nowIso = new Date().toISOString();
      setNotebooks((prev) => {
        const current = prev[0] || notebookSession;
        return [
          {
            ...current,
            updated_at: nowIso,
          },
        ];
      });
    } catch (error) {
      console.error('Failed to add cell via ML Notebook API', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCell = async (cellId: string | number) => {
    // Local-only delete
    setCells((prev) => prev.filter((c) => String(c.id) !== String(cellId)));
  };

  const handleSaveNotebook = async () => {
    // Show dialog to get notebook name
    const currentTitle = notebooks[0]?.title || 'Notebook';
    setNotebookName(currentTitle);
    setShowSaveDialog(true);
  };

  const handleSaveNotebookConfirm = async () => {
    if (!notebookName.trim()) {
      return;
    }

    try {
      setLoading(true);
      setShowSaveDialog(false);

      const title = notebookName.trim();

      const nowIso = new Date().toISOString();
      const fallbackNotebook: NotebookItem = {
        id: notebooks[0]?.id ?? Date.now(),
        session_id: 'local',
        title,
        created_at: notebooks[0]?.created_at ?? nowIso,
        updated_at: nowIso,
      };

      // Optimistically ensure the saved notebook appears in the left "Saved Notebooks" list
      setNotebooks((prev) => {
        const existingIndex = prev.findIndex(
          (n) =>
            n.id === fallbackNotebook.id ||
            String(n.session_id) === String(fallbackNotebook.session_id),
        );

        if (existingIndex >= 0) {
          const copy = [...prev];
          copy[existingIndex] = { ...copy[existingIndex], ...fallbackNotebook };
          return copy;
        }        
        return [fallbackNotebook, ...prev];
      });
    } catch (err: any) {
      console.error('Failed to save notebook', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadNotebook = async (notebook: NotebookItem) => {
    if (!notebook.session_id) {
      console.warn('Notebook has no session_id, cannot load from backend');
      return;
    }

    try {
      setLoading(true);
      const detailResponse = await mlNotebookApi.getNotebook(
        notebook.session_id,
      );

      const nb = detailResponse.notebook;

      // Map backend cells to UI cells, preserving order_index
      const mappedCells =
        nb.cells
          ?.slice()
          .sort((a, b) => a.order_index - b.order_index)
          .map((cell) => ({
            id: String(cell.id),
            backendCellId: cell.id,
            cell_type: cell.cell_type,
            language: 'python',
            source: cell.source,
            output: cell.output ?? '',
            executionTime: 0,
          })) ?? [];

      setCells(mappedCells);

      // Ensure the selected notebook is at the top of the list with latest data
      setNotebooks((prev) => {
        const updated: NotebookItem = {
          id: nb.id,
          session_id: notebook.session_id,
          title: nb.title,
          created_at: nb.created_at,
          updated_at: nb.updated_at,
        };

        return [
          updated,
          ...prev.filter((n) => n.session_id !== notebook.session_id),
        ];
      });
    } catch (error) {
      console.error('Failed to load notebook from ML Notebook API', error);
    } finally {
      setLoading(false);
    }
  };

  // Load files from backend when the Files tab is opened
  useEffect(() => {
    const fetchFiles = async () => {
      if (leftTab !== 'files') return;

      try {
        setLoading(true);
        const notebookSession = await getOrCreateSession();
        const filesResponse = await mlNotebookApi.listFiles(
          notebookSession.session_id!,
        );
        setFiles(filesResponse.files || []);
      } catch (error) {
        console.error('Failed to fetch files from ML Notebook API', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchFiles();
  }, [leftTab]);

  return (
    <div className="flex h-[calc(100vh-72px)] bg-[#0B1B34]">
      {/* Left Sidebar */}
      <div className="w-72 bg-[#0f1f38] border-r border-[#1a2840] flex flex-col overflow-hidden">
        <Tabs value={leftTab} onValueChange={setLeftTab} className="flex-1 flex flex-col">
          <TabsList className="grid grid-cols-5 bg-[#1a2332] border-b border-[#1a2840] rounded-none h-12">
            <TabsTrigger value="notebooks" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
              <BookOpen className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="datasets" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
              <Database className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="models" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
              <Brain className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="files" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
              <FileCode className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="env" className="data-[state=active]:bg-[#C21807] data-[state=active]:text-white">
              <SettingsIcon className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notebooks" className="flex-1 overflow-auto p-4 mt-0">
            <h4 className="text-xs font-medium text-gray-400 mb-3">SAVED NOTEBOOKS</h4>
            <div className="space-y-2">
              {notebooks && notebooks.length > 0 ? (
                notebooks.map((notebook: NotebookItem) => (
                  <div
                    key={notebook.id}
                    onClick={() => handleLoadNotebook(notebook)}
                    className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#F5C518]" />
                        <span className="text-sm text-gray-300 font-medium">
                          {notebook.title || `Notebook ${notebook.id}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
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
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No saved notebooks yet.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="datasets" className="flex-1 overflow-auto p-4 mt-0">
            <h4 className="text-xs font-medium text-gray-400 mb-3">INDIA POST DATA</h4>
            <div className="space-y-2">
              {datasets && datasets.length > 0 ? (
                datasets.map((dataset: any, index: number) => (
                  <div
                    key={index}
                    className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-[#F5C518]" />
                        <span className="text-sm text-gray-300">
                          {dataset.name ?? `Dataset ${index + 1}`}
                        </span>
                      </div>
                      {dataset.status && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-green-900/30 text-green-400">
                          {dataset.status}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{dataset.type ?? '-'}</span>
                      <span>{dataset.size ?? ''}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No datasets from API yet.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="models" className="flex-1 overflow-auto p-4 mt-0">
            <div className="space-y-2">
              {models && models.length > 0 ? (
                models.map((model: any, index: number) => (
                  <div
                    key={index}
                    className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 hover:border-[#C21807]/30 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-[#F5C518]" />
                        <span className="text-sm text-gray-300">
                          {model.name ?? `Model ${index + 1}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">
                        Accuracy: {model.accuracy ?? '-'}
                      </span>
                      {model.status && (
                        <span
                          className={`px-2 py-0.5 rounded-full ${
                            model.status === 'deployed'
                              ? 'bg-green-900/30 text-green-400'
                              : 'bg-blue-900/30 text-blue-400'
                          }`}
                        >
                          {model.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No models from API yet.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="files" className="flex-1 overflow-auto p-4 mt-0">
            <h4 className="text-xs font-medium text-gray-400 mb-3">UPLOADED FILES</h4>
            <div className="space-y-2">
              {files && files.length > 0 ? (
                files.map((file: any, index: number) => (
                  <div
                    key={index}
                    className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-[#F5C518]" />
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-300">
                          {file.name ||
                            file.filename ||
                            file.originalName ||
                            `File ${index + 1}`}
                        </span>
                        {file.size && (
                          <span className="text-xs text-gray-500">
                            {file.size} bytes
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-gray-500">
                  No files from API yet.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="env" className="flex-1 overflow-auto p-4 mt-0">
            <h4 className="text-xs font-medium text-gray-400 mb-3">ENVIRONMENT</h4>
            <div className="space-y-3">
              <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Python Version</div>
                <div className="text-sm text-gray-300">
                  Not available
                </div>
              </div>
              <div className="bg-[#1a2840]/50 border border-[#2a3441] rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">Runtime</div>
                <div className="text-sm text-gray-300 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${runtime === 'gpu' ? 'bg-green-500' : runtime === 'cpu' ? 'bg-blue-500' : 'bg-yellow-500'}`}></div>
                  {runtime.toUpperCase()} Local
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="h-14 bg-[#0f1f38] border-b border-[#1a2840] flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />
            <FileCode className="w-5 h-5 text-[#F5C518]" />
            <span className="text-gray-300 font-medium">
              {notebooks[0]?.title || 'Notebook'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Select value={runtime} onValueChange={setRuntime}>
              <SelectTrigger className="w-32 h-9 bg-[#1a2840] border-[#2a3441] text-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a2840] border-[#2a3441]">
                <SelectItem value="cpu">CPU</SelectItem>
                <SelectItem value="gpu">GPU</SelectItem>
                <SelectItem value="tpu">TPU</SelectItem>
              </SelectContent>
            </Select>

            <Button
              size="sm"
              variant="outline"
              onClick={handleRunAll}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              <Play className="w-4 h-4 mr-2" />
              {loading ? 'Running...' : 'Run All'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleResetSession}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              Reset Session
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCreateSession}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              Create Session
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleUploadClick}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              Upload File
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSaveNotebook}
              disabled={loading}
              className="h-9 border-[#2a3441] hover:bg-[#1a2840]"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>

        {/* Notebook Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-5xl mx-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl text-white mb-2">
                {notebooks[0]?.title || 'Notebook'}
              </h1>
            </div>

            <div className="space-y-4">
              {cells.map((cell) => (
                <NotebookCell
                  key={cell.id}
                  id={String(cell.id)}
                  type={cell.cell_type}
                  content={cell.source}
                  output={cell.output}
                  onRun={() => handleRunCell(String(cell.id))}
                  isRunning={runningCellId === cell.id}
                  inputValue={cell.inputValue}
                  onInputChange={(value) =>
                    setCells((prev) =>
                      prev.map((c) =>
                        c.id === cell.id ? { ...c, inputValue: value } : c,
                      ),
                    )
                  }
                  onContentChange={(content) =>
                    handleUpdateCellContent(cell.id, content)
                  }
                  onDelete={() => handleDeleteCell(cell.id)}
                />
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <Button
                variant="outline"
                onClick={handleAddCell}
                className="border-[#2a3441] hover:bg-[#1a2840]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Cell
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Notebook Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-md bg-[#1a2840] border-[#2a3441]">
          <DialogHeader>
            <DialogTitle className="text-white">Save Notebook</DialogTitle>
            <DialogDescription className="text-gray-400">
              Enter a name for your notebook
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-gray-300">Notebook Name</Label>
              <Input
                value={notebookName}
                onChange={(e) => setNotebookName(e.target.value)}
                placeholder="e.g., My Notebook"
                className="mt-2 bg-[#0f1f38] border-[#2a3441] text-gray-300"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveNotebookConfirm();
                  }
                }}
                autoFocus
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowSaveDialog(false)} 
              className="flex-1 border-[#2a3441] text-gray-300"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveNotebookConfirm} 
              className="flex-1 bg-[#C21807] hover:bg-[#A11505]"
              disabled={loading}
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
