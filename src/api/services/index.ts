/**
 * Services Index
 * Export all services from a single entry point
 */

// Core services
export { dashboardService } from './core/dashboard.service';

// AI/ML services
export { agentsService } from './ai-ml/agents.service';

// Database services
export { connectionsService } from './database/connections.service';

// Customer & HRMS services
export { complaintsService } from './customer-hrms/complaints.service';

// ML Notebook API
export { mlNotebookApi } from './mlnote/mlnotebookapi';

// Quick Insights API (analytics)
export { quickInsightsApi } from '../analytics/quickInsightsApi';

// Integration API
export { integrationApi } from './credential/integrationapi';

// Add more service exports as you create them...

