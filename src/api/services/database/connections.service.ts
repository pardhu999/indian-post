/**
 * Database Connections API Service
 * Handles database connection-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { IdParam } from '../../types/common';

/**
 * Database connection summary as returned by the backend
 * via GET /api/v1/databases
 *
 * NOTE:
 * - Field names use snake_case to match the backend JSON exactly.
 * - `db_type` and `status` are kept as generic strings so we can
 *   support any database type/status the backend returns without
 *   fighting TypeScript when mapping to UI models.
 */
export interface DatabaseConnection {
  /** Unique connection ID (UUID) */
  id: string;
  /** Human-readable connection name, e.g. "postgresql Connection" */
  name: string;
  /** Backend database type identifier, e.g. "postgresql" */
  db_type: string;
  /** Optional host for the connection (may be null for some engines) */
  host: string | null;
  /** Optional database name for the connection */
  database: string | null;
  /** Connection status, e.g. "active" */
  status: string;
}

/**
 * Request payload for POST /api/v1/databases/connect
 * Matches the backend payload 1:1.
 */
export interface CreateConnectionRequest {
  /** Database engine type, e.g. "postgresql" */
  db_type: string;
  connection: {
    /**
     * Core connection properties.
     * For engines like PostgreSQL/MySQL these are required.
     * For file-based engines like SQLite you can omit them and use file_path instead.
     */
    host?: string;
    port?: number;
    database?: string;
    username?: string;
    password?: string;
    ssl?: boolean;
    file_path?: string;
    service_name?: string;
    uri?: string;
    project_id?: string;
    credentials_json?: string;
    account?: string;
    warehouse?: string;
    schema?: string;
    role?: string;
    region?: string;
    access_key?: string;
    secret_key?: string;
    bucket?: string;
    token?: string;
    org?: string;
  };
}

/**
 * Response from POST /api/v1/databases/connect
 * Matches the backend response 1:1.
 */
export interface CreateConnectionResponse {
  /** Newly created connection ID */
  id: string;
  /** Connection name generated/returned by backend */
  name: string;
  /** Database engine type, e.g. "postgresql" */
  db_type: string;
  /** Connection status, typically "connected" on success */
  status: string;
  /** ISO timestamp when the connection was created */
  created_at: string;
}

/**
 * Database objects (schemas, tables, etc.)
 * from GET /api/v1/databases/{id}/objects
 */
export interface DatabaseObjectsResponse {
  database_info: {
    name: string;
    type: string;
    total_objects: number;
  };
  schemas: {
    [schemaName: string]: {
      tables: string[];
      views: string[];
      functions: string[];
      triggers: string[];
    };
  };
  summary: {
    total_schemas: number;
    total_tables: number;
    total_views: number;
    total_functions: number;
    total_triggers: number;
  };
}

/**
 * Table details from
 * GET /api/v1/databases/{id}/tables/{table}/details
 */
export interface TableDetailsResponse {
  table_name: string;
  columns: Array<{
    name: string;
    data_type: string;
    nullable: boolean;
    default: string | null;
    constraints: string[];
  }>;
  indexes: any[];
  constraints: any[];
  ddl: string;
}

/**
 * Database Connections Service
 */
export const connectionsService = {
  /**
   * Get all database connections
   */
  async getAll(): Promise<DatabaseConnection[]> {
    const response = await apiClient.get<DatabaseConnection[]>(
      API_ENDPOINTS.DATABASE.CONNECTIONS
    );
    return response.data;
  },

  /**
   * Get connection by ID (summary)
   */
  async getById(id: IdParam): Promise<DatabaseConnection> {
    const response = await apiClient.get<DatabaseConnection>(
      API_ENDPOINTS.DATABASE.GET_CONNECTION(String(id))
    );
    return response.data;
  },

  /**
   * Create/connect a new database
   */
  async create(data: CreateConnectionRequest): Promise<CreateConnectionResponse> {
    const response = await apiClient.post<CreateConnectionResponse>(
      API_ENDPOINTS.DATABASE.CONNECT,
      data
    );
    return response.data;
  },

  /**
   * Delete connection
   */
  async delete(id: IdParam): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.DATABASE.DELETE_CONNECTION(String(id)));
  },

  /**
   * Get database objects (schemas, tables, etc.)
   */
  async getObjects(id: IdParam): Promise<DatabaseObjectsResponse> {
    const response = await apiClient.get<DatabaseObjectsResponse>(
      API_ENDPOINTS.DATABASE.OBJECTS(String(id))
    );
    return response.data;
  },

  /**
   * Get table details (columns, ddl, etc.)
   */
  async getTableDetails(id: IdParam, table: string): Promise<TableDetailsResponse> {
    const response = await apiClient.get<TableDetailsResponse>(
      API_ENDPOINTS.DATABASE.TABLE_DETAILS(String(id), table)
    );
    return response.data;
  },
};

export default connectionsService;

