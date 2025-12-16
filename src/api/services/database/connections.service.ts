/**
 * Database Connections API Service
 * Handles database connection-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse, IdParam } from '../../types/common';

/**
 * Database Connection
 */
export interface DatabaseConnection {
  id: string;
  name: string;
  type: 'postgresql' | 'mysql' | 'mongodb' | 'oracle' | 'sqlite';
  host: string;
  port: number;
  database: string;
  username: string;
  status: 'connected' | 'disconnected' | 'error';
  lastSync?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Create Connection Request
 */
export interface CreateConnectionRequest {
  name: string;
  type: DatabaseConnection['type'];
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  ssl?: boolean;
}

/**
 * Database Connections Service
 */
export const connectionsService = {
  /**
   * Get all connections
   */
  async getAll(): Promise<DatabaseConnection[]> {
    const response = await apiClient.get<ApiResponse<DatabaseConnection[]>>(
      API_ENDPOINTS.DATABASE.CONNECTIONS
    );
    return response.data.data;
  },

  /**
   * Get connection by ID
   */
  async getById(id: IdParam): Promise<DatabaseConnection> {
    const response = await apiClient.get<ApiResponse<DatabaseConnection>>(
      API_ENDPOINTS.DATABASE.GET_CONNECTION(String(id))
    );
    return response.data.data;
  },

  /**
   * Create new connection
   */
  async create(data: CreateConnectionRequest): Promise<DatabaseConnection> {
    const response = await apiClient.post<ApiResponse<DatabaseConnection>>(
      API_ENDPOINTS.DATABASE.CREATE_CONNECTION,
      data
    );
    return response.data.data;
  },

  /**
   * Update connection
   */
  async update(id: IdParam, data: Partial<CreateConnectionRequest>): Promise<DatabaseConnection> {
    const response = await apiClient.put<ApiResponse<DatabaseConnection>>(
      API_ENDPOINTS.DATABASE.UPDATE_CONNECTION(String(id)),
      data
    );
    return response.data.data;
  },

  /**
   * Delete connection
   */
  async delete(id: IdParam): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.DATABASE.DELETE_CONNECTION(String(id)));
  },

  /**
   * Test connection
   */
  async test(id: IdParam): Promise<{ success: boolean; message: string }> {
    const response = await apiClient.post<ApiResponse<{ success: boolean; message: string }>>(
      API_ENDPOINTS.DATABASE.TEST_CONNECTION(String(id))
    );
    return response.data.data;
  },

  /**
   * Get database hierarchy
   */
  async getHierarchy(id: IdParam): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_ENDPOINTS.DATABASE.HIERARCHY(String(id))
    );
    return response.data.data;
  },

  /**
   * Execute query
   */
  async executeQuery(id: IdParam, query: string): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(
      API_ENDPOINTS.DATABASE.QUERY(String(id)),
      { query }
    );
    return response.data.data;
  },

  /**
   * Get tables
   */
  async getTables(id: IdParam): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      API_ENDPOINTS.DATABASE.TABLES(String(id))
    );
    return response.data.data;
  },

  /**
   * Get table data
   */
  async getTableData(id: IdParam, table: string, params?: { page?: number; limit?: number }): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_ENDPOINTS.DATABASE.TABLE_DATA(String(id), table),
      { params }
    );
    return response.data.data;
  },
};

export default connectionsService;

