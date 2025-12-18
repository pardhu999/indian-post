/**
 * Monday.com OAuth2 Credentials Service
 *
 * Uses the shared OAuth credentials endpoint:
 *
 * POST http://192.168.100.193:8001/oauth/credentials
 */

import { ApiError } from '../../errors/handler';

const MONDAY_OAUTH_BASE_URL = 'http://192.168.100.193:8001';

export interface MondayOAuthCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  oauth_scopes: string;
  redirect_url: string;
  provider: string;
}

export interface MondayOAuthCredentialResponse {
  id?: string;
  credential_name: string;
  provider: string;
  created_at?: string;
  // Allow additional fields from backend
  [key: string]: any;
}

/**
 * Create Monday.com OAuth2 credential in backend
 */
export async function createMondayOAuthCredential(
  payload: MondayOAuthCredentialRequest
): Promise<MondayOAuthCredentialResponse> {
  const url = `${MONDAY_OAUTH_BASE_URL}/oauth/credentials`;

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
  } catch (_error) {
    throw new ApiError(
      'Unable to reach Monday.com OAuth2 credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Monday.com OAuth2 credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'MONDAY_OAUTH_ERROR', data?.errors);
  }

  return data as MondayOAuthCredentialResponse;
}

export default {
  createMondayOAuthCredential,
};


