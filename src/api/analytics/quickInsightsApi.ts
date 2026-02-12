/**
 * Quick Insights API
 * Uses gateway URL + /etl/api/v1/nlp-sql/* (databases, tables, extract-metadata-by-db-id, nlp-query-by-db-id)
 * Response fields: status, sql, output_type, db_type, answer, x_axis, y_axis, results
 */

import { BASE_API_URL } from '../config/constants';

const BASE = BASE_API_URL;
const API_PREFIX = '/etl/api/v1';

async function parseJsonSafe<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await response.json()) as T;
  }
  return {} as T;
}

/* ========== Types ========== */

export interface Database {
  dbId: string;
  dbType: string;
  displayName: string;
  status: string;
  session_id?: string;
}

export interface DatabasesResponse {
  databases: Database[];
  session_id?: string;
}

export interface TablesResponse {
  tables: string[];
}

/** Response for multi-db tables API (Modeling Studio): databases with their tables */
export interface TablesMultiDbResponse {
  databases: Array<{ db_id: string; tables: string[] }>;
}

export interface TableColumn {
  name: string;
  data_type: string;
  nullable: boolean;
  description?: string | null;
}

export interface ForeignKey {
  column: string;
  references: { table: string; column: string };
}

export interface TableMetadata {
  table_name: string;
  relationship_status?: string;
  primary_key: string[];
  columns: TableColumn[];
  foreign_keys: ForeignKey[];
}

export interface MetadataExtractResponse {
  metadata_table_name: string;
  db_type: string;
  metadata_scope?: string;
  tables_selected_by_user?: boolean;
  join_policy?: { allowed: boolean; type: string; note?: string };
  tables: TableMetadata[];
  status: string;
  created_at: string;
}

export interface NlpToSqlResponse {
  status: string;
  sql: string;
  output_type: string;
  db_type: string;
  answer: string;
  x_axis: string | null;
  y_axis: string | null;
  success?: boolean;
  message?: string;
  query?: string;
  results?: Record<string, unknown>[];
  error?: string;
}

/** Request for POST nlp-sql/nlp-query-multi-db (Modeling Studio) */
export interface NlpQueryMultiDbRequest {
  database_selections: Array<{ db_id: string; table_names: string[] }>;
  metadata_table_name: string;
  question: string;
  output_type?: string;
}

/** Raw response from nlp-query-multi-db; normalized to NlpToSqlResponse */
export interface NlpQueryMultiDbRawResponse {
  status?: string;
  sub_queries?: unknown[];
  combined_data?: Record<string, unknown>[];
  output_type?: string;
  answer?: string;
  x_axis?: string | null;
  y_axis?: string | null;
  combination_strategy?: string;
  sql?: string;
  results?: Record<string, unknown>[];
}

export interface MetadataColumnItem {
  table_name: string;
  columns: Array<{
    column_name: string;
    description: string;
  }>;
  db_id?: string;
}

/** Multi-db request for metadata/columns and sample-data/multiple (modeling studio) */
export interface MetadataMultiDbDatabase {
  db_id: string;
  table_names: string[];
}

/** Response item from POST /metadata/columns (multi-db) */
export interface MetadataColumnsMultiDbItem {
  table_name: string;
  columns: Array<{ column_name: string; description: string }>;
  db_id: string;
}

/** Response item from POST /metadata/sample-data/multiple */
export interface SampleDataMultipleItem {
  table_name: string;
  rows: Record<string, unknown>[];
  row_count: number;
  db_id: string;
}

export interface SampleDataRow {
  table_name: string;
  rows: Record<string, unknown>[];
  row_count: number;
  db_id?: string | null;
}

export interface UpdateColumnDescriptionPayload {
  db_id: string;
  table_name: string;
  columns: Array<{ column_name: string; description: string }>;
}

export interface UpdateColumnDescriptionResponse {
  status: string;
  message: string;
  db_id: string;
  table_name: string;
  updated_columns: string[];
}

export interface SampleDataRequest {
  db_id: string;
  table_names: string | string[];
  limit?: number;
}

/**
 * Request payload for connecting a database from Analytics / Data Source page.
 * Used by ETL/analytics backend (e.g. POST connect or register database).
 */
export interface ConnectDatabaseRequest {
  db_type: string;
  host?: string;
  port?: number;
  database?: string;
  username?: string;
  password?: string;
  connection_string?: string;
  region?: string;
  access_key_id?: string;
  secret_access_key?: string;
  endpoint_url?: string;
  project_id?: string;
  credentials_json?: string;
  dataset?: string;
  location?: string;
  org?: string;
  bucket?: string;
  token?: string;
  keyspace?: string;
  datacenter?: string;
  account?: string;
  role?: string;
  collection?: string;
  api_key?: string;
  service_name?: string;
  warehouse?: string;
  file_path?: string;
  cloud_id?: string;
  organization?: string;
}

export interface ConnectDatabaseResponse {
  message?: string;
  success?: boolean;
  dbId?: string;
  session_id?: string;
}

/* ========== API ========== */

/** Append session_id to URL only when backend has provided one; no hardcoded default. */
function appendSessionId(url: string, sessionId?: string | null): string {
  const sid = sessionId != null && String(sessionId).trim() ? String(sessionId).trim() : null;
  if (sid == null) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}session_id=${encodeURIComponent(sid)}`;
}

export const quickInsightsApi = {
  async getDatabases(sessionId?: string | null): Promise<DatabasesResponse> {
    const url = appendSessionId(`${BASE}${API_PREFIX}/nlp-sql/databases`, sessionId);
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<{ databases?: Array<Record<string, unknown>>; session_id?: string }>(response);
    const list = Array.isArray(raw.databases) ? raw.databases : [];
    const databases = list.map((db) => ({
      dbId: (db.dbId ?? db.db_id) as string,
      dbType: (db.dbType ?? db.db_type) as string,
      displayName: (db.displayName ?? db.display_name ?? db.dbId ?? db.db_id) as string,
      status: (db.status) as string,
      session_id: db.session_id != null ? String(db.session_id) : undefined,
    }));
    return { databases, session_id: raw.session_id != null ? raw.session_id : undefined };
  },

  async getTables(dbId: string, sessionId?: string | null): Promise<TablesResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/databases/${encodeURIComponent(dbId)}/tables`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<{ tables?: string[] }>(response);
    return { tables: raw.tables ?? [] };
  },

  /** Modeling Studio: fetch tables for multiple databases at once */
  async getTablesMultiDb(dbIds: string[], sessionId?: string | null): Promise<TablesMultiDbResponse> {
    if (!dbIds || dbIds.length === 0) {
      return { databases: [] };
    }
    const idsParam = encodeURIComponent(dbIds.join(','));
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/databases/${idsParam}/tables`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<{
      databases?: Array<{ db_id?: string; dbId?: string; tables?: string[] }>;
      tables?: string[];
    }>(response);
    // Backend may return { tables: string[] } for a single DB; normalize to multi-db shape
    if (Array.isArray(raw.tables) && (!raw.databases || raw.databases.length === 0)) {
      const dbId = dbIds[0] ?? '';
      return { databases: [{ db_id: dbId, tables: raw.tables }] };
    }
    const list = raw.databases ?? [];
    const databases = list.map((d) => ({
      db_id: ((d.db_id ?? d.dbId) ?? '') as string,
      tables: Array.isArray(d.tables) ? d.tables : [],
    }));
    return { databases };
  },

  /** Modeling Studio: extract metadata for multiple databases (and optionally specific tables). */
  async extractMetadataMultiDb(
    params: { db_type: string; database_selections: Array<{ db_id: string; table_names?: string[] }> },
    sessionId?: string | null
  ): Promise<MetadataExtractResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/extract-metadata-multi-db`;
    const url = appendSessionId(baseUrl, sessionId);
    const body = {
      db_type: params.db_type,
      database_selections: params.database_selections.map(({ db_id, table_names }) =>
        table_names && table_names.length > 0 ? { db_id, table_names } : { db_id }
      ),
    };
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<Record<string, unknown>>(response);
    const tablesRaw = raw.tables as Array<Record<string, unknown>> | undefined;
    const tablesList = Array.isArray(tablesRaw) ? tablesRaw : [];
    const tables = tablesList.map((t: Record<string, unknown>) => {
      const cols = t.columns as Array<Record<string, unknown>> | undefined;
      const fks = t.foreign_keys as Array<Record<string, unknown>> | undefined;
      return {
        table_name: t.table_name as string,
        relationship_status: t.relationship_status as string | undefined,
        primary_key: (t.primary_key as string[]) ?? [],
        columns: Array.isArray(cols)
          ? cols.map((c: Record<string, unknown>) => ({
              name: c.name as string,
              data_type: c.data_type as string,
              nullable: c.nullable as boolean,
              description: (c.description as string | null | undefined) ?? null,
            }))
          : [],
        foreign_keys: Array.isArray(fks)
          ? fks.map((fk: Record<string, unknown>) => {
              const ref = fk.references as Record<string, unknown>;
              return {
                column: fk.column as string,
                references: {
                  table: (ref?.table as string) ?? '',
                  column: (ref?.column as string) ?? '',
                },
              };
            })
          : [],
      };
    });
    return {
      metadata_table_name: raw.metadata_table_name as string,
      db_type: raw.db_type as string,
      metadata_scope: raw.metadata_scope as string | undefined,
      tables_selected_by_user: raw.tables_selected_by_user as boolean | undefined,
      join_policy: raw.join_policy as MetadataExtractResponse['join_policy'],
      tables,
      status: raw.status as string,
      created_at: raw.created_at as string,
    };
  },

  async extractMetadataByDbId(dbId: string, sessionId?: string | null): Promise<MetadataExtractResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/extract-metadata-by-db-id?db_id=${encodeURIComponent(dbId)}`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: '',
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<Record<string, unknown>>(response);
    const tablesRaw = raw.tables as Array<Record<string, unknown>> | undefined;
    const tablesList = Array.isArray(tablesRaw) ? tablesRaw : [];
    const tables = tablesList.map((t: Record<string, unknown>) => {
      const cols = t.columns as Array<Record<string, unknown>> | undefined;
      const fks = t.foreign_keys as Array<Record<string, unknown>> | undefined;
      return {
        table_name: t.table_name as string,
        relationship_status: t.relationship_status as string | undefined,
        primary_key: t.primary_key as string[],
        columns: Array.isArray(cols)
          ? cols.map((c: Record<string, unknown>) => ({
              name: c.name as string,
              data_type: c.data_type as string,
              nullable: c.nullable as boolean,
              description: c.description as string | null | undefined,
            }))
          : [],
        foreign_keys: Array.isArray(fks)
          ? fks.map((fk: Record<string, unknown>) => {
              const ref = fk.references as Record<string, unknown>;
              return {
                column: fk.column as string,
                references: {
                  table: ref?.table as string,
                  column: ref?.column as string,
                },
              };
            })
          : [],
      };
    });
    return {
      metadata_table_name: raw.metadata_table_name as string,
      db_type: raw.db_type as string,
      metadata_scope: raw.metadata_scope as string | undefined,
      tables_selected_by_user: raw.tables_selected_by_user as boolean | undefined,
      join_policy: raw.join_policy as MetadataExtractResponse['join_policy'],
      tables,
      status: raw.status as string,
      created_at: raw.created_at as string,
    };
  },

  async nlpQueryByDbId(
    dbId: string,
    metadataTableName: string,
    question: string,
    sessionId?: string | null
  ): Promise<NlpToSqlResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/nlp-query-by-db-id?db_id=${encodeURIComponent(dbId)}&metadata_table_name=${encodeURIComponent(metadataTableName)}&question=${encodeURIComponent(question)}`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: '',
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<Record<string, unknown>>(response);
    const answer = typeof raw.answer === 'string' ? raw.answer : '';
    const xAxis = typeof raw.x_axis === 'string' ? raw.x_axis : null;
    const yAxis = typeof raw.y_axis === 'string' ? raw.y_axis : null;
    const outputType = typeof raw.output_type === 'string' ? raw.output_type : (typeof (raw.chart_type ?? raw.visualization_type ?? raw.chartType) === 'string' ? String(raw.chart_type ?? raw.visualization_type ?? raw.chartType) : '');
    const rawResults =
      raw.results ?? raw.data ?? raw.rows ?? raw.result ?? raw.query_result ?? raw.records;
    const results: Record<string, unknown>[] | undefined =
      Array.isArray(rawResults) && rawResults.length > 0
        ? (rawResults as Record<string, unknown>[])
        : undefined;
    return {
      status: typeof raw.status === 'string' ? raw.status : '',
      sql: typeof raw.sql === 'string' ? raw.sql : '',
      output_type: outputType,
      db_type: typeof raw.db_type === 'string' ? raw.db_type : '',
      answer,
      x_axis: xAxis,
      y_axis: yAxis,
      success: raw.status === 'success',
      results,
      query: typeof raw.sql === 'string' ? raw.sql : '',
    };
  },

  /**
   * Modeling Studio: POST nlp-sql/nlp-query-multi-db.
   * Runs NL-to-SQL over multiple databases; returns same shape as NlpToSqlResponse for UI compatibility.
   */
  async nlpQueryMultiDb(
    params: NlpQueryMultiDbRequest,
    sessionId?: string | null
  ): Promise<NlpToSqlResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/nlp-sql/nlp-query-multi-db`;
    const url = appendSessionId(baseUrl, sessionId);
    const body = {
      database_selections: params.database_selections,
      metadata_table_name: params.metadata_table_name,
      question: params.question,
      output_type: params.output_type ?? 'string',
    };
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<NlpQueryMultiDbRawResponse>(response);
    const status = typeof raw.status === 'string' ? raw.status : 'error';
    const answer = typeof raw.answer === 'string' ? raw.answer : '';
    const xAxis = typeof raw.x_axis === 'string' ? raw.x_axis : null;
    const yAxis = typeof raw.y_axis === 'string' ? raw.y_axis : null;
    const outputType = typeof raw.output_type === 'string' ? raw.output_type : 'string';
    const combinedData = Array.isArray(raw.combined_data) ? raw.combined_data : [];
    const results =
      combinedData.length > 0
        ? combinedData
        : (Array.isArray(raw.results) ? raw.results : []) as Record<string, unknown>[];
    return {
      status,
      sql: typeof raw.sql === 'string' ? raw.sql : '',
      output_type: outputType,
      db_type: '',
      answer,
      x_axis: xAxis,
      y_axis: yAxis,
      success: status === 'success',
      results,
      query: typeof raw.sql === 'string' ? raw.sql : '',
    };
  },

  /**
   * Modeling Studio: POST /metadata/columns with multiple databases.
   * Returns column metadata (column_name, description) per table.
   */
  async getMetadataColumnsMultiDb(
    databases: MetadataMultiDbDatabase[],
    sessionId?: string | null
  ): Promise<MetadataColumnsMultiDbItem[]> {
    const baseUrl = `${BASE}${API_PREFIX}/metadata/columns`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ databases }),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<unknown>(response);
    const arr = Array.isArray(raw) ? raw : [];
    return arr.map((item: Record<string, unknown>) => {
      const columns = item.columns as Array<Record<string, unknown>> | undefined;
      return {
        table_name: item.table_name as string,
        db_id: (item.db_id as string) ?? '',
        columns: Array.isArray(columns)
          ? columns.map((c: Record<string, unknown>) => ({
              column_name: (c.column_name as string) ?? '',
              description: (c.description as string) ?? '',
            }))
          : [],
      };
    });
  },

  async getMetadataColumns(dbId: string, tableNames: string | string[], sessionId?: string | null): Promise<MetadataColumnItem[]> {
    const names = Array.isArray(tableNames) ? tableNames.join(',') : tableNames;
    const baseUrl = `${BASE}${API_PREFIX}/metadata/columns?db_id=${encodeURIComponent(dbId)}&table_names=${encodeURIComponent(names)}`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<unknown>(response);
    const arr = Array.isArray(raw) ? raw : [];
    return arr.map((item: Record<string, unknown>) => {
      const columns = item.columns as Array<Record<string, unknown>> | undefined;
      return {
        table_name: item.table_name as string,
        columns: Array.isArray(columns)
          ? columns.map((c: Record<string, unknown>) => ({
              column_name: c.column_name as string,
              description: c.description as string,
            }))
          : ([] as MetadataColumnItem['columns']),
      };
    });
  },

  async updateColumnDescription(payload: UpdateColumnDescriptionPayload, sessionId?: string | null): Promise<UpdateColumnDescriptionResponse> {
    const baseUrl = `${BASE}${API_PREFIX}/metadata/column-description/single`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<Record<string, unknown>>(response);
    return {
      status: (raw.status as string) ?? '',
      message: (raw.message as string) ?? '',
      db_id: (raw.db_id as string) ?? '',
      table_name: (raw.table_name as string) ?? '',
      updated_columns: Array.isArray(raw.updated_columns) ? (raw.updated_columns as string[]) : [],
    };
  },

  /**
   * Modeling Studio: POST /metadata/sample-data/multiple with multiple databases.
   * Returns sample rows per table.
   */
  async getSampleDataMultiple(
    databases: MetadataMultiDbDatabase[],
    limit: number = 4,
    sessionId?: string | null
  ): Promise<SampleDataMultipleItem[]> {
    const baseUrl = `${BASE}${API_PREFIX}/metadata/sample-data/multiple`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ databases, limit }),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<unknown>(response);
    const arr = Array.isArray(raw) ? raw : [];
    return arr.map((item: Record<string, unknown>) => ({
      table_name: item.table_name as string,
      rows: (Array.isArray(item.rows) ? item.rows : []) as Record<string, unknown>[],
      row_count: typeof item.row_count === 'number' ? item.row_count : 0,
      db_id: (item.db_id as string) ?? '',
    }));
  },

  async getSampleData(payload: SampleDataRequest, sessionId?: string | null): Promise<SampleDataRow[]> {
    const tableNames = Array.isArray(payload.table_names) ? payload.table_names : [payload.table_names];
    const body: Record<string, unknown> = {
      db_id: payload.db_id,
      table_names: tableNames.length === 1 ? tableNames[0] : tableNames.join(','),
      limit: payload.limit ?? 4,
    };
    const baseUrl = `${BASE}${API_PREFIX}/metadata/sample-data`;
    const url = appendSessionId(baseUrl, sessionId);
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<unknown>(response);
    const list = Array.isArray(raw) ? raw : [];
    return list.map((item: Record<string, unknown>) => ({
      table_name: item.table_name as string,
      rows: item.rows as Record<string, unknown>[],
      row_count: item.row_count as number,
      db_id: item.db_id as string | null | undefined,
    }));
  },

  /**
   * Connect / register a database for Analytics (Data Source page).
   * Uses ETL POST /api/v1/database/connect. Returns session_id from backend; use it for subsequent getDatabases, getTables, nlp-query, etc.
   */
  async connectDatabase(payload: ConnectDatabaseRequest): Promise<ConnectDatabaseResponse> {
    const response = await fetch(`${BASE}${API_PREFIX}/database/connect`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    const raw = await parseJsonSafe<Record<string, unknown>>(response);
    return {
      message: (raw.message as string) ?? undefined,
      success: raw.success === true,
      dbId: (raw.dbId ?? raw.db_id) as string | undefined,
      session_id: (raw.session_id as string) ?? undefined,
    };
  },
};

export default quickInsightsApi;
