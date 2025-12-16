/**
 * Complaints API Service
 * Handles complaint-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse, IdParam, QueryParams } from '../../types/common';

/**
 * Complaint
 */
export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  customerId?: string;
  assignedTo?: string;
  resolution?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

/**
 * Create Complaint Request
 */
export interface CreateComplaintRequest {
  title: string;
  description: string;
  category: string;
  priority?: Complaint['priority'];
  customerId?: string;
}

/**
 * Complaints Service
 */
export const complaintsService = {
  /**
   * Get all complaints
   */
  async getAll(params?: QueryParams): Promise<Complaint[]> {
    const response = await apiClient.get<ApiResponse<Complaint[]>>(
      API_ENDPOINTS.COMPLAINTS.LIST,
      { params }
    );
    return response.data.data;
  },

  /**
   * Get complaint by ID
   */
  async getById(id: IdParam): Promise<Complaint> {
    const response = await apiClient.get<ApiResponse<Complaint>>(
      API_ENDPOINTS.COMPLAINTS.GET(String(id))
    );
    return response.data.data;
  },

  /**
   * Create new complaint
   */
  async create(data: CreateComplaintRequest): Promise<Complaint> {
    const response = await apiClient.post<ApiResponse<Complaint>>(
      API_ENDPOINTS.COMPLAINTS.CREATE,
      data
    );
    return response.data.data;
  },

  /**
   * Update complaint
   */
  async update(id: IdParam, data: Partial<CreateComplaintRequest>): Promise<Complaint> {
    const response = await apiClient.put<ApiResponse<Complaint>>(
      API_ENDPOINTS.COMPLAINTS.UPDATE(String(id)),
      data
    );
    return response.data.data;
  },

  /**
   * Resolve complaint
   */
  async resolve(id: IdParam, resolution: string): Promise<Complaint> {
    const response = await apiClient.post<ApiResponse<Complaint>>(
      API_ENDPOINTS.COMPLAINTS.RESOLVE(String(id)),
      { resolution }
    );
    return response.data.data;
  },
};

export default complaintsService;

