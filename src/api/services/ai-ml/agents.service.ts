/**
 * AI Agents API Service
 * Handles AI agent-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse, IdParam } from '../../types/common';

/**
 * AI Agent
 */
export interface AIAgent {
  id: string;
  name: string;
  description: string;
  type: string;
  status: 'active' | 'inactive' | 'deployed' | 'testing';
  workflow: any;
  metrics?: AgentMetrics;
  createdAt: string;
  updatedAt: string;
}

export interface AgentMetrics {
  totalRuns: number;
  successRate: number;
  avgExecutionTime: number;
  lastRun?: string;
}

/**
 * Create Agent Request
 */
export interface CreateAgentRequest {
  name: string;
  description: string;
  type: string;
  workflow: any;
}

/**
 * AI Agents Service
 */
export const agentsService = {
  /**
   * Get all agents
   */
  async getAll(): Promise<AIAgent[]> {
    const response = await apiClient.get<ApiResponse<AIAgent[]>>(
      API_ENDPOINTS.AI_AGENTS.LIST
    );
    return response.data.data;
  },

  /**
   * Get agent by ID
   */
  async getById(id: IdParam): Promise<AIAgent> {
    const response = await apiClient.get<ApiResponse<AIAgent>>(
      API_ENDPOINTS.AI_AGENTS.GET(String(id))
    );
    return response.data.data;
  },

  /**
   * Create new agent
   */
  async create(data: CreateAgentRequest): Promise<AIAgent> {
    const response = await apiClient.post<ApiResponse<AIAgent>>(
      API_ENDPOINTS.AI_AGENTS.CREATE,
      data
    );
    return response.data.data;
  },

  /**
   * Update agent
   */
  async update(id: IdParam, data: Partial<CreateAgentRequest>): Promise<AIAgent> {
    const response = await apiClient.put<ApiResponse<AIAgent>>(
      API_ENDPOINTS.AI_AGENTS.UPDATE(String(id)),
      data
    );
    return response.data.data;
  },

  /**
   * Delete agent
   */
  async delete(id: IdParam): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.AI_AGENTS.DELETE(String(id)));
  },

  /**
   * Deploy agent
   */
  async deploy(id: IdParam): Promise<AIAgent> {
    const response = await apiClient.post<ApiResponse<AIAgent>>(
      API_ENDPOINTS.AI_AGENTS.DEPLOY(String(id))
    );
    return response.data.data;
  },

  /**
   * Test agent
   */
  async test(id: IdParam, input: any): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(
      API_ENDPOINTS.AI_AGENTS.TEST(String(id)),
      { input }
    );
    return response.data.data;
  },

  /**
   * Get agent metrics
   */
  async getMetrics(id: IdParam): Promise<AgentMetrics> {
    const response = await apiClient.get<ApiResponse<AgentMetrics>>(
      API_ENDPOINTS.AI_AGENTS.METRICS(String(id))
    );
    return response.data.data;
  },
};

export default agentsService;

