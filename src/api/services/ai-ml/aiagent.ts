/**
 * AI Agent Intent Understanding & Planning Services
 *
 * Integrates with the external AI Agent Builder APIs.
 */

const BASE_AGENT_BUILDER_URL = 'http://20.62.136.115';

export interface IntentUnderstandRequest {
  natural_language_input: string;
  tenant_id: string;
  user_id: string;
  context: Record<string, any>;
  interactive_mode: boolean;
  session_id: string;
  step: string;
  selected_items: string[];
  refinement_request: string;
  provided_services: Array<Record<string, any>>;
}

export interface IntentUnderstandResponse {
  agent_id: string;
  intent_type: string;
  description: string;
  requirements: string[];
  constraints: string[];
  success_criteria: string[];
  estimated_complexity: string;
  resource_requirements?: {
    cpu_cores: number;
    memory_gb: number;
    storage_gb: number;
  };
  validation_status: string;
  gaps_identified: any[];
  ai_suggested_inputs?: any;
  session_id: string | null;
  current_step: string | null;
  next_step: string | null;
  can_proceed: boolean;
  ready_for_planning: boolean;
  interaction_message: string | null;
}

export interface PlanningGenerateRequest {
  agent_id: string;
  intent_document: Record<string, any>;
  tenant_id: string;
  user_id: string;
  preferences: Record<string, any>;
  session_id: string;
  interactive_mode: boolean;
  user_provided_inputs: Array<Record<string, any>>;
}

export interface PlanningGenerateResponse {
  agent_id: string;
  blueprint_id: string;
  blueprint_version: string;
  architecture_summary: string;
  resource_estimation: {
    cpu_cores: number;
    memory_gb: number;
    storage_gb: number;
    estimated_cost_per_hour: number;
    scaling_potential: string;
  };
  dependencies: string[];
  security_considerations: any[];
  deployment_strategy: string;
  validation_status: string;
  planning_metadata: {
    model_used: string;
    complexity: string;
    planning_time: string;
    ai_suggested_inputs: any;
  };
}

export interface BlueprintDetailsResponse {
  blueprint_id: string;
  name: string;
  version: string;
  blueprint_data: {
    name: string;
    description: string;
    version: string;
    required_model_role: string;
    runtime_environment: string;
    entry_point: string;
    dependencies: string[];
    resource_requirements: Array<{
      type: string;
      cpu_cores: number | null;
      memory_gb: number | null;
      storage_gb: number | null;
      network_bandwidth_mbps: number | null;
    }>;
    security_policy: {
      network_isolation: boolean;
      encrypted_storage: boolean;
      secret_management: boolean;
      rbac_enabled: boolean;
      audit_logging: boolean;
      [key: string]: any;
    };
    compliance_tags: any[];
    integrations: any[];
    deployment_strategy: string;
    scaling_config: {
      min_replicas: number;
      max_replicas: number;
      target_cpu_utilization: number;
    };
    environment_variables: Record<string, string>;
    config_files: Record<string, any>;
    tenant_id: string;
    created_by: string;
    tags: Record<string, string>;
  };
  validation_status: string;
  created_at: string;
}

export interface CodegenFileArtifact {
  filename: string;
  content: string;
  type: string;
}

export interface CodegenGenerateRequest {
  agent_id: string;
  blueprint_id: string;
  tenant_id: string;
  generation_options: Record<string, any>;
}

export interface CodegenGenerateResponse {
  agent_id: string;
  generation_id: string;
  generated_files: CodegenFileArtifact[];
  configuration_files: CodegenFileArtifact[];
  deployment_artifacts: CodegenFileArtifact[];
  quality_metrics: {
    overall_score: number;
    total_lines: number;
    files_analyzed: number;
    issues: any[];
    parallel_execution_success: boolean;
    agents_executed: Record<string, boolean>;
    metrics: Record<string, any>;
  };
  security_scan_results: {
    risk_level: string;
    issues_found: number;
    security_issues: any[];
    parallel_execution_secure: boolean;
    scan_timestamp: string;
  };
  generation_metadata: {
    generation_time: string;
    blueprint_version: string;
    model_used: string;
    parallel_execution: boolean;
    agents_executed: Record<string, boolean>;
    total_artifacts: number;
    errors: any[];
  };
}

export async function understandIntent(
  payload: IntentUnderstandRequest
): Promise<IntentUnderstandResponse> {
  const url = `${BASE_AGENT_BUILDER_URL}/intent/understand`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = `Failed to understand intent (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return (await response.json()) as IntentUnderstandResponse;
}

export async function generatePlanningBlueprint(
  payload: PlanningGenerateRequest
): Promise<PlanningGenerateResponse> {
  const url = `${BASE_AGENT_BUILDER_URL}/planning/generate`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = `Failed to generate planning blueprint (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return (await response.json()) as PlanningGenerateResponse;
}

export async function getBlueprintDetails(
  blueprintId: string,
  tenantId: string
): Promise<BlueprintDetailsResponse> {
  const url = `${BASE_AGENT_BUILDER_URL}/planning/blueprint/${encodeURIComponent(
    blueprintId
  )}?tenant_id=${encodeURIComponent(tenantId)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      accept: 'application/json',
    },
  });

  if (!response.ok) {
    const message = `Failed to fetch blueprint details (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return (await response.json()) as BlueprintDetailsResponse;
}

export async function generateCodeArtifacts(
  payload: CodegenGenerateRequest
): Promise<CodegenGenerateResponse> {
  const url = `${BASE_AGENT_BUILDER_URL}/codegen/generate`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = `Failed to generate code artifacts (${response.status} ${response.statusText})`;
    throw new Error(message);
  }

  return (await response.json()) as CodegenGenerateResponse;
}

export default {
  understandIntent,
  generatePlanningBlueprint,
  getBlueprintDetails,
  generateCodeArtifacts,
};

