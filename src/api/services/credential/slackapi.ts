/**
 * Slack OAuth2 Credentials Service
 *
 * Integrates with the backend OAuth credentials API:
 *
 * POST http://192.168.100.193:8001/oauth/credentials
 */

import { ApiError } from '../../errors/handler';

const SLACK_OAUTH_BASE_URL = 'http://192.168.100.193:8001';

export interface SlackOAuthCredentialRequest {
  credential_name: string;
  client_id: string;
  client_secret: string;
  oauth_scopes: string;
  redirect_url: string;
  provider: string;
}

export interface SlackOAuthCredentialResponse {
  id?: string;
  credential_name: string;
  provider: string;
  created_at?: string;
  // Include the raw backend payload so callers can inspect additional fields if needed
  [key: string]: any;
}

/**
 * Create Slack OAuth2 credential in backend
 */
export async function createSlackOAuthCredential(
  payload: SlackOAuthCredentialRequest
): Promise<SlackOAuthCredentialResponse> {
  const url = `${SLACK_OAUTH_BASE_URL}/oauth/credentials`;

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
      'Unable to reach Slack OAuth credentials service. Please check your network connection.',
      0,
      'NETWORK_ERROR'
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Slack OAuth2 credential creation failed with status ${response.status}`;

    throw new ApiError(message, response.status, 'SLACK_OAUTH_ERROR', data?.errors);
  }

  return data as SlackOAuthCredentialResponse;
}

export default {
  createSlackOAuthCredential,
};


