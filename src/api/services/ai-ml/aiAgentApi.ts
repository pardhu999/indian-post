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

export interface RequiredSection {
  section_id: string;
  order?: number;
  purpose: string;
  priority: string;
  layout_hint?: string;
}

export interface BusinessContext {
  company_name?: string;
  industry?: string;
  sub_domain?: string;
  business_model_type?: string;
  target_audience?: string[];
}

export interface WebsiteObjective {
  website_purpose?: string;
  primary_value_proposition?: string;
  content_depth_level?: string;
}

export interface DesignPreferences {
  tone?: string;
  style_direction?: string;
  visual_theme?: string;
  color_suggestion?: string;
  layout_preference?: string;
  visual_density?: string;
}

export interface IntentClassification {
  primary_intent?: string;
  secondary_intent?: string;
  confidence_score?: number;
}

export interface ExperienceConfiguration {
  interaction_level?: string;
  animation_expectation?: string;
  three_d_expectation?: string;
  multimedia_usage?: boolean;
}

export interface TechnicalConstraints {
  rendering_mode?: string;
  performance_priority?: string;
  seo_expectation?: string;
  accessibility_expectation?: string;
  internationalization_needed?: boolean;
}

export interface ContentFeatures {
  has_forms?: boolean;
  has_blog?: boolean;
  has_ecommerce?: boolean;
}

export interface DesignSystemHints {
  ui_complexity_level?: number;
  component_reusability_expected?: boolean;
  responsive_required?: boolean;
  mobile_first?: boolean;
}

export interface NextStage {
  recommended_agent?: string;
  handoff_payload_ready?: boolean;
}

export interface ContentHints {
  has_forms?: boolean;
  has_blog?: boolean;
  has_ecommerce?: boolean;
  has_multimedia?: boolean;
  internationalization_needed?: boolean;
}

export interface IntentUnderstandingResponse {
  agent_id: string;
  intent_version?: string;
  app_type?: string;
  /** Nested structures from /intent/understand API */
  intent_classification?: IntentClassification;
  business_context?: BusinessContext;
  website_objective?: WebsiteObjective;
  design_preferences?: DesignPreferences;
  experience_configuration?: ExperienceConfiguration;
  technical_constraints?: TechnicalConstraints;
  content_features?: ContentFeatures;
  required_sections?: RequiredSection[];
  design_system_hints?: DesignSystemHints;
  extraction_confidence?: number;
  validation_status?: string;
  gaps_identified?: string[];
  ai_suggested_inputs?: AiSuggestedInputs;
  next_stage?: NextStage;
  /** Flat fields (legacy or when API returns both) */
  website_purpose?: string;
  target_audience?: string;
  primary_value_proposition?: string;
  desired_tone?: string;
  interaction_level?: string;
  animation_expectation?: string;
  three_d_expectation?: string;
  performance_priority?: string;
  accessibility_expectation?: string;
  seo_expectation?: string;
  content_hints?: ContentHints;
  intent_type?: string;
  description?: string;
  requirements?: string[];
  constraints?: string[];
  success_criteria?: string[];
  estimated_complexity?: string;
  resource_requirements?: ResourceRequirements;
  session_id?: string | null;
  current_step?: string | null;
  next_step?: string | null;
  can_proceed?: boolean;
  ready_for_planning?: boolean;
  interaction_message?: string | null;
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

export interface GeneratedFileItem {
  filename: string;
  content: string;
  type?: string;
  metadata?: {
    chunks_generated?: number;
    retries_used?: number;
    validation_passed?: boolean;
    generation_method?: string;
  };
}

export interface CodeGenResults {
  status?: string;
  generation_id?: string;
  files_generated?: number;
  generated_files?: GeneratedFileItem[];
}

export interface CodeGenerateResponse {
  agent_id?: string;
  blueprint_id?: string;
  tenant_id?: string;
  generation_id?: string;
  stage?: string;
  status?: string;
  file_count?: number;
  /** API shape: path -> content map (e.g. from /codegen/generate) */
  files?: Record<string, string>;
  files_generated?: number;
  generation_metadata?: {
    agent_id?: string;
    tenant_id?: string;
    stage?: string;
    status?: string;
    results?: CodeGenResults;
    sub_agents_executed?: unknown[];
  };
  /** Legacy: top-level file arrays */
  generated_files?: GeneratedFileItem[];
  configuration_files?: GeneratedFileItem[];
  deployment_artifacts?: GeneratedFileItem[];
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
  commit_hash?: string;
  [key: string]: unknown;
}

export interface BuildRequest {
  agent_id: string;
  tenant_id?: string;
  commit_hash: string;
}

export interface BuildResponse {
  [key: string]: unknown;
}

export interface DeployRequest {
  agent_id: string;
  tenant_id?: string;
  user_id?: string;
  app_id: string;
  app_type?: string;
  image_name: string;
  image_tag: string;
  cpu?: number;
  memory?: string;
  max_replicas?: number;
  target_port?: number;
  ingress_type?: string;
}

export interface DeployResponse {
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
      throw error;
    }
  },

  async build(request: BuildRequest): Promise<BuildResponse> {
    try {
      const { tenant_id } = getIntentRequestContext();
      const payload = {
        agent_id: request.agent_id,
        tenant_id: request.tenant_id ?? tenant_id,
        commit_hash: request.commit_hash,
      };
      const response = await axios.post<BuildResponse>(
        `${API_BASE_URL}/build/build`,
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
      throw error;
    }
  },

  async deploy(request: DeployRequest): Promise<DeployResponse> {
    try {
      const { tenant_id, user_id } = getIntentRequestContext();
      const payload = {
        agent_id: request.agent_id,
        tenant_id: request.tenant_id ?? tenant_id,
        user_id: request.user_id ?? user_id,
        app_id: request.app_id,
        app_type: request.app_type ?? 'static',
        image_name: request.image_name,
        image_tag: request.image_tag,
        cpu: request.cpu ?? 0.25,
        memory: request.memory ?? '0.5Gi',
        max_replicas: request.max_replicas ?? 1,
        target_port: request.target_port ?? 80,
        ingress_type: request.ingress_type ?? 'external',
      };
      const response = await axios.post<DeployResponse>(
        `${API_BASE_URL}/deployment/deploy`,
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
      throw error;
    }
  },
};