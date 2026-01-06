/**
 * AI Agents API Service
 * Handles AI agent-related API calls
 */

import apiClient from '../../config/client';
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
    const response = await apiClient.get<ApiResponse<AIAgent[]>>('/ai-agents');
    return response.data.data;
  },

  /**
   * Get agent by ID
   */
  async getById(id: IdParam): Promise<AIAgent> {
    const response = await apiClient.get<ApiResponse<AIAgent>>(
      `/ai-agents/${String(id)}`
    );
    return response.data.data;
  },

  /**
   * Create new agent
   */
  async create(data: CreateAgentRequest): Promise<AIAgent> {
    const response = await apiClient.post<ApiResponse<AIAgent>>(
      '/ai-agents',
      data
    );
    return response.data.data;
  },

  /**
   * Update agent
   */
  async update(id: IdParam, data: Partial<CreateAgentRequest>): Promise<AIAgent> {
    const response = await apiClient.put<ApiResponse<AIAgent>>(
      `/ai-agents/${String(id)}`,
      data
    );
    return response.data.data;
  },

  /**
   * Delete agent
   */
  async delete(id: IdParam): Promise<void> {
    await apiClient.delete(`/ai-agents/${String(id)}`);
  },

  /**
   * Deploy agent
   */
  async deploy(id: IdParam): Promise<AIAgent> {
    const response = await apiClient.post<ApiResponse<AIAgent>>(
      `/ai-agents/${String(id)}/deploy`
    );
    return response.data.data;
  },

  /**
   * Test agent
   */
  async test(id: IdParam, input: any): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(
      `/ai-agents/${String(id)}/test`,
      { input }
    );
    return response.data.data;
  },

  /**
   * Get agent metrics
   */
  async getMetrics(id: IdParam): Promise<AgentMetrics> {
    const response = await apiClient.get<ApiResponse<AgentMetrics>>(
      `/ai-agents/${String(id)}/metrics`
    );
    return response.data.data;
  },
};

export default agentsService;

