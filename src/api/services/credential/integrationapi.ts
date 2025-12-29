/**
 * SMTP Integration Credentials Service
 *
 * Integrates with the backend SMTP credentials API:
 *
 * POST http://192.168.100.116:8000/integrations/smtp/config
 */

import { ApiError } from '../../errors/handler';

import { getIntegrationsUrl, SERVICE_URLS } from '../../config/serviceUrls';

/**
 * Get Integrations service base URL
 * Uses cached URL if available, otherwise fetches from gateway
 */
async function getIntegrationsServiceUrl(): Promise<string> {
  // Try cached URL first for performance
  if (SERVICE_URLS.INTEGRATIONS) {
    return SERVICE_URLS.INTEGRATIONS;
  }
  // Fallback to fetching from gateway
  return await getIntegrationsUrl();
}

export interface SMTPCredentialRequest {
  credential_name: string;
  host: string;
  port: number;
  username: string;
  password: string;
}

export interface SMTPCredentialResponse {
  id?: string;
  credential_name: string;
  host?: string;
  port?: number;
  username?: string;
  created_at?: string;
  // Include the raw backend payload so callers can inspect additional fields if needed
  [key: string]: any;
}

export interface SMTPTestCredentialRequest {
  credential_name: string;
  host: string;
  port: number;
  username: string;
  password: string;
}

export interface SMTPTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface TelegramCredentialRequest {
  credential_name: string;
  bot_token: string;
}

export interface TelegramCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface TelegramTestCredentialRequest {
  bot_token: string;
}

export interface TelegramTestCredentialResponse {
  success?: boolean;
  message?: string;
  details?: {
    bot_id?: number;
    bot_username?: string;
    bot_first_name?: string;
    bot_is_bot?: boolean;
    can_join_groups?: boolean;
    can_read_all_group_messages?: boolean;
  };
  [key: string]: any;
}

export interface AirtableCredentialRequest {
  credential_name: string;
  api_key: string;
}

export interface AirtableCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface JWTCredentialRequest {
  credential_name: string;
  secret_key: string;
  payload: Record<string, any>;
}

export interface JWTCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface JWTTestCredentialRequest {
  secret_key: string;
  algorithm: string;
}

export interface JWTTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface OAuthCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  oauth_scopes: string;
}

export interface OAuthCredentialResponse {
  id?: string;
  credential_name: string;
  provider?: string;
  created_at?: string;
  [key: string]: any;
}

// OAuth test request/response for shared Airtable OAuth test endpoint

export interface ApiTokenCredentialRequest {
  credential_name: string;
  access_token: string;
}

export interface ApiTokenCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface IntegrationUrl {
  id: number;
  name: string;
  url: string;
  is_active: boolean;
  created_at: string;
}

export interface IntegrationUrlsResponse {
  urls: IntegrationUrl[];
}

export interface IntegrationRedirect {
  id: number;
  integration_name: string;
  redirect_uri: string;
  created_at: string;
}

export interface BackendCredential {
  id: string | number;
  credential_name: string;
  provider?: string;
  created_at?: string;
  status?: 'active' | 'expired' | 'error';
  last_used?: string;
  [key: string]: any;
}

export interface AllCredentialsResponse {
  credentials_by_table?: {
    [tableName: string]: BackendCredential[];
  };
  [key: string]: any;
}

export interface TwilioCredentialRequest {
  credential_name: string;
  account_sid: string;
  auth_token: string;
}

export interface TwilioCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface TwilioTestCredentialRequest {
  account_sid: string;
  auth_token: string;
}

export interface TwilioTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface HuggingFaceCredentialRequest {
  credential_name: string;
  api_token: string;
}

export interface HuggingFaceCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface HuggingFaceTestCredentialRequest {
  credential_name: string;
  api_token: string;
}

export interface HuggingFaceTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface GroqCredentialRequest {
  credential_name: string;
  api_key: string;
}

export interface GroqCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface DeepSeekCredentialRequest {
  credential_name: string;
  api_key: string;
}

export interface DeepSeekCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface DeepSeekTestCredentialRequest {
  credential_name: string;
  api_key: string;
}

export interface DeepSeekTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface AnthropicCredentialRequest {
  tenant_id: number;
  credential_name: string;
  api_key: string;
}

export interface AnthropicCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface AnthropicTestCredentialRequest {
  api_key: string;
}

export interface AnthropicTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface OpenAICredentialRequest {
  credentialName: string;
  apiKey: string;
  organizationId?: string;
}

export interface OpenAICredentialResponse {
  id?: string;
  credentialName?: string;
  created_at?: string;
  [key: string]: any;
}

export interface OpenAITestCredentialRequest {
  apiKey: string;
  organizationId?: string;
}

export interface OpenAITestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface TrelloCredentialRequest {
  credentialName: string;
  apiKey: string;
  apiToken: string;
}

export interface TrelloCredentialResponse {
  id?: string;
  credentialName?: string;
  created_at?: string;
  [key: string]: any;
}

export interface TrelloTestCredentialRequest {
  apiKey: string;
  apiToken: string;
}

export interface TrelloTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface AsanaCredentialRequest {
  credential_name: string;
  access_token: string;
  environment: 'production' | 'sandbox';
}

export interface AsanaCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface AsanaTestCredentialRequest {
  access_token: string;
}

export interface AsanaTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface GitHubCredentialRequest {
  credentialName: string;
  personalAccessToken: string;
}

export interface GitHubCredentialResponse {
  id?: string;
  credentialName?: string;
  created_at?: string;
  [key: string]: any;
}

export interface GitHubTestCredentialRequest {
  personalAccessToken: string;
}

export interface GitHubTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface GitLabCredentialRequest {
  credentialName: string;
  personalAccessToken: string;
  serverUrl: string;
}

export interface GitLabCredentialResponse {
  id?: string;
  credentialName?: string;
  created_at?: string;
  [key: string]: any;
}

export interface GitLabTestCredentialRequest {
  personalAccessToken: string;
  serverUrl: string;
}

export interface GitLabTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface PayPalCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  environment: string;
}

export interface PayPalCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface PayPalTestCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  environment: string;
}

export interface PayPalTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface FacebookCredentialRequest {
  credential_name: string;
  access_token: string;
}

export interface FacebookCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface FacebookTestCredentialRequest {
  credential_name: string;
  access_token: string;
}

export interface FacebookTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface ActiveCampaignCredentialRequest {
  credential_name: string;
  api_url: string;
  api_key: string;
}

export interface ActiveCampaignCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface ActiveCampaignTestCredentialRequest {
  credential_name: string;
  api_url: string;
  api_key: string;
}

export interface ActiveCampaignTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface OllamaCredentialRequest {
  credential_name: string;
  base_url: string;
  model_name: string;
}

export interface OllamaCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface OllamaTestCredentialRequest {
  base_url: string;
  model_name: string;
}

export interface OllamaTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface FigmaCredentialRequest {
  credential_name: string;
  personal_access_token: string;
}

export interface FigmaCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

export interface FigmaTestCredentialRequest {
  credential_name: string;
  personal_access_token: string;
}

export interface FigmaTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface GoogleServiceOAuthCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  oauth_scopes: string;
}

export interface GoogleServiceOAuthCredentialResponse {
  id?: string;
  credential_name: string;
  created_at?: string;
  [key: string]: any;
}

// Google service OAuth test request/response
export interface GoogleOAuthTestCredentialRequest {
  client_id: string;
  client_secret: string;
}

export interface GoogleOAuthTestCredentialResponse {
  success?: boolean;
  message?: string;
  [key: string]: any;
}

export interface GoogleOAuthLoginRequest {
  service_key: string;
  client_id: string;
  client_secret: string;
  scopes: string;
}

export interface GoogleOAuthLoginResponse {
  auth_url: string;
}

/**
 * Create SMTP credential in backend
 */
export async function createSMTPCredential(
  payload: SMTPCredentialRequest
): Promise<SMTPCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/smtp/config`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach SMTP credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `SMTP credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'SMTP_ERROR', data?.errors);
  }

  return data as SMTPCredentialResponse;
}

/**
 * Create Telegram credential in backend
 */
export async function createTelegramCredential(
  payload: TelegramCredentialRequest
): Promise<TelegramCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/telegram/config`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Telegram credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Telegram credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TELEGRAM_ERROR', data?.errors);
  }

  return data as TelegramCredentialResponse;
}

/**
 * Create Airtable credential in backend
 */
export async function createAirtableCredential(
  payload: AirtableCredentialRequest
): Promise<AirtableCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/config`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Airtable credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Airtable credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'AIRTABLE_ERROR', data?.errors);
  }

  return data as AirtableCredentialResponse;
}

/**
 * Create JWT Auth credential in backend
 */
export async function createJWTCredential(
  payload: JWTCredentialRequest
): Promise<JWTCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/jwt/configure`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach JWT Auth credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `JWT Auth credential creation failed with status ${response.status}`;
 
    throw new ApiError(message, response.status, 'JWT_ERROR', data?.errors);
  }

  return data as JWTCredentialResponse;
}

/**
 * Test JWT credential in backend
 * POST /integrations/jwt/credentials/test
 */
export async function testJWTCredential(
  payload: JWTTestCredentialRequest
): Promise<JWTTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/jwt/credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach JWT test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `JWT credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'JWT_TEST_ERROR', data?.errors);
  }

  return data as JWTTestCredentialResponse;
}

/**
 * Test SMTP credential in backend
 * POST /integrations/smtp/credentials/test
 */
export async function testSMTPCredential(
  payload: SMTPTestCredentialRequest
): Promise<SMTPTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/smtp/credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach SMTP test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `SMTP credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'SMTP_TEST_ERROR', data?.errors);
  }

  return data as SMTPTestCredentialResponse;
}

/**
 * Test Telegram credential in backend
 * POST /integrations/telegram/credentials/test
 */
export async function testTelegramCredential(
  payload: TelegramTestCredentialRequest
): Promise<TelegramTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/telegram/credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Telegram test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Telegram credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TELEGRAM_TEST_ERROR', data?.errors);
  }

  return data as TelegramTestCredentialResponse;
}


/**
 * Test PayPal credential in backend
 * POST /integrations/paypal/credentials/test
 */
export async function testPayPalCredential(
  payload: PayPalTestCredentialRequest
): Promise<PayPalTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/paypal/credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach PayPal test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `PayPal credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'PAYPAL_TEST_ERROR', data?.errors);
  }

  return data as PayPalTestCredentialResponse;
}

/**
 * Create generic OAuth2 credential in backend
 * Used by multiple OAuth integrations (Gmail, Slack, Discord, etc.)
 */
export async function createOAuthCredential(
  payload: OAuthCredentialRequest
): Promise<OAuthCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/oauth-credentials/`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach OAuth credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `OAuth credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'OAUTH_ERROR', data?.errors);
  }

  return data as OAuthCredentialResponse;
}

/**
 * Create generic API token credential in backend
 * Used by token-based APIs like Slack API, Facebook Graph API, Intercom API
 */
export async function createApiTokenCredential(
  payload: ApiTokenCredentialRequest
): Promise<ApiTokenCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/api-credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach API token credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `API token credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'API_TOKEN_ERROR', data?.errors);
  }

  return data as ApiTokenCredentialResponse;
}

/**
 * Fetch integration URLs from backend
 * GET /integrations/urls/
 */
export async function getIntegrationUrls(
  skip: number = 0,
  limit: number = 100
): Promise<IntegrationUrl[]> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/developers-urls?skip=${skip}&limit=${limit}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach integration URLs service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Failed to fetch integration URLs with status ${response.status}`;

    throw new ApiError(message, response.status, 'INTEGRATION_URLS_ERROR', data?.errors);
  }

  // Backend returns array directly
  return Array.isArray(data) ? data as IntegrationUrl[] : [];
}

/**
 * Fetch integration redirect URIs from backend
 * GET /integrations/integration-redirects/
 */
export async function getIntegrationRedirects(
  _skip: number = 0,
  _limit: number = 100
): Promise<IntegrationRedirect[]> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/integration-redirects`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach integration redirects service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Failed to fetch integration redirects with status ${response.status}`;

    throw new ApiError(message, response.status, 'INTEGRATION_REDIRECTS_ERROR', data?.errors);
  }

  // Backend returns array directly
  return Array.isArray(data) ? data as IntegrationRedirect[] : [];
}

/**
 * Fetch all credentials from backend
 * GET /integrations/airtable/all-credentials
 */
export async function getAllCredentials(): Promise<BackendCredential[]> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/airtable/all-credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Failed to fetch credentials with status ${response.status}`;

    throw new ApiError(message, response.status, 'CREDENTIALS_ERROR', data?.errors);
  }

  // Handle nested structure: credentials_by_table
  if (data && typeof data === 'object' && 'credentials_by_table' in data) {
    const responseData = data as AllCredentialsResponse;
    const allCredentials: BackendCredential[] = [];
    
    // Flatten credentials from all tables
    if (responseData.credentials_by_table) {
      Object.entries(responseData.credentials_by_table).forEach(([tableName, credentials]) => {
        if (Array.isArray(credentials)) {
          credentials.forEach(cred => {
            // Add provider info based on table name
            const credentialWithProvider: BackendCredential = {
              ...cred,
              provider: cred.provider || tableName.replace('_credentials', '').replace('_', '-'),
              id: cred.id?.toString() || String(Date.now() + Math.random())
            };
            allCredentials.push(credentialWithProvider);
          });
        }
      });
    }
    
    return allCredentials;
  }

  // Fallback: if backend returns array directly
  return Array.isArray(data) ? data as BackendCredential[] : [];
}

/**
 * Fetch all Google credentials from backend
 * GET /google/all-credentials
 */
export async function getAllGoogleCredentials(): Promise<BackendCredential[]> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/google/all-credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Google credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Failed to fetch Google credentials with status ${response.status}`;

    throw new ApiError(message, response.status, 'GOOGLE_CREDENTIALS_ERROR', data?.errors);
  }

  // Handle Google API response structure: { all_credentials: { oauth_credentials: [...] } }
  if (data && typeof data === 'object' && 'all_credentials' in data) {
    const allCredentials: BackendCredential[] = [];
    const allCreds = (data as any).all_credentials;
    
    // Handle oauth_credentials array
    if (allCreds && typeof allCreds === 'object' && 'oauth_credentials' in allCreds) {
      const oauthCreds = allCreds.oauth_credentials;
      if (Array.isArray(oauthCreds)) {
        oauthCreds.forEach((cred: any) => {
          // Extract service_key from credential_name or use a default
          const credName = cred.credential_name || '';
          const credNameLower = credName.toLowerCase();
          
          // Try to extract service type from credential name
          let serviceKey = '';
          if (credNameLower.includes('gmail')) serviceKey = 'gmail';
          else if (credNameLower.includes('bigquery') || credNameLower.includes('bigque')) serviceKey = 'bigquery';
          else if (credNameLower.includes('drive')) serviceKey = 'drive';
          else if (credNameLower.includes('sheets')) serviceKey = 'sheets';
          else if (credNameLower.includes('calendar')) serviceKey = 'calendar';
          else if (credNameLower.includes('docs')) serviceKey = 'docs';
          else if (credNameLower.includes('slides')) serviceKey = 'slides';
          else if (credNameLower.includes('analytics')) serviceKey = 'analytics';
          else if (credNameLower.includes('contacts')) serviceKey = 'contacts';
          else if (credNameLower.includes('tasks')) serviceKey = 'tasks';
          else serviceKey = 'oauth2'; // Default to generic oauth2
          
          // Map scopes to oauth_scopes for consistency
          const mappedCred: BackendCredential = {
            ...cred,
            provider: serviceKey,
            service_key: serviceKey,
            oauth_scopes: cred.scopes || cred.oauth_scopes || '',
            id: cred.id?.toString() || String(Date.now() + Math.random())
          };
          allCredentials.push(mappedCred);
        });
      }
    }
    
    return allCredentials;
  }

  // Handle nested structure: credentials_by_table (fallback)
  if (data && typeof data === 'object' && 'credentials_by_table' in data) {
    const responseData = data as AllCredentialsResponse;
    const allCredentials: BackendCredential[] = [];
    
    // Flatten credentials from all tables
    if (responseData.credentials_by_table) {
      Object.entries(responseData.credentials_by_table).forEach(([tableName, credentials]) => {
        if (Array.isArray(credentials)) {
          credentials.forEach(cred => {
            // Add provider info based on table name or service_key
            const credentialWithProvider: BackendCredential = {
              ...cred,
              provider: cred.provider || cred.service_key || tableName.replace('_credentials', '').replace('_', '-'),
              id: cred.id?.toString() || String(Date.now() + Math.random())
            };
            allCredentials.push(credentialWithProvider);
          });
        }
      });
    }
    
    return allCredentials;
  }

  // Fallback: if backend returns array directly
  return Array.isArray(data) ? data as BackendCredential[] : [];
}

/**
 * Create Twilio credential in backend
 * POST /api/twilio/credentials
 */
export async function createTwilioCredential(
  payload: TwilioCredentialRequest
): Promise<TwilioCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/twilio/credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Twilio credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Twilio credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TWILIO_ERROR', data?.errors);
  }

  return data as TwilioCredentialResponse;
}

/**
 * Test Twilio credential in backend
 * POST /api/twilio/test
 */
export async function testTwilioCredential(
  payload: TwilioTestCredentialRequest
): Promise<TwilioTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/twilio/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Twilio test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Twilio credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TWILIO_TEST_ERROR', data?.errors);
  }

  return data as TwilioTestCredentialResponse;
}

/**
 * Create HuggingFace credential in backend
 * POST /api/huggingface/credentials
 */
export async function createHuggingFaceCredential(
  payload: HuggingFaceCredentialRequest
): Promise<HuggingFaceCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/huggingface/credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach HuggingFace credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `HuggingFace credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'HUGGINGFACE_ERROR', data?.errors);
  }

  return data as HuggingFaceCredentialResponse;
}

/**
 * Test HuggingFace credential in backend
 * POST /api/huggingface/test
 */
export async function testHuggingFaceCredential(
  payload: HuggingFaceTestCredentialRequest
): Promise<HuggingFaceTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/huggingface/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach HuggingFace test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `HuggingFace credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'HUGGINGFACE_TEST_ERROR', data?.errors);
  }

  return data as HuggingFaceTestCredentialResponse;
}

/**
 * Create Groq credential in backend
 * POST /groq/credentials/save
 */
export async function createGroqCredential(
  payload: GroqCredentialRequest
): Promise<GroqCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/groq/credentials/save`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Groq credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Groq credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GROQ_ERROR', data?.errors);
  }

  return data as GroqCredentialResponse;
}

/**
 * Create Anthropic credential in backend
 * POST /api/anthropic/credentials
 */
export async function createAnthropicCredential(
  payload: AnthropicCredentialRequest
): Promise<AnthropicCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/anthropic/credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Anthropic credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Anthropic credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ANTHROPIC_ERROR', data?.errors);
  }

  return data as AnthropicCredentialResponse;
}

/**
 * Test Anthropic credential in backend
 * POST /api/anthropic/test
 */
export async function testAnthropicCredential(
  payload: AnthropicTestCredentialRequest
): Promise<AnthropicTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/anthropic/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Anthropic test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Anthropic credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ANTHROPIC_TEST_ERROR', data?.errors);
  }

  return data as AnthropicTestCredentialResponse;
}

/**
 * Create DeepSeek credential in backend
 * POST /api/deepseek/create
 */
export async function createDeepSeekCredential(
  payload: DeepSeekCredentialRequest
): Promise<DeepSeekCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/deepseek/create`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach DeepSeek credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `DeepSeek credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'DEEPSEEK_ERROR', data?.errors);
  }

  return data as DeepSeekCredentialResponse;
}

/**
 * Test DeepSeek credential in backend
 * POST /api/deepseek/test
 */
export async function testDeepSeekCredential(
  payload: DeepSeekTestCredentialRequest
): Promise<DeepSeekTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/deepseek/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach DeepSeek test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `DeepSeek credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'DEEPSEEK_TEST_ERROR', data?.errors);
  }

  return data as DeepSeekTestCredentialResponse;
}

/**
 * Create OpenAI credential in backend
 * POST /api/credentials/openai/save
 */
export async function createOpenAICredential(
  payload: OpenAICredentialRequest
): Promise<OpenAICredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/credentials/openai/save`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach OpenAI credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `OpenAI credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'OPENAI_ERROR', data?.errors);
  }

  return data as OpenAICredentialResponse;
}

/**
 * Test OpenAI credential in backend
 * POST /api/credentials/openai/test
 */
export async function testOpenAICredential(
  payload: OpenAITestCredentialRequest
): Promise<OpenAITestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/credentials/openai/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach OpenAI test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `OpenAI credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'OPENAI_TEST_ERROR', data?.errors);
  }

  return data as OpenAITestCredentialResponse;
}

/**
 * Create Trello credential in backend
 * POST /api/trello/save-credential
 */
export async function createTrelloCredential(
  payload: TrelloCredentialRequest
): Promise<TrelloCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/trello/save-credential`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Trello credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Trello credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TRELLO_ERROR', data?.errors);
  }

  return data as TrelloCredentialResponse;
}

/**
 * Test Trello credential in backend
 * POST /api/trello/test-connection
 */
export async function testTrelloCredential(
  payload: TrelloTestCredentialRequest
): Promise<TrelloTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/trello/test-connection`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Trello test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Trello credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'TRELLO_TEST_ERROR', data?.errors);
  }

  return data as TrelloTestCredentialResponse;
}

/**
 * Create GitHub credential in backend
 * POST /api/github/save-credential
 */
export async function createGitHubCredential(
  payload: GitHubCredentialRequest
): Promise<GitHubCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/github/save-credential`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach GitHub credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `GitHub credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GITHUB_ERROR', data?.errors);
  }

  return data as GitHubCredentialResponse;
}

/**
 * Test GitHub credential in backend
 * POST /api/github/test-connection
 */
export async function testGitHubCredential(
  payload: GitHubTestCredentialRequest
): Promise<GitHubTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/github/test-connection`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach GitHub test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `GitHub credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GITHUB_TEST_ERROR', data?.errors);
  }

  return data as GitHubTestCredentialResponse;
}

/**
 * Create GitLab credential in backend
 * POST /api/gitlab/save-credential
 */
export async function createGitLabCredential(
  payload: GitLabCredentialRequest
): Promise<GitLabCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/gitlab/save-credential`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach GitLab credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `GitLab credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GITLAB_ERROR', data?.errors);
  }

  return data as GitLabCredentialResponse;
}

/**
 * Test GitLab credential in backend
 * POST /api/gitlab/test-connection
 */
export async function testGitLabCredential(
  payload: GitLabTestCredentialRequest
): Promise<GitLabTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/gitlab/test-connection`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach GitLab test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `GitLab credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GITLAB_TEST_ERROR', data?.errors);
  }

  return data as GitLabTestCredentialResponse;
}

/**
 * Create Asana credential in backend
 * POST /api/asana/save-credential
 */
export async function createAsanaCredential(
  payload: AsanaCredentialRequest
): Promise<AsanaCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/asana/save-credential`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Asana credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Asana credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ASANA_ERROR', data?.errors);
  }

  return data as AsanaCredentialResponse;
}

/**
 * Test Asana credential in backend
 * POST /api/asana/test-connection
 */
export async function testAsanaCredential(
  payload: AsanaTestCredentialRequest
): Promise<AsanaTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/asana/test-connection`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Asana test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Asana credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ASANA_TEST_ERROR', data?.errors);
  }

  return data as AsanaTestCredentialResponse;
}

/**
 * Create ActiveCampaign credential in backend
 * POST /api/activecampaign/create
 */
export async function createActiveCampaignCredential(
  payload: ActiveCampaignCredentialRequest
): Promise<ActiveCampaignCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/activecampaign/create`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach ActiveCampaign credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `ActiveCampaign credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ACTIVECAMPAIGN_ERROR', data?.errors);
  }

  return data as ActiveCampaignCredentialResponse;
}

/**
 * Test ActiveCampaign credential in backend
 * POST /api/activecampaign/test
 */
export async function testActiveCampaignCredential(
  payload: ActiveCampaignTestCredentialRequest
): Promise<ActiveCampaignTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/activecampaign/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach ActiveCampaign test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `ActiveCampaign credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'ACTIVECAMPAIGN_TEST_ERROR', data?.errors);
  }

  return data as ActiveCampaignTestCredentialResponse;
}

/**
 * Create Ollama credential in backend
 * POST /api/ollama/save-credential
 */
export async function createOllamaCredential(
  payload: OllamaCredentialRequest
): Promise<OllamaCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/ollama/save-credential`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Ollama credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Ollama credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'OLLAMA_ERROR', data?.errors);
  }

  return data as OllamaCredentialResponse;
}

/**
 * Test Ollama credential in backend
 * POST /api/ollama/test-connection
 */
export async function testOllamaCredential(
  payload: OllamaTestCredentialRequest
): Promise<OllamaTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/ollama/test-connection`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Ollama test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Ollama credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'OLLAMA_TEST_ERROR', data?.errors);
  }

  return data as OllamaTestCredentialResponse;
}

/**
 * Create Figma credential in backend
 * POST /api/figma-credentials/create
 */
export async function createFigmaCredential(
  payload: FigmaCredentialRequest
): Promise<FigmaCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/figma-credentials/create`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Figma credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Figma credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'FIGMA_ERROR', data?.errors);
  }

  return data as FigmaCredentialResponse;
}

/**
 * Test Figma credential in backend
 * POST /api/figma-credentials/test
 */
export async function testFigmaCredential(
  payload: FigmaTestCredentialRequest
): Promise<FigmaTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/figma-credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Figma test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Figma credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'FIGMA_TEST_ERROR', data?.errors);
  }

  return data as FigmaTestCredentialResponse;
}

/**
 * Create Google service-specific OAuth credential in backend
 * POST /google/oauth-credentials?service_key=...
 */
export async function createGoogleServiceOAuthCredential(
  serviceKey: string,
  payload: GoogleServiceOAuthCredentialRequest
): Promise<GoogleServiceOAuthCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/google/oauth-credentials?service_key=${encodeURIComponent(serviceKey)}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Google OAuth credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Google OAuth credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GOOGLE_OAUTH_ERROR', data?.errors);
  }

  return data as GoogleServiceOAuthCredentialResponse;
}

/**
 * Test Google service OAuth credentials in backend
 * POST /google/oauth-credentials/test
 */
export async function testGoogleServiceOAuthCredential(
  payload: GoogleOAuthTestCredentialRequest
): Promise<GoogleOAuthTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/google/oauth-credentials/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Google OAuth test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Google OAuth credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GOOGLE_OAUTH_TEST_ERROR', data?.errors);
  }

  return data as GoogleOAuthTestCredentialResponse;
}

/**
 * Initiate Google OAuth login flow
 * POST /auth/google/login?service_key=...&client_id=...&client_secret=...&scopes=...
 */
export async function initiateGoogleOAuthLogin(
  payload: GoogleOAuthLoginRequest
): Promise<GoogleOAuthLoginResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const params = new URLSearchParams({
    service_key: payload.service_key,
    client_id: payload.client_id,
    client_secret: payload.client_secret,
    scopes: payload.scopes,
  });
  const url = `${baseUrl}/auth/google/login?${params.toString()}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
      },
      body: '',
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Google OAuth login service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Google OAuth login initiation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'GOOGLE_OAUTH_LOGIN_ERROR', data?.errors);
  }

  return data as GoogleOAuthLoginResponse;
}

/**
 * Create PayPal credential in backend
 * POST /integrations/paypal/configure
 */
export async function createPayPalCredential(
  payload: PayPalCredentialRequest
): Promise<PayPalCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/integrations/paypal/configure`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach PayPal credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `PayPal credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'PAYPAL_ERROR', data?.errors);
  }

  return data as PayPalCredentialResponse;
}

/**
 * Create Facebook credential in backend
 * POST /api/facebook/credentials
 */
export async function createFacebookCredential(
  payload: FacebookCredentialRequest
): Promise<FacebookCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/facebook/credentials`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Facebook credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Facebook credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'FACEBOOK_ERROR', data?.errors);
  }

  return data as FacebookCredentialResponse;
}

/**
 * Test Facebook credential in backend
 * POST /api/facebook/test
 */
export async function testFacebookCredential(
  payload: FacebookTestCredentialRequest
): Promise<FacebookTestCredentialResponse> {
  const baseUrl = await getIntegrationsServiceUrl();
  const url = `${baseUrl}/api/facebook/test`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    throw new ApiError(
      'Unable to reach Facebook test credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Facebook credential test failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'FACEBOOK_TEST_ERROR', data?.errors);
  }

  return data as FacebookTestCredentialResponse;
}

export default {
  createSMTPCredential,
  testSMTPCredential,
  createTelegramCredential,
  testTelegramCredential,
  createAirtableCredential,
  createJWTCredential,
  testJWTCredential,
  createOAuthCredential,
  createApiTokenCredential,
  getIntegrationUrls,
  getIntegrationRedirects,
  getAllCredentials,
  createTwilioCredential,
  testTwilioCredential,
  createHuggingFaceCredential,
  testHuggingFaceCredential,
  createGroqCredential,
  createAnthropicCredential,
  testAnthropicCredential,
  createDeepSeekCredential,
  testDeepSeekCredential,
  createOpenAICredential,
  testOpenAICredential,
  createTrelloCredential,
  testTrelloCredential,
  createGitHubCredential,
  testGitHubCredential,
  createGitLabCredential,
  testGitLabCredential,
  createGoogleServiceOAuthCredential,
  testGoogleServiceOAuthCredential,
  createPayPalCredential,
  testPayPalCredential,
  createFacebookCredential,
  testFacebookCredential,
  createAsanaCredential,
  testAsanaCredential,
  createActiveCampaignCredential,
  testActiveCampaignCredential,
  createOllamaCredential,
  testOllamaCredential,
  createFigmaCredential,
  testFigmaCredential,
  getAllGoogleCredentials,
  initiateGoogleOAuthLogin,
};


