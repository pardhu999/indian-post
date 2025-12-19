/**
 * Database Connections API Service
 * Handles database connection-related API calls
 */

import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { IdParam } from '../../types/common';

/**
 * Normalised database connection model for the frontend.
 * Backend response (GET /api/v1/database/databases) looks like:
 * {
 *   "databases": [
 *     { "dbId": "db_2214ac", "dbType": "mysql", "displayName": "Mysql - qaid_db", "status": "connected" }
 *   ]
 * }
 */
export interface DatabaseConnection {
  /** Unique connection ID (UUID) */
  id: string;
  /** Human-readable connection name, e.g. "postgresql Connection" */
  name: string;
  /** Backend database type identifier, e.g. "postgresql" */
  db_type: string;
  /** Connection status, e.g. "active" */
  status: string;
}

/**
 * Raw list response from backend
 */
interface DatabasesListResponse {
  databases: Array<{
    dbId: string;
    dbType: string;
    displayName: string;
    status: string;
  }>;
}

/**
 * Request payload for POST /api/v1/database/connect
 * Matches the backend payload 1:1 (flat structure).
 *
 * Example (MySQL):
 * {
 *   "db_type": "MySQL",
 *   "host": "DESKTOP-03LB078",
 *   "port": 3307,
 *   "database": "qaid_db",
 *   "username": "root",
 *   "password": "******",
 *   "ssl": false,
 *   "encrypt": true,
 *   "encrypted": true,
 *   ...
 * }
 */
export interface CreateConnectionRequest {
  /** Database engine type, e.g. "postgresql" */
  db_type: string;
  host?: string;
  port?: number;
  database?: string;
  username?: string;
  password?: string;
  connection_string?: string;
  ssl?: boolean;
  encrypt?: boolean;
  encrypted?: boolean;
  auth_source?: string;
  replica_set?: string;
  region?: string;
  access_key_id?: string;
  secret_access_key?: string;
  table_name?: string;
  endpoint_url?: string;
  uri?: string;
  index?: string;
  project_id?: string;
  dataset?: string;
  location?: string;
  org?: string;
  bucket?: string;
  token?: string;
  keyspace?: string;
  datacenter?: string;
  account?: string;
  warehouse?: string;
  role?: string;
}

/**
 * Response from POST /api/v1/database/connect
 * Matches the backend response 1:1.
 */
export interface CreateConnectionResponse {
  message: string;
  success: boolean;
  dbId: string;
}

/**
 * Database objects (schemas, tables, etc.)
 * Normalised shape used by the UI.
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
 * Raw hierarchy response from
 * GET /api/v1/database/databases/{id}/hierarchy
 *
 * New backend format (example):
 * {
 *   "database": "postal_analytics",
 *   "schemas": {
 *     "public": {
 *       "tables": ["orders", "customers"],
 *       "views": [],
 *       "functions": [],
 *       "triggers": []
 *     },
 *     "pg_toast": {
 *       "tables": [],
 *       "views": [],
 *       "functions": [],
 *       "triggers": []
     *   }
 * }
 *
 * For backward compatibility we also keep optional top-level
 * tables/views/functions/triggers fields in case older backends
 * still return the flat shape.
 */
interface RawHierarchyResponse {
  database: string;
  schemas?: {
    [schemaName: string]: {
      tables?: string[];
      views?: string[];
      functions?: string[];
      triggers?: string[];
    };
  };
  // legacy flat shape (for older backends)
  tables?: string[];
  views?: string[];
  functions?: string[];
  triggers?: string[];
}

/**
 * Table details from
 * GET /api/v1/database/databases/{id}/object-details?table_name=...
 */
export interface TableDetailsResponse {
  db_type: string;
  database: string;
  table_name: string;
  columns: Array<{
    name: string;
    type: string;
    nullable: boolean;
    default: string | null;
    constraints: string[];
  }>;
  indexes: any[];
  constraints: any[];
  ddl: {
    create_table: string;
  };
}

/**
 * Database Connections Service
 */
export const connectionsService = {
  /**
   * Get all database connections
   */
  async getAll(): Promise<DatabaseConnection[]> {
    const response = await apiClient.get<DatabasesListResponse>(
      API_ENDPOINTS.DATABASE.CONNECTIONS
    );
    return response.data.databases.map((db) => ({
      id: db.dbId,
      name: db.displayName,
      db_type: db.dbType,
      status: db.status,
    }));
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
    const response = await apiClient.get<RawHierarchyResponse>(
      API_ENDPOINTS.DATABASE.OBJECTS(String(id))
    );

    const raw = response.data;

    // Normalise schemas: prefer new `schemas` shape, fallback to flat lists.
    let schemas: {
      [schemaName: string]: {
        tables: string[];
        views: string[];
        functions: string[];
        triggers: string[];
      };
    } = {};

    if (raw.schemas && Object.keys(raw.schemas).length > 0) {
      Object.entries(raw.schemas).forEach(([schemaName, s]) => {
        schemas[schemaName] = {
          tables: s.tables ?? [],
          views: s.views ?? [],
          functions: s.functions ?? [],
          triggers: s.triggers ?? [],
        };
      });
    } else {
      // Backward-compatible: treat top-level arrays as a single `public` schema
      schemas = {
        public: {
          tables: raw.tables ?? [],
          views: raw.views ?? [],
          functions: raw.functions ?? [],
          triggers: raw.triggers ?? [],
        },
      };
    }

    // Compute totals across all schemas
    let totalTables = 0;
    let totalViews = 0;
    let totalFunctions = 0;
    let totalTriggers = 0;

    Object.values(schemas).forEach((s) => {
      totalTables += s.tables.length;
      totalViews += s.views.length;
      totalFunctions += s.functions.length;
      totalTriggers += s.triggers.length;
    });

    const database_info = {
      name: raw.database,
      type: 'database',
      total_objects: totalTables + totalViews + totalFunctions + totalTriggers,
    };

    const summary = {
      total_schemas: Object.keys(schemas).length,
      total_tables: totalTables,
      total_views: totalViews,
      total_functions: totalFunctions,
      total_triggers: totalTriggers,
    };

    return { database_info, schemas, summary };
  },

  /**
   * Get table details (columns, ddl, etc.)
   */
  async getTableDetails(id: IdParam, table: string): Promise<TableDetailsResponse> {
    const response = await apiClient.get<TableDetailsResponse>(
      API_ENDPOINTS.DATABASE.TABLE_DETAILS_BASE(String(id)),
      {
        params: {
          table_name: table,
        },
      }
    );
    return response.data;
  },
};

export default connectionsService;

