/**
 * Service URLs Configuration
 * Dynamically loaded service URLs from gateway
 * 
 * These URLs are fetched from the gateway endpoint: /services
 * and cached for performance.
 */

import { getServiceUrl } from '../services/gateway/serviceRegistry';

/**
 * Service URL Getters
 * These functions fetch the service URL from the gateway on demand
 */

/**
 * Get AI Agents service URL
 * Service name: 'ai-agents'
 */
export async function getAIAgentsUrl(): Promise<string> {
  const url = await getServiceUrl('ai-agents');
  if (!url) {
    throw new Error('AI Agents service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get Analytics service URL
 * Service name: 'analytics'
 */
export async function getAnalyticsUrl(): Promise<string> {
  const url = await getServiceUrl('analytics');
  if (!url) {
    throw new Error('Analytics service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get Database service URL
 * Service name: 'database'
 */
export async function getDatabaseUrl(): Promise<string> {
  const url = await getServiceUrl('database');
  if (!url) {
    throw new Error('Database service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get ETL service URL
 * Service name: 'etl'
 */
export async function getETLUrl(): Promise<string> {
  const url = await getServiceUrl('etl');
  if (!url) {
    throw new Error('ETL service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get Integrations service URL
 * Service name: 'integrations'
 */
export async function getIntegrationsUrl(): Promise<string> {
  const url = await getServiceUrl('integrations');
  if (!url) {
    throw new Error('Integrations service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get ML Notebook service URL
 * Service name: 'ml-notebook'
 */
export async function getMLNotebookUrl(): Promise<string> {
  const url = await getServiceUrl('ml-notebook');
  if (!url) {
    throw new Error('ML Notebook service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get RAG Console service URL
 * Service name: 'rag-console'
 */
export async function getRAGConsoleUrl(): Promise<string> {
  const url = await getServiceUrl('rag-console');
  if (!url) {
    throw new Error('RAG Console service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Get ML Notebook service URL
 * Service name: 'ml-notebook'
 */
export async function getMLNotebookUrl(): Promise<string> {
  const url = await getServiceUrl('ml-notebook');
  if (!url) {
    throw new Error('ML Notebook service URL not found. Please ensure the gateway is running.');
  }
  return url;
}

/**
 * Service URL Constants (for synchronous access)
 * These will be populated after first fetch
 * Use the async getters above for guaranteed fresh URLs
 */
export const SERVICE_URLS = {
  AI_AGENTS: null as string | null,
  ANALYTICS: null as string | null,
  DATABASE: null as string | null,
  ETL: null as string | null,
  INTEGRATIONS: null as string | null,
  ML_NOTEBOOK: null as string | null,
  RAG_CONSOLE: null as string | null,
  ML_NOTEBOOK: null as string | null,
};

/**
 * Initialize service URLs (call this on app startup)
 */
export async function initializeServiceUrls(): Promise<void> {
  const { fetchServices } = await import('../services/gateway/serviceRegistry');
  const services = await fetchServices();
  
  services.forEach(service => {
    switch (service.name) {
      case 'ai-agents':
        SERVICE_URLS.AI_AGENTS = service.url;
        break;
      case 'database':
        SERVICE_URLS.DATABASE = service.url;
        break;
      case 'etl':
        SERVICE_URLS.ETL = service.url;
        break;
      case 'integrations':
        SERVICE_URLS.INTEGRATIONS = service.url;
        break;
      case 'ml-notebook':
        SERVICE_URLS.ML_NOTEBOOK = service.url;
        break;
      case 'rag-console':
        SERVICE_URLS.RAG_CONSOLE = service.url;
        break;
    }
  });
}


