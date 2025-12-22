/**
 * Services Index
 * Export all services from a single entry point
 */

// Core services
export { dashboardService } from './core/dashboard.service';
export { analyticsService } from './core/analytics.service';

// AI/ML services
export { agentsService } from './ai-ml/agents.service';

// Database services
export { connectionsService } from './database/connections.service';

// Customer & HRMS services
export { complaintsService } from './customer-hrms/complaints.service';

// Analytics API
export { analyticsApi } from './analyticsapi';

// ML Notebook API
export { mlNotebookApi } from './mlnotebookapi';

// Add more service exports as you create them...

