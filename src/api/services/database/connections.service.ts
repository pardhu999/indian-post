/**
 * Database Connections API Service
 * Handles database connection-related API calls
 */

import { IdParam } from '../../types/common';
import { getDatabaseUrl, SERVICE_URLS } from '../../config/serviceUrls';

/**
 * Database API Endpoints
 * All endpoints are relative paths that will be combined with gateway database URL
 * Final URLs: {gateway_database_url}/api/v1/database/...
 */
const DATABASE_ENDPOINTS = {
  /** List all database connections */
  CONNECTIONS: '/api/database/databases',
  /** Create/connect a new database */
  CONNECT: '/api/database/connect',
  /** Get a single database connection (summary) */
  GET_CONNECTION: (id: string) => `/api/database/databases/${id}`,
  /** Delete a database connection */
  DELETE_CONNECTION: (id: string) => `/api/database/databases/${id}`,
  /** Get database hierarchy (tables, views, functions, triggers) */
  OBJECTS: (id: string) => `/api/database/databases/${id}/hierarchy`,
  /** Get table details (columns, ddl, indexes, constraints) via query param */
  TABLE_DETAILS_BASE: (id: string) => `/api/database/databases/${id}/object-details`,
  /** Get connection details (host, port, credentials, etc.) */
  CONNECTION_DETAILS: (id: string) => `/api/database/databases/${id}/connection`,
};

/**
 * Get Database service base URL
 * Always fetches from gateway to ensure we get the latest URL with correct port
 */
async function getDatabaseServiceUrl(): Promise<string> {
  // Always fetch from gateway to ensure we get the latest URL (e.g., correct port 8002)
  const url = await getDatabaseUrl();
  // Update cache for future use
  if (url) {
    SERVICE_URLS.DATABASE = url;
  }
  return url;
}

/**
 * Build database API URL
 * Combines gateway database URL + endpoint
 */
async function buildDatabaseUrl(endpoint: string, params?: Record<string, any>): Promise<string> {
  const databaseBaseUrl = await getDatabaseServiceUrl();
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${databaseBaseUrl.replace(/\/$/, '')}${path}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((item) => url.searchParams.append(key, String(item)));
        } else {
          url.searchParams.set(key, String(value));
        }
      }
    });
  }

  return url.toString();
}

/**
 * Database API Client
 * Custom client for database service using gateway URL
 */
interface DatabaseClientResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
}

async function databaseRequest<T = any>(
  endpoint: string,
  config: RequestInit & { params?: Record<string, any> } = {}
): Promise<DatabaseClientResponse<T>> {
  const { params, ...fetchConfig } = config;
  const url = await buildDatabaseUrl(endpoint, params);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchConfig.headers as Record<string, string>),
  };

  // Add auth token
  const token = localStorage.getItem('auth_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...fetchConfig,
    headers,
  });

  if (!response.ok) {
    let errorData: any;
    const contentType = response.headers.get('content-type');
    try {
      if (contentType?.includes('application/json')) {
        errorData = await response.json();
      } else {
        errorData = { message: await response.text() };
      }
    } catch {
      errorData = { message: response.statusText };
    }
    throw new Error(errorData.message || response.statusText || 'An error occurred');
  }

  let data: T;
  const responseContentType = response.headers.get('content-type');
  if (responseContentType?.includes('application/json')) {
    data = await response.json();
  } else {
    data = (await response.text()) as unknown as T;
  }

  return {
    data,
    status: response.status,
    statusText: response.statusText,
  };
}

const databaseClient = {
  async get<T = any>(endpoint: string, config?: { params?: Record<string, any> }): Promise<DatabaseClientResponse<T>> {
    return databaseRequest<T>(endpoint, { ...config, method: 'GET' });
  },
  async post<T = any>(endpoint: string, data?: any, config?: { params?: Record<string, any> }): Promise<DatabaseClientResponse<T>> {
    return databaseRequest<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  },
  async delete<T = any>(endpoint: string, config?: { params?: Record<string, any> }): Promise<DatabaseClientResponse<T>> {
    return databaseRequest<T>(endpoint, { ...config, method: 'DELETE' });
  },
};

/**
 * Normalised database connection model for the frontend.
 * Backend response (GET /api/database/databases?session_id=...) looks like:
 * {
 *   "databases": [
 *     { "dbId": "db_16c564", "dbType": "postgresql", "displayName": "Postgresql - swm_vehicle_db", "status": "connected", "session_id": "pg_sess" }
 *   ]
 * }
 */
export interface DatabaseConnection {
  /** Unique connection ID */
  id: string;
  /** Human-readable connection name */
  name: string;
  /** Backend database type identifier, e.g. "postgresql" */
  db_type: string;
  /** Connection status, e.g. "connected" */
  status: string;
  /** Session ID returned by backend; required for subsequent API calls */
  session_id?: string;
}

/**
 * Raw list response from backend GET /api/database/databases
 */
interface DatabasesListResponse {
  databases: Array<{
    dbId: string;
    dbType: string;
    displayName: string;
    status: string;
    session_id?: string;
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
  role?: string;
  schema?: string;
  warehouse?: string;
  credentials_json?: string;
  core?: string;
  base_url?: string;
  protocol?: string;
  cloud_id?: string;
  api_key?: string;
  scheme?: string;
  connection_url?: string;
  srv?: boolean;
  query?: string;
  params?: Record<string, unknown>;
  collection?: string;
}

/**
 * Response from POST /api/database/connect
 * Matches the backend response 1:1.
 */
export interface CreateConnectionResponse {
  message: string;
  success: boolean;
  dbId: string;
  session_id?: string;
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
 * Table details from GET /api/database/databases/{id}/object-details?table_name=...&session_id=...
 */
export interface TableDetailsResponse {
  db_type: string;
  database: string;
  schema?: string;
  table_name: string;
  columns: Array<{
    name: string;
    type: string;
    nullable: boolean;
    default: string | null;
    constraints: string[];
  }>;
  constraints: Array<{
    name: string;
    type: string;
    columns: string[];
  }>;
  indexes: Array<{
    name: string;
    columns: string[];
    type: string;
    unique: boolean;
  }>;
  ddl: {
    create_table: string;
  };
}

/**
 * Connection details from GET /api/database/databases/{id}/connection?session_id=...
 */
export interface ConnectionDetailsResponse {
  db_id: string;
  db_type: string;
  host?: string;
  port?: number;
  database?: string;
  username?: string;
  password?: string;
  ssl?: boolean;
}

/** Options for database API calls that require session context */
export interface DatabaseSessionOptions {
  session_id?: string;
}

/**
 * Database Connections Service
 */
export const connectionsService = {
  /**
   * Get all database connections for the given session.
   */
  async getAll(options?: DatabaseSessionOptions): Promise<DatabaseConnection[]> {
    const params = options?.session_id ? { session_id: options.session_id } : undefined;
    const response = await databaseClient.get<DatabasesListResponse>(
      DATABASE_ENDPOINTS.CONNECTIONS,
      { params }
    );
    return response.data.databases.map((db) => ({
      id: db.dbId,
      name: db.displayName,
      db_type: db.dbType,
      status: db.status,
      session_id: db.session_id,
    }));
  },

  /**
   * Get connection by ID (summary).
   */
  async getById(id: IdParam, options?: DatabaseSessionOptions): Promise<DatabaseConnection> {
    const params = options?.session_id ? { session_id: options.session_id } : undefined;
    const response = await databaseClient.get<DatabaseConnection>(
      DATABASE_ENDPOINTS.GET_CONNECTION(String(id)),
      { params }
    );
    return response.data;
  },

  /**
   * Create/connect a new database.
   */
  async create(data: CreateConnectionRequest): Promise<CreateConnectionResponse> {
    const response = await databaseClient.post<CreateConnectionResponse>(
      DATABASE_ENDPOINTS.CONNECT,
      data
    );
    return response.data;
  },

  /**
   * Delete connection.
   */
  async delete(id: IdParam, options?: DatabaseSessionOptions): Promise<void> {
    const params = options?.session_id ? { session_id: options.session_id } : undefined;
    await databaseClient.delete(DATABASE_ENDPOINTS.DELETE_CONNECTION(String(id)), { params });
  },

  /**
   * Get connection details (host, port, credentials, ssl).
   */
  async getConnectionDetails(
    id: IdParam,
    options?: DatabaseSessionOptions
  ): Promise<ConnectionDetailsResponse> {
    const params = options?.session_id ? { session_id: options.session_id } : undefined;
    const response = await databaseClient.get<ConnectionDetailsResponse>(
      DATABASE_ENDPOINTS.CONNECTION_DETAILS(String(id)),
      { params }
    );
    return response.data;
  },

  /**
   * Get database objects (schemas, tables, etc.) from backend hierarchy response.
   */
  async getObjects(
    id: IdParam,
    options?: DatabaseSessionOptions
  ): Promise<DatabaseObjectsResponse> {
    const params = options?.session_id ? { session_id: options.session_id } : undefined;
    const response = await databaseClient.get<RawHierarchyResponse>(
      DATABASE_ENDPOINTS.OBJECTS(String(id)),
      { params }
    );

    const raw = response.data;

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
   * Get table details (columns, ddl, indexes, constraints).
   */
  async getTableDetails(
    id: IdParam,
    table: string,
    options?: DatabaseSessionOptions
  ): Promise<TableDetailsResponse> {
    const params: Record<string, string> = { table_name: table };
    if (options?.session_id) params.session_id = options.session_id;
    const response = await databaseClient.get<TableDetailsResponse>(
      DATABASE_ENDPOINTS.TABLE_DETAILS_BASE(String(id)),
      { params }
    );
    return response.data;
  },
};

export default connectionsService;

