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

/* =========================
   Credential Types
   ========================= */

export interface CredentialRequest {
  credential_name: string;
  integration_name: string;
  auth_type: string;
  client_id?: string;
  client_secret?: string;
  redirect_uri?: string;
  authorization_url?: string;
  token_url?: string;
  scopes?: string;
  environment?: string;
  data_center?: string;
  code?: string;
  api_key?: string;
  api_token?: string;
  access_token?: string;
  refresh_token?: string;
  personal_access_token?: string;
  app_token?: string;
  bot_token?: string;
  auth_token?: string;
  bearer_token?: string;
  private_key?: string;
  secret_key?: string;
  jwt_payload?: any;
  jwt_algorithm?: string;
  jwt_expires_in?: number;
  smtp_host?: string;
  smtp_port?: number;
  username?: string;
  encrypted_password?: string;
  account_id?: string;
  account_sid?: string;
  organization_id?: string;
  base_url?: string;
  server_url?: string;
  api_url?: string;
  model_name?: string;
  extra_config?: any;
  is_active?: boolean;
}

export interface CredentialResponse {
  credential_id: string;
  authorization_url?: string;
  message: string;
}

export interface IntegrationRedirect {
  id: string;
  integration_name: string;
  redirect_uri: string;
  created_at: string;
}

export interface Credential {
  id: string;
  credential_name: string;
  integration_name: string;
  auth_type: string;
  is_active: boolean;
  is_valid: boolean;
  created_at: string;
  updated_at: string;
  client_id?: string;
  client_secret?: string;
  scopes?: string;
  redirect_uri?: string;
  access_token?: string;
  refresh_token?: string;
  auth_token?: string;
  api_token?: string;
  [key: string]: any;
}

export interface GetCredentialsResponse {
  credentials: Credential[];
  total_count: number;
}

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

  /* -------- Credentials -------- */

  async getCredentials(
    config?: IntegrationApiConfig
  ): Promise<GetCredentialsResponse> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/credentials`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Get credentials failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<GetCredentialsResponse>(response);
  },

  async createCredential(
    credentialData: CredentialRequest,
    config?: IntegrationApiConfig
  ): Promise<CredentialResponse> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/credentials`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentialData),
    });

    if (!response.ok) {
      throw new Error(
        `Create credential failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<CredentialResponse>(response);
  },

  async updateCredential(
    credentialId: string,
    credentialData: CredentialRequest,
    config?: IntegrationApiConfig
  ): Promise<{ message: string }> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/credentials/${credentialId}`;

    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentialData),
    });

    if (!response.ok) {
      throw new Error(
        `Update credential failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<{ message: string }>(response);
  },

  async deleteCredential(
    credentialId: string,
    config?: IntegrationApiConfig
  ): Promise<{ message: string }> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/credentials/${credentialId}`;

    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Delete credential failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<{ message: string }>(response);
  },

  async testCredential(
    credentialId: string,
    config?: IntegrationApiConfig
  ): Promise<{ message: string; success?: boolean }> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/test`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ credential_id: credentialId }),
    });

    if (!response.ok) {
      throw new Error(
        `Test credential failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<{ message: string; success?: boolean }>(response);
  },

  /* -------- Integration Redirects -------- */

  async getIntegrationRedirects(
    config?: IntegrationApiConfig
  ): Promise<IntegrationRedirect[]> {
    const base = await resolveBaseUrl(config);
    const url = `${base}/api/integrations/integrations_redirects`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Get integration redirects failed (${response.status}): ${await response.text()}`
      );
    }

    return await parseJsonSafe<IntegrationRedirect[]>(response);
  },
};

export default integrationApi;
