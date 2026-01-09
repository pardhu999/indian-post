/**
 * Service Registry API
 * Fetches service URLs from the gateway
 */

import { BASE_API_URL } from '../../config/constants';

export interface ServiceInfo {
  name: string;
  url: string;
  docs: string;
}

export interface ServicesResponse {
  services: ServiceInfo[];
}

/**
 * Service Registry Cache
 * Stores fetched services to avoid repeated API calls
 */
let servicesCache: ServiceInfo[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Fetch services from gateway
 * GET http://192.168.100.202:8000/services
 */
export async function fetchServices(forceRefresh: boolean = false): Promise<ServiceInfo[]> {
  // Return cached services if available and not expired
  if (!forceRefresh && servicesCache && Date.now() - cacheTimestamp < CACHE_DURATION) {
    return servicesCache;
  }

  const gatewayUrl = BASE_API_URL.replace(/\/$/, '');
  const url = `${gatewayUrl}/services`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch services: ${response.status} ${response.statusText}`);
    }

    const data: ServicesResponse = await response.json();
    
    // Extract host from BASE_API_URL to replace localhost in service URLs
    const gatewayHost = new URL(BASE_API_URL).hostname;
    
    // Replace localhost with gateway host in service URLs
    const processedServices = (data.services || []).map(service => ({
      ...service,
      url: service.url.replace(/localhost/g, gatewayHost),
    }));

    // Update cache
    servicesCache = processedServices;
    cacheTimestamp = Date.now();
    
    return servicesCache;
  } catch (error) {
    console.warn('Failed to fetch services from gateway:', error);
    
    // If cache exists, return it even if expired
    if (servicesCache) {
      console.warn('Using cached services due to gateway error');
      return servicesCache;
    }
    
    // Return empty array if no cache available
    return [];
  }
}

/**
 * Get service URL by name
 * @param serviceName - Name of the service (e.g., 'ai-agents', 'database', 'rag-console')
 * @param forceRefresh - Force refresh from gateway
 */
export async function getServiceUrl(
  serviceName: string,
  forceRefresh: boolean = false
): Promise<string | null> {
  const services = await fetchServices(forceRefresh);
  const service = services.find(s => s.name === serviceName);
  return service?.url || null;
}

/**
 * Clear service cache
 */
export function clearServiceCache(): void {
  servicesCache = null;
  cacheTimestamp = 0;
}

export default {
  fetchServices,
  getServiceUrl,
  clearServiceCache,
};