/**
 * API Configuration Constants
 * Centralized configuration for API endpoints and settings
 */

export const API_CONFIG = {
  /**
   * Backend integration has been removed.
   *
   * These values are kept only so that existing imports continue to work
   * and do not break TypeScript. They are not used by the API client
   * to make any real HTTP requests.
   */

  // Base API URL (left empty to avoid accidental calls)
  BASE_URL: '',
  
  // API Version (kept for compatibility only)
  VERSION: 'v1',
  
  // Request timeout in milliseconds (no-op now)
  TIMEOUT: 30000,
  
  // Retry configuration (no-op now)
  RETRY: {
    MAX_RETRIES: 0,
    RETRY_DELAY: 0,
  },
} as const;

/**
 * API Endpoints
 * Organized by domain/feature
 */
export const API_ENDPOINTS = {
  // Core endpoints
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
  },
  
  // Dashboard
  DASHBOARD: {
    OVERVIEW: '/dashboard/overview',
    KPIS: '/dashboard/kpis',
    METRICS: '/dashboard/metrics',
    ACTIVITY: '/dashboard/activity',
  },
  
  // Analytics
  ANALYTICS: {
    QUERY: '/analytics/query',
    INSIGHTS: '/analytics/insights',
    REPORTS: '/analytics/reports',
    EXPORT: '/analytics/export',
  },
  
  // AI/ML endpoints
  AI_AGENTS: {
    LIST: '/ai-agents',
    CREATE: '/ai-agents',
    GET: (id: string) => `/ai-agents/${id}`,
    UPDATE: (id: string) => `/ai-agents/${id}`,
    DELETE: (id: string) => `/ai-agents/${id}`,
    DEPLOY: (id: string) => `/ai-agents/${id}/deploy`,
    TEST: (id: string) => `/ai-agents/${id}/test`,
    METRICS: (id: string) => `/ai-agents/${id}/metrics`,
  },
  
  ML_NOTEBOOK: {
    NOTEBOOKS: '/ml-notebooks',
    CREATE: '/ml-notebooks',
    GET: (id: string) => `/ml-notebooks/${id}`,
    UPDATE: (id: string) => `/ml-notebooks/${id}`,
    DELETE: (id: string) => `/ml-notebooks/${id}`,
    EXECUTE: (id: string) => `/ml-notebooks/${id}/execute`,
    CELLS: (id: string) => `/ml-notebooks/${id}/cells`,
  },
  
  RAG: {
    QUERY: '/api/query',
    SOURCES: '/rag/sources',
    HISTORY: '/rag/history',
  },
  
  DOCUMENTS: {
    GENERATE: '/documents/generate',
    TEMPLATES: '/documents/templates',
    SAVE: '/documents',
    GET: (id: string) => `/documents/${id}`,
  },
  
  FRAUD: {
    DETECT: '/fraud/detect',
    ALERTS: '/fraud/alerts',
    ANALYZE: '/fraud/analyze',
  },
  
  // Database endpoints (FastAPI database service)
  DATABASE: {
    /**
     * NOTE:
     * Backend routes are mounted under `/database`:
     * - POST   /api/v1/database/connect
     * - GET    /api/v1/database/databases
     * - GET    /api/v1/database/databases/{dbId}/hierarchy
     * - GET    /api/v1/database/databases/{dbId}/object-details?table_name=...
     * - DELETE /api/v1/database/databases/{dbId}
     */
    // List all database connections
    CONNECTIONS: '/database/databases',
    // Create/connect a new database
    CONNECT: '/database/connect',
    // Get a single database connection (summary)
    GET_CONNECTION: (id: string) => `/database/databases/${id}`,
    // Delete a database connection
    DELETE_CONNECTION: (id: string) => `/database/databases/${id}`,
    // Get database hierarchy (tables, views, functions, triggers)
    OBJECTS: (id: string) => `/database/databases/${id}/hierarchy`,
    // Get table details (columns, ddl, indexes, constraints) via query param
    TABLE_DETAILS_BASE: (id: string) => `/database/databases/${id}/object-details`,
  },
  
  // Mail & Logistics
  MAIL: {
    SORTING: '/mail/sorting',
    TRACKING: '/mail/tracking',
    ROUTES: '/mail/routes',
  },
  
  FLEET: {
    VEHICLES: '/fleet/vehicles',
    ROUTES: '/fleet/routes',
    TRACKING: '/fleet/tracking',
  },
  
  DELIVERY: {
    LAST_MILE: '/delivery/last-mile',
    OPTIMIZE: '/delivery/optimize',
  },
  
  // Banking & Finance
  ACCOUNTS: {
    LIST: '/accounts',
    GET: (id: string) => `/accounts/${id}`,
    TRANSACTIONS: (id: string) => `/accounts/${id}/transactions`,
  },
  
  TRANSACTIONS: {
    LIST: '/transactions',
    PROCESS: '/transactions/process',
    GET: (id: string) => `/transactions/${id}`,
  },
  
  LOANS: {
    LIST: '/loans',
    DISBURSE: '/loans/disburse',
    GET: (id: string) => `/loans/${id}`,
  },
  
  REVENUE: {
    COLLECT: '/revenue/collect',
    REPORTS: '/revenue/reports',
  },
  
  INSURANCE: {
    POLICIES: '/insurance/policies',
    CLAIMS: '/insurance/claims',
  },
  
  // Customer & HRMS
  COMPLAINTS: {
    LIST: '/complaints',
    CREATE: '/complaints',
    GET: (id: string) => `/complaints/${id}`,
    UPDATE: (id: string) => `/complaints/${id}`,
    RESOLVE: (id: string) => `/complaints/${id}/resolve`,
  },
  
  QUERIES: {
    LIST: '/queries',
    RESOLVE: '/queries/resolve',
  },
  
  CUSTOMERS: {
    ENGAGEMENT: '/customers/engagement',
    FEEDBACK: '/customers/feedback',
  },
  
  EMPLOYEES: {
    ONBOARDING: '/employees/onboarding',
    PERFORMANCE: '/employees/performance',
    REVIEWS: '/employees/reviews',
  },
  
  // Governance
  GOVERNANCE: {
    USERS: '/governance/users',
    ROLES: '/governance/roles',
    PERMISSIONS: '/governance/permissions',
    AUDIT: '/governance/audit',
  },
  
  // Settings
  SETTINGS: {
    PROFILE: '/settings/profile',
    PREFERENCES: '/settings/preferences',
    INTEGRATIONS: '/settings/integrations',
  },
} as const;

