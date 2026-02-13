import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ModeSelection } from '../../pages/analytics-studio/ModeSelection';
import { DataSourceManager } from '../../pages/analytics-studio/DataSourceManager';
import { TableSelection, type DatabaseSelectionItem } from '../../pages/analytics-studio/TableSelectionNew';
import { QuickInsightsWorkspace } from '../../pages/analytics-studio/QuickInsightsWorkspace';
import { PinnedDashboard } from '../../pages/analytics-studio/PinnedDashboard';
import { ModelingStudioWorkspace } from '../../pages/analytics-studio/ModelingStudioWorkspace';
import { GlobalHeader } from '../../pages/analytics-studio/GlobalHeader';
import { NavigationRail } from '../../pages/analytics-studio/NavigationRail';
import { ChartLibraryPanel } from '../../pages/analytics-studio/ChartLibraryPanel';
import { DataSourcePanel } from '../../pages/analytics-studio/DataSourcePanel';
import { NLPromptBar } from '../../pages/analytics-studio/NLPromptBar';
import { VisualizationCanvas } from '../../pages/analytics-studio/VisualizationCanvas';

export type StudioView = 'canvas' | 'data' | 'charts' | 'insights' | 'reports';
export type StudioMode = 'quick' | 'modeling' | null;
export type WorkflowStep = 'mode-selection' | 'data-source' | 'table-selection' | 'studio' | 'analytics';

interface AnalyticsStudioProps {
  onNavigate?: (page: string, params?: any) => void;
  initialSessionId?: string | null;
}

export default function AnalyticsStudio({ onNavigate, initialSessionId }: AnalyticsStudioProps = {}) {
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>('mode-selection');
  const [selectedMode, setSelectedMode] = useState<StudioMode>(null);
  const [activeView, setActiveView] = useState<StudioView>('canvas');
  const [leftPanelOpen, setLeftPanelOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [selectedDatabase, setSelectedDatabase] = useState<string>('');
  const [selectedDbId, setSelectedDbId] = useState<string>('');
  const [selectedDbIds, setSelectedDbIds] = useState<string[]>([]);
  const [selectedDbIdToName, setSelectedDbIdToName] = useState<Record<string, string>>({});
  const [selectedDbType, setSelectedDbType] = useState<string | null>(null);
  const [metadataTableName, setMetadataTableName] = useState<string>('');
  const [databaseSelections, setDatabaseSelections] = useState<DatabaseSelectionItem[]>([]);
  const [metadataTableNames, setMetadataTableNames] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [sessionId, setSessionId] = useState<string | null>(() => initialSessionId ?? searchParams.get('session_id') ?? null);
  const [showPinnedDashboard, setShowPinnedDashboard] = useState(() => searchParams.get('view') === 'pinned');
  const [pinnedViewKey, setPinnedViewKey] = useState(0);
  const [urlRestored, setUrlRestored] = useState(false);

  useEffect(() => {
    const fromUrl = initialSessionId ?? searchParams.get('session_id');
    if (fromUrl) setSessionId(fromUrl);
  }, [initialSessionId, searchParams]);

  // Restore View Pinned Dashboard on refresh when URL has view=pinned
  useEffect(() => {
    if (searchParams.get('view') === 'pinned') setShowPinnedDashboard(true);
  }, [searchParams]);

  // Restore mode and step from URL on load so refresh keeps user on same page (no redirect to mode selection)
  useEffect(() => {
    if (urlRestored) return;
    const mode = searchParams.get('mode') as StudioMode | null;
    const step = searchParams.get('step') as WorkflowStep | null;
    const validModes: StudioMode[] = ['quick', 'modeling'];
    const validSteps: WorkflowStep[] = ['data-source', 'table-selection', 'studio', 'analytics'];
    if (mode && validModes.includes(mode)) setSelectedMode(mode);
    if (step && validSteps.includes(step)) setWorkflowStep(step);
    setUrlRestored(true);
  }, [searchParams, urlRestored]);

  // Sync URL when step or mode changes so refresh restores same page
  const syncUrlToStep = (mode: StudioMode | null, step: WorkflowStep) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (step === 'mode-selection') {
        next.delete('mode');
        next.delete('step');
      } else {
        if (mode) next.set('mode', mode);
        next.set('step', step);
      }
      return next;
    });
  };

  // Restore datasource state from sessionStorage when URL has step=table-selection (e.g. after refresh)
  useEffect(() => {
    if (!urlRestored || workflowStep !== 'table-selection') return;
    const sid = sessionId ?? initialSessionId ?? searchParams.get('session_id') ?? '';
    try {
      const raw = sessionStorage.getItem(`analytics_studio_datasource_${sid}`);
      if (!raw) return;
      const data = JSON.parse(raw) as {
        selectedDbId?: string;
        selectedDbIds?: string[];
        selectedDbType?: string | null;
        selectedDbIdToName?: Record<string, string>;
        selectedDatabase?: string;
      };
      if (data.selectedDbId != null) setSelectedDbId(data.selectedDbId);
      if (data.selectedDbIds?.length) setSelectedDbIds(data.selectedDbIds);
      if (data.selectedDbType != null) setSelectedDbType(data.selectedDbType);
      if (data.selectedDbIdToName) setSelectedDbIdToName(data.selectedDbIdToName);
      if (data.selectedDatabase != null) setSelectedDatabase(data.selectedDatabase);
    } catch {
      // ignore
    }
  }, [urlRestored, workflowStep, sessionId, initialSessionId, searchParams]);

  // Restore Quick mode studio state (selectedDbId, metadataTableName) when URL has step=studio & mode=quick
  useEffect(() => {
    if (!urlRestored || selectedMode !== 'quick' || workflowStep !== 'studio') return;
    const sid = sessionId ?? initialSessionId ?? searchParams.get('session_id') ?? '';
    if (metadataTableName) return;
    try {
      const raw = sessionStorage.getItem(`analytics_studio_quick_${sid}`);
      if (!raw) return;
      const data = JSON.parse(raw) as { selectedDbId?: string; metadataTableName?: string };
      if (data.selectedDbId) setSelectedDbId(data.selectedDbId);
      if (data.metadataTableName) setMetadataTableName(data.metadataTableName);
    } catch {
      // ignore
    }
  }, [urlRestored, selectedMode, workflowStep, sessionId, initialSessionId, searchParams, metadataTableName]);

  // Rehydrate modeling Query metadata from sessionStorage (e.g. after refresh)
  useEffect(() => {
    if (selectedMode !== 'modeling' || workflowStep !== 'analytics') return;
    const sid = sessionId ?? initialSessionId ?? searchParams.get('session_id') ?? '';
    if (metadataTableName) return; // already set from Confirm
    try {
      const raw = sessionStorage.getItem(`modeling_query_metadata_${sid}`);
      if (!raw) return;
      const data = JSON.parse(raw) as {
        metadataTableName?: string;
        databaseSelections?: DatabaseSelectionItem[];
        metadataTableNames?: string[];
      };
      if (data.metadataTableName) setMetadataTableName(data.metadataTableName);
      if (data.databaseSelections?.length) setDatabaseSelections(data.databaseSelections);
      if (data.metadataTableNames?.length) setMetadataTableNames(data.metadataTableNames);
    } catch {
      // ignore
    }
  }, [selectedMode, workflowStep, sessionId, initialSessionId, searchParams, metadataTableName]);

  const handleModeSelect = (mode: StudioMode) => {
    setSelectedMode(mode);
    setWorkflowStep('data-source');
    syncUrlToStep(mode, 'data-source');
  };

  const handleDataSourceSelected = (databaseName?: string, dbId?: string, newSessionId?: string | null, dbIds?: string[], dbIdToName?: Record<string, string>, dbType?: string) => {
    if (databaseName) setSelectedDatabase(databaseName);
    if (dbIds && dbIds.length > 0) {
      setSelectedDbIds(dbIds);
      setSelectedDbId('');
      setSelectedDbIdToName(dbIdToName ?? {});
      setSelectedDbType(dbType ?? null);
    } else if (dbId) {
      setSelectedDbId(dbId);
      setSelectedDbIds([]);
      setSelectedDbIdToName({});
      setSelectedDbType(null);
    }
    if (newSessionId != null) setSessionId(newSessionId);
    setWorkflowStep('table-selection');
    const mode = selectedMode ?? 'quick';
    syncUrlToStep(mode, 'table-selection');
    try {
      const sid = newSessionId ?? sessionId ?? searchParams.get('session_id') ?? '';
      sessionStorage.setItem(
        `analytics_studio_datasource_${sid}`,
        JSON.stringify({
          selectedDbId: dbId ?? '',
          selectedDbIds: dbIds ?? [],
          selectedDbType: dbType ?? null,
          selectedDbIdToName: dbIdToName ?? {},
          selectedDatabase: databaseName ?? '',
        })
      );
    } catch {
      // ignore
    }
  };

  const handleTableSelectionComplete = (
    tables?: string[],
    metaTableName?: string,
    dbId?: string,
    dbSelections?: DatabaseSelectionItem[],
    metaTableNames?: string[]
  ) => {
    if (tables) setSelectedTables(tables.filter(t => t !== null) as string[]);
    if (metaTableName != null && metaTableName !== '') setMetadataTableName(metaTableName);
    if (dbId != null && dbId !== '') setSelectedDbId(dbId);
    if (dbSelections && dbSelections.length > 0) setDatabaseSelections(dbSelections);
    else setDatabaseSelections([]);
    if (metaTableNames && metaTableNames.length > 0) setMetadataTableNames(metaTableNames);
    else setMetadataTableNames([]);
    const sid = sessionId ?? initialSessionId ?? searchParams.get('session_id') ?? '';
    if (selectedMode === 'modeling' && metaTableName && dbSelections?.length) {
      try {
        sessionStorage.setItem(
          `modeling_query_metadata_${sid}`,
          JSON.stringify({
            metadataTableName: metaTableName,
            databaseSelections: dbSelections,
            metadataTableNames: metaTableNames ?? [],
          })
        );
      } catch {
        // ignore
      }
    }
    const nextStep = selectedMode === 'modeling' ? 'analytics' : 'studio';
    setWorkflowStep(nextStep);
    syncUrlToStep(selectedMode ?? 'quick', nextStep);
    if (selectedMode === 'quick') {
      try {
        const sid = sessionId ?? initialSessionId ?? searchParams.get('session_id') ?? '';
        sessionStorage.setItem(
          `analytics_studio_quick_${sid}`,
          JSON.stringify({ selectedDbId: selectedDbId || dbId || '', metadataTableName: metaTableName ?? '' })
        );
      } catch {
        // ignore
      }
    }
  };

  // View Pinned Dashboard: show when URL has view=pinned (e.g. after refresh) or when user opened it from Query page
  if (showPinnedDashboard) {
    return (
      <PinnedDashboard
        key={`pinned-${pinnedViewKey}`}
        onNavigate={onNavigate}
        onBack={() => {
          setShowPinnedDashboard(false);
          setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.delete('view');
            return next;
          });
        }}
      />
    );
  }

  // Step 1: Mode Selection
  if (workflowStep === 'mode-selection') {
    return <ModeSelection onSelectMode={handleModeSelect} />;
  }

  // Step 2: Data Source Manager
  if (workflowStep === 'data-source') {
    return (
      <DataSourceManager
        onSourceSelected={handleDataSourceSelected}
        onBack={() => {
          setWorkflowStep('mode-selection');
          setSelectedMode(null);
          syncUrlToStep(null as StudioMode, 'mode-selection');
        }}
        mode={selectedMode === 'quick' ? 'quick' : 'modeling'}
        sessionId={sessionId}
        onSessionIdReceived={setSessionId}
      />
    );
  }

  // Step 3: Table Selection
  if (workflowStep === 'table-selection') {
    return (
      <TableSelection
        onComplete={handleTableSelectionComplete}
        onBack={() => {
          setWorkflowStep('data-source');
          syncUrlToStep(selectedMode ?? 'quick', 'data-source');
        }}
        mode={selectedMode === 'quick' ? 'quick' : 'modeling'}
        selectedDbId={selectedDbId}
        selectedDbIds={selectedDbIds}
        selectedDbIdToName={selectedDbIdToName}
        selectedDbType={selectedDbType}
        selectedDatabase={selectedDatabase}
        sessionId={sessionId}
        initialSelectedTables={selectedTables.length > 0 ? selectedTables : undefined}
        initialDatabaseSelections={databaseSelections.length > 0 ? databaseSelections : undefined}
      />
    );
  }

  // Step 4: Studio Interface – Quick mode: analytics workspace with API context
  if (selectedMode === 'quick' && workflowStep === 'studio') {
    return (
      <QuickInsightsWorkspace
        onNavigate={(page) => {
          if (page === 'pinned-dashboard') {
            setPinnedViewKey((k) => k + 1);
            setShowPinnedDashboard(true);
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.set('view', 'pinned');
              return next;
            });
          } else onNavigate?.(page);
        }}
        onBack={() => {
          setWorkflowStep('table-selection');
          syncUrlToStep('quick', 'table-selection');
        }}
        selectedDbId={selectedDbId}
        metadataTableName={metadataTableName}
        sessionId={sessionId}
      />
    );
  }

  // If Modeling mode - Step 4a: Show transformation workspace
  if (selectedMode === 'modeling' && workflowStep === 'studio') {
    return (
      <ModelingStudioWorkspace 
        selectedTables={selectedTables.length > 0 ? selectedTables : []}
        onBack={() => {
          setWorkflowStep('table-selection');
          syncUrlToStep('modeling', 'table-selection');
        }}
        onProceedToAnalytics={() => {
          setWorkflowStep('analytics');
          syncUrlToStep('modeling', 'analytics');
        }}
      />
    );
  }

  // If Modeling mode - Step 5: Show analytics generation (Ask questions via nlp-query-multi-db). Pin, View Pinned Dashboards, Download same as Quick Insights.
  if (selectedMode === 'modeling' && workflowStep === 'analytics') {
    return (
      <QuickInsightsWorkspace
        onNavigate={(page) => {
          if (page === 'pinned-dashboard') {
            setPinnedViewKey((k) => k + 1);
            setShowPinnedDashboard(true);
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.set('view', 'pinned');
              return next;
            });
          } else onNavigate?.(page);
        }}
        onBack={() => {
          setWorkflowStep('table-selection');
          syncUrlToStep('modeling', 'table-selection');
        }}
        metadataTableName={metadataTableName}
        sessionId={sessionId}
        databaseSelections={databaseSelections.length > 0 ? databaseSelections : undefined}
        metadataTableNames={metadataTableNames.length > 0 ? metadataTableNames : undefined}
      />
    );
  }

  // Fallback (should not reach here)
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="studio"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="h-screen flex flex-col bg-[#FAFBFC]"
      >
        {/* Global Header */}
        <GlobalHeader mode={selectedMode} />

        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Rail */}
          <NavigationRail 
            activeView={activeView} 
            onViewChange={setActiveView}
            onToggleLeftPanel={() => setLeftPanelOpen(!leftPanelOpen)}
          />

          {/* Left Panel (Data Sources / Chart Library) */}
          {leftPanelOpen && (
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-80 bg-white border-r border-[#E5E9F0] overflow-y-auto"
            >
              {activeView === 'data' ? <DataSourcePanel /> : <ChartLibraryPanel />}
            </motion.div>
          )}

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* NLP Prompt Bar - Only show in Quick mode */}
            {selectedMode === 'quick' && <NLPromptBar />}

            {/* Visualization Canvas */}
            <div className="flex-1 overflow-auto">
              <VisualizationCanvas activeView={activeView} />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}