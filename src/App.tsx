import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MainLayout } from './components/layouts/MainLayout';
import { Toaster } from './components/ui/sonner';
import Component1440WDark from "./imports/1440WDark-enhanced";

// Auth Pages
import { Login } from './pages/auth/Login';

// Core Pages
import { Dashboard } from './pages/core/Dashboard';
import { Analytics } from './pages/core/Analytics';
import { Settings } from './pages/core/Settings';
import Integrations from './pages/core/Integrations';

// AI/ML Pages
import { PYXAgentBuilder } from './pages/ai-ml/PYXAgentBuilder';
import { MLNotebookIntegrated } from './pages/ai-ml/MLNotebookIntegrated';
import { RAGConsole } from './pages/ai-ml/RAGConsole';
import { DocumentGenerator } from './pages/ai-ml/DocumentGenerator';
import { FraudDetection } from './pages/ai-ml/FraudDetection';
import { AppBuilder } from './pages/ai-ml/AppBuilder';

//analytics pages


// ai-agent-builder Pages
import { BlueprintPlanningScreen } from './pages/ai-agent-builder/BlueprintPlanningScreen';
import { BuildDeployScreen } from './pages/ai-agent-builder/BuildDeployScreen';
import { CodeGenerationScreen } from './pages/ai-agent-builder/CodeGenerationScreen';
import { DeploymentDetailsScreen } from './pages/ai-agent-builder/DeploymentDetailsScreen';
import { IntentUnderstandingScreen } from './pages/ai-agent-builder/IntentUnderstandingScreen';
import { InteractiveModeDialog } from './pages/ai-agent-builder/InteractiveModeDialog';
import { ObservabilityScreen } from './pages/ai-agent-builder/ObservabilityScreen';
import { PolicyValidationScreen } from './pages/ai-agent-builder/PolicyValidationScreen';
import { SCMScreen } from './pages/ai-agent-builder/SCMScreen';
import { AgentBuilderFlow } from './pages/ai-agent-builder/AgentBuilderFlow';
// Database Pages
import { DatabaseHub } from './pages/database/DatabaseHub';
import { DatabaseHubSplitPane } from './pages/database/DatabaseHubSplitPane';
import DatabaseManagement from './pages/database/DatabaseManagement';
import { TableViewer } from './pages/database/TableViewer';

// Mail & Logistics Pages
import { MailSortingCenter } from './pages/mail-logistics/MailSortingCenter';
import { FleetManagement } from './pages/mail-logistics/FleetManagement';
import { LastMileDelivery } from './pages/mail-logistics/LastMileDelivery';
import { RouteOptimization } from './pages/mail-logistics/RouteOptimization';

// Banking & Finance Pages
import { AccountServices } from './pages/banking-finance/AccountServices';
import { TransactionProcessing } from './pages/banking-finance/TransactionProcessing';
import { LoanDisbursement } from './pages/banking-finance/LoanDisbursement';
import { RevenueCollection } from './pages/banking-finance/RevenueCollection';
import { InsuranceServices } from './pages/banking-finance/InsuranceServices';
import { AuditCompliance } from './pages/banking-finance/AuditCompliance';

// Customer & HRMS Pages
import { ComplaintsDashboard } from './pages/customer-hrms/ComplaintsDashboard';
import { ComplaintManagement } from './pages/customer-hrms/ComplaintManagement';
import { QueryResolution } from './pages/customer-hrms/QueryResolution';
import { CustomerEngagement } from './pages/customer-hrms/CustomerEngagement';
import { EmployeeOnboarding } from './pages/customer-hrms/EmployeeOnboarding';
import { FeedbackCollection } from './pages/customer-hrms/FeedbackCollection';
import { PerformanceReviews } from './pages/customer-hrms/PerformanceReviews';

// Governance Pages
import { Governance } from './pages/governance/Governance';
import { DepartmentDetail } from './pages/governance/DepartmentDetail';
import { PerformanceDetail } from './pages/governance/PerformanceDetail';

// Loading Screens
import { AIAgentLoadingScreen } from './components/loading/AIAgentLoadingScreen';
import { MLNotebookLoadingScreen } from './components/loading/MLNotebookLoadingScreen';
import { DatabaseLoadingScreen } from './components/loading/DatabaseLoadingScreen';

// Helper function to get visited modules from localStorage
const getVisitedModules = (): Set<string> => {
  try {
    const visited = localStorage.getItem('visitedModules');
    return visited ? new Set(JSON.parse(visited)) : new Set();
  } catch {
    return new Set();
  }
};

// Helper function to mark a module as visited
const markModuleAsVisited = (module: string) => {
  try {
    const visited = getVisitedModules();
    visited.add(module);
    localStorage.setItem('visitedModules', JSON.stringify(Array.from(visited)));
  } catch {
    // Ignore localStorage errors
  }
};

// Helper function to check if a module has been visited
const hasModuleBeenVisited = (module: string): boolean => {
  return getVisitedModules().has(module);
};

// Helper function to clear visited modules (called on login/logout)
export const clearVisitedModules = () => {
  try {
    localStorage.removeItem('visitedModules');
  } catch {
    // Ignore localStorage errors
  }
};

// Navigation wrapper component
function NavigationWrapper({ children }: { children: (navigate: (page: string, params?: any) => void) => React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPageId, setLoadingPageId] = useState('');
  const [previousPath, setPreviousPath] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  // Check if current route needs loading screen when route changes (for direct URL navigation)
  useEffect(() => {
    const currentPath = location.pathname;
    
    // Skip if we're already navigating (handled by handleNavigate)
    if (isNavigating) {
      setIsNavigating(false);
      setPreviousPath(currentPath);
      return;
    }
    
    // Only check if path actually changed
    if (previousPath === currentPath) return;
    
    // Skip on initial mount - only show loading when actively navigating
    if (previousPath === null) {
      setPreviousPath(currentPath);
      return;
    }
    
    const path = currentPath.replace('/', '').split('/')[0]; // Get first segment
    const loadingPages = ['mlnotebook', 'agents', 'database'];
    const pageId = loadingPages.find(page => path === page);
    
    // Show loading if navigating TO a loading page that hasn't been visited
    // This handles direct URL navigation and browser back/forward
    if (pageId && !hasModuleBeenVisited(pageId)) {
      setLoadingPageId(pageId);
      setIsLoading(true);
      
      // Simulate loading time (5-10 seconds for AI/ML/Database modules to show background processing)
      const loadingDuration = 5000 + Math.random() * 5000; // 5-10 seconds
      
      setTimeout(() => {
        // Mark module as visited
        markModuleAsVisited(pageId);
        
        // Fade out loading screen
        setTimeout(() => {
          setIsLoading(false);
          setLoadingPageId('');
        }, 300);
      }, loadingDuration);
    }
    
    setPreviousPath(currentPath);
  }, [location.pathname, previousPath, isNavigating]);

  const handleNavigate = (page: string, params?: any) => {
    // Define pages that should show loading screen with their specific loaders
    const loadingPages = ['mlnotebook', 'agents', 'database'];

    // Analytics backend requires session_id in query - use from URL/params or backend response format
    let url = `/${page}`;
    if (page === 'analytics') {
      const fromUrl = new URLSearchParams(location.search).get('session_id');
      const sid = params?.session_id ?? fromUrl ?? 'pg_sess';
      params = { ...params, session_id: sid };
    }
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.set(key, String(value));
      });
      if (searchParams.toString()) {
        url += `?${searchParams.toString()}`;
      }
    }
    
    if (loadingPages.includes(page) && !hasModuleBeenVisited(page)) {
      // First time visiting this module - show loading screen
      setIsNavigating(true);
      setLoadingPageId(page);
      setIsLoading(true);
      
      // Simulate loading time (5-10 seconds for AI/ML/Database modules to show background processing)
      const loadingDuration = 5000 + Math.random() * 5000; // 5-10 seconds
      
      setTimeout(() => {
        // Mark module as visited
        markModuleAsVisited(page);
        
        // Navigate to the page
        navigate(url);
        
        // Fade out loading screen
        setTimeout(() => {
          setIsLoading(false);
          setLoadingPageId('');
        }, 300);
      }, loadingDuration);
    } else {
      // Module already visited or not a loading page - navigate directly
      navigate(url);
    }
  };

  // Render appropriate loading screen based on the page
  const renderLoadingScreen = () => {
    if (loadingPageId === 'agents') {
      return <AIAgentLoadingScreen />;
    } else if (loadingPageId === 'mlnotebook') {
      return <MLNotebookLoadingScreen />;
    } else if (loadingPageId === 'database') {
      return <DatabaseLoadingScreen />;
    }
    return null;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderLoadingScreen()}
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children(handleNavigate)}
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster position="top-right" richColors />
    </>
  );
}

// Landing page component
function LandingPage() {
  const navigate = useNavigate();
  
  const handleNavigate = (page: string, params?: any) => {
    let url = `/${page}`;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value) searchParams.set(key, String(value));
      });
      if (searchParams.toString()) {
        url += `?${searchParams.toString()}`;
      }
    }
    navigate(url);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Component1440WDark onNavigate={handleNavigate} />
    </div>
  );
}

// Page wrapper with navigation
function PageWrapper({ children, onNavigate: _onNavigate }: { children: React.ReactNode; onNavigate?: (page: string, params?: any) => void }) {
  return <>{children}</>;
}

// =====================
// Route helper components
// =====================

function DbManagerRoute() {
  const [searchParams] = useSearchParams();

  return (
    <NavigationWrapper>
      {(navigate) => (
        <MainLayout activePage="dbmanager" onPageChange={(page) => navigate(page)}>
          <PageWrapper onNavigate={navigate}>
            <DatabaseManagement
              onNavigate={navigate}
              connectionId={searchParams.get('connectionId') || undefined}
              connectionName={searchParams.get('connectionName') || undefined}
              dbType={searchParams.get('dbType') || undefined}
              dbTypeId={searchParams.get('dbTypeId') || undefined}
              host={searchParams.get('host') || undefined}
              port={searchParams.get('port') || undefined}
              session_id={searchParams.get('session_id') || undefined}
            />
          </PageWrapper>
        </MainLayout>
      )}
    </NavigationWrapper>
  );
}

function TableViewerRoute() {
  const [searchParams] = useSearchParams();

  return (
    <NavigationWrapper>
      {(navigate) => (
        <MainLayout activePage="table-viewer" onPageChange={(page) => navigate(page)}>
          <PageWrapper onNavigate={navigate}>
            <TableViewer
              onNavigate={navigate}
              connectionId={searchParams.get('connectionId') || undefined}
              connectionName={searchParams.get('connectionName') || undefined}
              dbType={searchParams.get('dbType') || undefined}
              tableName={searchParams.get('tableName') || undefined}
              session_id={searchParams.get('session_id') || undefined}
            />
          </PageWrapper>
        </MainLayout>
      )}
    </NavigationWrapper>
  );
}

function DepartmentDetailRoute() {
  const [searchParams] = useSearchParams();

  return (
    <NavigationWrapper>
      {(navigate) => (
        <MainLayout activePage="department-detail" onPageChange={(page) => navigate(page)}>
          <PageWrapper onNavigate={navigate}>
            <DepartmentDetail
              onNavigate={navigate}
              departmentId={searchParams.get('departmentId') || undefined}
            />
          </PageWrapper>
        </MainLayout>
      )}
    </NavigationWrapper>
  );
}

function PerformanceDetailRoute() {
  const [searchParams] = useSearchParams();

  return (
    <NavigationWrapper>
      {(navigate) => (
        <MainLayout activePage="performance-detail" onPageChange={(page) => navigate(page)}>
          <PageWrapper onNavigate={navigate}>
            <PerformanceDetail
              onNavigate={navigate}
              metricId={searchParams.get('metricId') || undefined}
            />
          </PageWrapper>
        </MainLayout>
      )}
    </NavigationWrapper>
  );
}

export default function App() {
  // Initialize service URLs from gateway on app startup
  useEffect(() => {
    const initializeServices = async () => {
      try {
        const { initializeServiceUrls } = await import('./api/config/serviceUrls');
        await initializeServiceUrls();
      
      } catch (error) {
      
        // App will still work, services will fetch URLs on demand
      }
    };
    
    initializeServices();
  }, []);

  return (
    <Routes>
      {/* Auth Pages */}
      <Route path="/login" element={<Login />} />

      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/landing" element={<LandingPage />} />

      {/* Core Pages */}
      <Route 
        path="/dashboard" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="dashboard" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Dashboard onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/cases" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="cases" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Dashboard onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="analytics" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Analytics />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="settings" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Settings />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/integrations" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="integrations" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Integrations />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* AI/ML Pages */}
      <Route 
        path="/agents" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="agents" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <AgentBuilderFlow />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/pyx-agent-builder" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="pyx-agent-builder" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <PYXAgentBuilder />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/mlnotebook" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="mlnotebook" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <MLNotebookIntegrated />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/rag" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="rag" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <RAGConsole />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/documents" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="documents" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <DocumentGenerator />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/fraud" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="fraud" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <FraudDetection />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/appbuilder" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="appbuilder" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <AppBuilder />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      {/* AI agent builder Pages */}
      <Route 
        path="/blueprint-planning" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="blueprint-planning" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <BlueprintPlanningScreen agentData={{}} onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/build-deploy" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="build-deploy" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <BuildDeployScreen agentData={{}} onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/code-generation" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="code-generation" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <CodeGenerationScreen agentData={{}} onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/deployment-details" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="deployment-details" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <DeploymentDetailsScreen agentData={{}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/intent-understanding" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="intent-understanding" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <IntentUnderstandingScreen onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/interactive-mode" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="interactive-mode" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <InteractiveModeDialog
                    isOpen={true}
                    onClose={() => {}}
                    onComplete={() => {}}
                    initialPrompt=""
                  />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />  
      <Route 
        path="/observability" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="observability" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <ObservabilityScreen agentData={{}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/policy-validation" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="policy-validation" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <PolicyValidationScreen agentData={{}} onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/scm" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="scm" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <SCMScreen agentData={{}} onComplete={() => {}} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      {/* Database Pages */}
      <Route 
        path="/database" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="database" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <DatabaseHub onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/database-old" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="database-old" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <DatabaseHubSplitPane />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route path="/dbmanager" element={<DbManagerRoute />} />
      <Route path="/table-viewer" element={<TableViewerRoute />} />

      {/* Complaints */}
      <Route 
        path="/complaints" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="complaints" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <ComplaintsDashboard />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/complaint-management" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="complaint-management" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <ComplaintManagement onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* Governance */}
      <Route 
        path="/governance" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="governance" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Governance />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route path="/department-detail" element={<DepartmentDetailRoute />} />
      <Route path="/performance-detail" element={<PerformanceDetailRoute />} />

      {/* Mail & Logistics */}
      <Route 
        path="/mail-sorting" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="mail-sorting" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <MailSortingCenter onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/fleet-management" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="fleet-management" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <FleetManagement onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/last-mile-delivery" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="last-mile-delivery" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <LastMileDelivery onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/route-optimization" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="route-optimization" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <RouteOptimization onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* Banking & Finance */}
      <Route 
        path="/account-services" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="account-services" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <AccountServices onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/transaction-processing" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="transaction-processing" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <TransactionProcessing onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/loan-disbursement" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="loan-disbursement" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <LoanDisbursement onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/revenue-collection" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="revenue-collection" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <RevenueCollection onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/insurance-services" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="insurance-services" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <InsuranceServices onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/audit-compliance" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="audit-compliance" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <AuditCompliance onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* Customer & HRMS */}
      <Route 
        path="/query-resolution" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="query-resolution" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <QueryResolution onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/customer-engagement" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="customer-engagement" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <CustomerEngagement onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/employee-onboarding" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="employee-onboarding" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <EmployeeOnboarding onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/feedback-collection" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="feedback-collection" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <FeedbackCollection onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />
      <Route 
        path="/performance-reviews" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="performance-reviews" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <PerformanceReviews onNavigate={navigate} />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* Reports */}
      <Route 
        path="/reports" 
        element={
          <NavigationWrapper>
            {(navigate) => (
              <MainLayout activePage="reports" onPageChange={(page) => navigate(page)}>
                <PageWrapper onNavigate={navigate}>
                  <Analytics />
                </PageWrapper>
              </MainLayout>
            )}
          </NavigationWrapper>
        } 
      />

      {/* Default redirect to landing */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
