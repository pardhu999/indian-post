/**
 * PYX Agent System - Requirement Extraction Service
 * Directly calls the backend agent requirement extraction API.
 */

import { getAIAgentsUrl, SERVICE_URLS } from '../../config/serviceUrls';

export interface ExtractRequirementsRequest {
  user_request: string;
}

export interface ExtractRequirementsResponse {
  status: 'success' | 'error';
  data: {
    libraries_required?: {
      python_packages?: string[];
      system_dependencies?: string[];
    };
    models_required?: {
      llm_models?: string[];
      embedding_models?: string[];
      other_ml_models?: string[];
    };
    tools_required?: {
      http_apis?: string[];
      databases?: string[];
      external_tools?: string[];
    };
  };
}

export interface GeneratePromptTemplateRequest {
  requirements: ExtractRequirementsResponse['data'];
  regenerate?: boolean;
}

export interface GeneratePromptTemplateResponse {
  status: 'success' | 'error';
  data: {
    system_prompt?: string;
    instruction_prompt?: string;
    variables?: Record<string, string>;
    tool_usage_policy?: string[];
    error_handling_rules?: string[];
    output_format_spec?: string;
  };
}

export interface GenerateCodeRequest {
  user_request: string;
  requirements: ExtractRequirementsResponse['data'];
  prompt_template: GeneratePromptTemplateResponse['data'];
}

export interface GenerateCodeResponse {
  status: 'success' | 'error';
  data: {
    // Preferred normalized shape (what frontend uses after mapping)
    files?: {
      path: string;
      content: string;
      language: string;
    }[];
    // Raw shape from backend: map of path -> content
    code_files?: Record<string, string>;
    // Allow backend to return additional metadata without strict typing
    [key: string]: any;
  };
}

/**
 * Get AI Agents service base URL
 * Uses cached URL if available, otherwise fetches from gateway
 */
async function getServiceBaseUrl(): Promise<string> {
  // Try cached URL first for performance
  if (SERVICE_URLS.AI_AGENTS) {
    return SERVICE_URLS.AI_AGENTS;
  }
  // Fallback to fetching from gateway
  return await getAIAgentsUrl();
}

export const aiAgentService = {
  /**
   * Call backend to extract technical requirements for the given user request.
   */
  async extractRequirements(
    payload: ExtractRequirementsRequest
  ): Promise<ExtractRequirementsResponse> {
    const baseUrl = await getServiceBaseUrl();
    const response = await fetch(
      `${baseUrl}/agent/extract-requirements`,
      {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      // Try to parse error details if available
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorBody = await response.json();
        if (errorBody?.detail) {
          errorMessage = errorBody.detail;
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(errorMessage);
    }

    const data = (await response.json()) as ExtractRequirementsResponse;
    return data;
  },

  /**
   * Call backend to generate system/instruction prompts based on selected requirements.
   */
  async generatePromptTemplate(
    payload: GeneratePromptTemplateRequest
  ): Promise<GeneratePromptTemplateResponse> {
    const baseUrl = await getServiceBaseUrl();
    const url = `${baseUrl}/agent/generate-prompt-template`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
      },
      body: JSON.stringify(payload),
      cache: 'no-store', // Ensure request is not cached
    });

    if (!response.ok) {
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorBody = await response.json();
        if (errorBody?.detail) {
          errorMessage = errorBody.detail;
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(errorMessage);
    }

    const data = (await response.json()) as GeneratePromptTemplateResponse;
    return data;
  },

  /**
   * Call backend to generate full agent code (Phase 3) based on
   * the original user request, structured requirements, and prompt template.
   */
  async generateCode(
    payload: GenerateCodeRequest
  ): Promise<GenerateCodeResponse> {
    const baseUrl = await getServiceBaseUrl();
    const url = `${baseUrl}/agent/generate-code`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    if (!response.ok) {
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorBody = await response.json();
        if (errorBody?.detail) {
          errorMessage = errorBody.detail;
        }
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(errorMessage);
    }

    const data = (await response.json()) as GenerateCodeResponse;
    return data;
  },
};

export default aiAgentService;


