import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ModeSelection } from '../../pages/analytics-studio/ModeSelection';
import { DataSourceManager } from '../../pages/analytics-studio/DataSourceManager';
import { TableSelection } from '../../pages/analytics-studio/TableSelectionNew';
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
}

export default function AnalyticsStudio({ onNavigate }: AnalyticsStudioProps = {}) {
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>('mode-selection');
  const [selectedMode, setSelectedMode] = useState<StudioMode>(null);
  const [activeView, setActiveView] = useState<StudioView>('canvas');
  const [leftPanelOpen, setLeftPanelOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [selectedDatabase, setSelectedDatabase] = useState<string>('');
  const [selectedDbId, setSelectedDbId] = useState<string>('');
  const [metadataTableName, setMetadataTableName] = useState<string>('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showPinnedDashboard, setShowPinnedDashboard] = useState(false);

  const handleModeSelect = (mode: StudioMode) => {
    setSelectedMode(mode);
    setWorkflowStep('data-source');
  };

  const handleDataSourceSelected = (databaseName?: string, dbId?: string, newSessionId?: string | null) => {
    if (databaseName) setSelectedDatabase(databaseName);
    if (dbId) setSelectedDbId(dbId);
    if (newSessionId != null) setSessionId(newSessionId);
    setWorkflowStep('table-selection');
  };

  const handleTableSelectionComplete = (tables?: string[], metaTableName?: string, dbId?: string) => {
    if (tables) setSelectedTables(tables.filter(t => t !== null) as string[]);
    if (metaTableName != null && metaTableName !== '') setMetadataTableName(metaTableName);
    if (dbId != null && dbId !== '') setSelectedDbId(dbId);
    setWorkflowStep(selectedMode === 'modeling' ? 'analytics' : 'studio');
  };

  // Step 1: Mode Selection
  if (workflowStep === 'mode-selection') {
    return <ModeSelection onSelectMode={handleModeSelect} />;
  }

  // Step 2: Data Source Manager
  if (workflowStep === 'data-source') {
    return (
      <DataSourceManager
        onSourceSelected={handleDataSourceSelected}
        onBack={() => setWorkflowStep('mode-selection')}
        mode={selectedMode === 'quick' ? 'quick' : 'modeling'}
        sessionId={sessionId}
      />
    );
  }

  // Step 3: Table Selection
  if (workflowStep === 'table-selection') {
    return (
      <TableSelection
        onComplete={handleTableSelectionComplete}
        onBack={() => setWorkflowStep('data-source')}
        mode={selectedMode === 'quick' ? 'quick' : 'modeling'}
        selectedDbId={selectedDbId}
        selectedDatabase={selectedDatabase}
        sessionId={sessionId}
      />
    );
  }

  // Step 4: Studio Interface – Quick mode: analytics workspace with API context
  if (selectedMode === 'quick' && workflowStep === 'studio') {
    if (showPinnedDashboard) {
      return (
        <PinnedDashboard
          onNavigate={onNavigate}
          onBack={() => setShowPinnedDashboard(false)}
        />
      );
    }
    return (
      <QuickInsightsWorkspace
        onNavigate={(page) => {
          if (page === 'pinned-dashboard') setShowPinnedDashboard(true);
          else onNavigate?.(page);
        }}
        onBack={() => setWorkflowStep('table-selection')}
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
        selectedTables={selectedTables.length > 0 ? selectedTables : ['revenue_transactions', 'customer_profiles']}
        onBack={() => setWorkflowStep('table-selection')}
        onProceedToAnalytics={() => {
          // Navigate to analytics generation
          setWorkflowStep('analytics');
        }}
      />
    );
  }

  // If Modeling mode - Step 5: Show analytics generation after transformations (no API context)
  if (selectedMode === 'modeling' && workflowStep === 'analytics') {
    return (
      <QuickInsightsWorkspace
        onNavigate={onNavigate}
        onBack={() => setWorkflowStep('studio')}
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