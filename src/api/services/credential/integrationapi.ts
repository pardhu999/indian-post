import { getIntegrationsUrl, SERVICE_URLS } from '../../config/serviceUrls';

async function resolveBaseUrl(config?: IntegrationApiConfig): Promise<string> {
  if (config?.baseUrl) return config.baseUrl;
  try {
    // Prefer cached URL when available for performance
    async function getIntegrationsServiceUrl(): Promise<string> {
      if (SERVICE_URLS.INTEGRATIONS) {
        return SERVICE_URLS.INTEGRATIONS;
      }
      return await getIntegrationsUrl();
    }

    const url = await getIntegrationsServiceUrl();
    if (url) return url.replace(/\/$/, '');
  } catch (e) {
    // bubble up error
    throw e;
  }
  throw new Error('Integrations service URL not found. Provide `config.baseUrl` or ensure gateway exposes `integrations`.');
}

/* =========================
   Request / Response Types
   ========================= */

export interface OAuthScope {
  provider_name: string;
  scope: string;
  service?: string;
  display_name?: string;
  description?: string;
  [key: string]: any;
}

export type OAuthScopesResponse = OAuthScope[] | { scopes: OAuthScope[] };

export interface IntegrationApiConfig {
  baseUrl?: string;
}

/* =========================
   Helper
   ========================= */

async function parseJsonSafe<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await response.json()) as T;
  }
  return {} as T;
}

/* =========================
   API Wrapper
   ========================= */

export const integrationApi = {
  /* -------- OAuth Scopes -------- */

  async getOAuthScopes(
    providerName: string,
    config?: IntegrationApiConfig
  ): Promise<OAuthScope[]> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/oauth_scopes?provider_name=${encodeURIComponent(providerName)}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Get OAuth scopes failed (${response.status}): ${await response.text()}`
      );
    }

    const data = await parseJsonSafe<OAuthScopesResponse>(response);

    // Normalize response shape
    if (Array.isArray(data)) {
      return data;
    }

    return (data as { scopes: OAuthScope[] }).scopes || [];
  },

  async getAllOAuthScopes(
    config?: IntegrationApiConfig
  ): Promise<OAuthScope[]> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/oauth_scopes`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Get all OAuth scopes failed (${response.status}): ${await response.text()}`
      );
    }

    const data = await parseJsonSafe<OAuthScopesResponse>(response);

    // Normalize response shape
    if (Array.isArray(data)) {
      return data;
    }

    return (data as { scopes: OAuthScope[] }).scopes || [];
  },
};

export default integrationApi;
