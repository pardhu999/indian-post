import axios from 'axios';

const API_BASE_URL = 'http://20.62.136.115';

export interface IntentUnderstandingRequest {
  natural_language_input: string;
  tenant_id?: string;
  user_id?: string;
  app_type?: string;
}

function getIntentRequestContext(): { tenant_id: string; user_id: string } {
  const tenant_id = String(localStorage.getItem('tenant_id') ?? import.meta.env.VITE_TENANT_ID ?? '23').trim() || '23';
  const user_id = String(localStorage.getItem('user_id') ?? import.meta.env.VITE_USER_ID ?? '5').trim() || '5';
  return { tenant_id, user_id };
}

export interface ResourceRequirements {
  cpu_cores: number;
  memory_gb: number;
  storage_gb: number;
}

export interface RecommendedSource {
  id: string;
  title: string;
  description: string;
  relevance_score: number;
  use_cases: string[];
  technical_requirements: string[];
}

export interface AiSuggestedInputs {
  reasoning: string;
  recommended_sources: RecommendedSource[];
}

export interface IntentUnderstandingResponse {
  agent_id: string;
  intent_type: string;
  description: string;
  requirements: string[];
  constraints: string[];
  success_criteria: string[];
  estimated_complexity: string;
  resource_requirements?: ResourceRequirements;
  validation_status: string;
  gaps_identified?: string[];
  ai_suggested_inputs?: AiSuggestedInputs;
  session_id: string | null;
  current_step: string | null;
  next_step: string | null;
  can_proceed: boolean;
  ready_for_planning: boolean;
  interaction_message: string | null;
}

export interface PlanningGenerateRequest {
  agent_id: string;
  tenant_id: string;
  user_id: string;
  user_provided_inputs: RecommendedSource[];
  app_type?: string;
}

export interface PlanningGenerateResponse {
  [key: string]: unknown;
}

export interface CodeGenerateRequest {
  agent_id: string;
  blueprint_id: string;
  tenant_id?: string;
  app_type?: string;
}

export interface CodeGenerateResponse {
  [key: string]: unknown;
}

export interface ScmCommitRequest {
  generation_id: string;
  agent_id: string;
  tenant_id?: string;
  commit_message: string;
  branch_name: string;
}

export interface ScmCommitResponse {
  [key: string]: unknown;
}

export const aiAgentApi = {
  async understandIntent(request: IntentUnderstandingRequest): Promise<IntentUnderstandingResponse> {
    try {
      const { tenant_id, user_id } = getIntentRequestContext();
      const payload = {
        natural_language_input: String(request.natural_language_input ?? '').trim(),
        tenant_id,
        user_id,
        ...(request.app_type && { app_type: request.app_type }),
      };
      const response = await axios.post<IntentUnderstandingResponse>(
        `${API_BASE_URL}/intent/understand`,
        payload,
        {
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error understanding intent:', axiosError.message, axiosError.response?.data);
      throw error;
    }
  },

  async generatePlanning(request: Omit<PlanningGenerateRequest, 'tenant_id' | 'user_id'> & { tenant_id?: string; user_id?: string }): Promise<PlanningGenerateResponse> {
    try {
      const { tenant_id, user_id } = getIntentRequestContext();
      const payload = {
        agent_id: request.agent_id,
        tenant_id: request.tenant_id ?? tenant_id,
        user_id: request.user_id ?? user_id,
        user_provided_inputs: request.user_provided_inputs,
        ...(request.app_type && { app_type: request.app_type }),
      };
      const response = await axios.post<PlanningGenerateResponse>(
        `${API_BASE_URL}/planning/generate`,
        payload,
        {
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error generating planning:', axiosError.message, axiosError.response?.data);
      throw error;
    }
  },

  async generateCode(request: CodeGenerateRequest): Promise<CodeGenerateResponse> {
    try {
      const { tenant_id } = getIntentRequestContext();
      const payload = {
        agent_id: request.agent_id,
        blueprint_id: request.blueprint_id,
        tenant_id: request.tenant_id ?? tenant_id,
        ...(request.app_type && { app_type: request.app_type }),
      };
      const response = await axios.post<CodeGenerateResponse>(
        `${API_BASE_URL}/codegen/generate`,
        payload,
        {
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error generating code:', axiosError.message, axiosError.response?.data);
      throw error;
    }
  },

  async scmCommit(request: ScmCommitRequest): Promise<ScmCommitResponse> {
    try {
      const { tenant_id } = getIntentRequestContext();
      const payload = {
        generation_id: request.generation_id,
        agent_id: request.agent_id,
        tenant_id: request.tenant_id ?? tenant_id,
        commit_message: request.commit_message,
        branch_name: request.branch_name ?? 'main',
      };
      const response = await axios.post<ScmCommitResponse>(
        `${API_BASE_URL}/scm/commit`,
        payload,
        {
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: unknown }; message?: string };
      console.error('Error committing to SCM:', axiosError.message, axiosError.response?.data);
      throw error;
    }
  },
};