/**
 * Quick Insights API
 * Endpoints: /etl/api/v1/nlp-sql/*, /etl/api/v1/metadata/*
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
}

export interface DatabasesResponse {
  databases: Database[];
}

export interface TablesResponse {
  tables: string[];
}

export interface TableColumn {
  name: string;
  data_type: string;
  nullable: boolean;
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

export interface MetadataColumnItem {
  table_name: string;
  columns: Array<{
    column_name: string;
    description: string;
  }>;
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

/* ========== Parse NLP answer string to results array ========== */
function parseAnswerToResults(answer: string): Record<string, unknown>[] {
  if (!answer || typeof answer !== 'string') return [];
  const match = answer.match(/Found\s+\d+\s+results?:\s*(.+)/s);
  if (!match) return [];
  let rest = match[1].trim();
  const results: Record<string, unknown>[] = [];
  while (rest.length) {
    const open = rest.indexOf('{');
    if (open === -1) break;
    let depth = 0;
    let end = -1;
    for (let i = open; i < rest.length; i++) {
      if (rest[i] === '{') depth++;
      if (rest[i] === '}') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) break;
    const chunk = rest.slice(open, end + 1);
    rest = rest.slice(end + 1).replace(/^[\s,]+/, '');
    try {
      const jsonStr = chunk.replace(/'/g, '"');
      const obj = JSON.parse(jsonStr) as Record<string, unknown>;
      results.push(obj);
    } catch {
      // skip malformed object
    }
  }
  return results;
}

/* ========== API ========== */

export const quickInsightsApi = {
  async getDatabases(): Promise<DatabasesResponse> {
    const response = await fetch(`${BASE}${API_PREFIX}/nlp-sql/databases`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    return parseJsonSafe<DatabasesResponse>(response);
  },

  async getTables(dbId: string): Promise<TablesResponse> {
    const url = `${BASE}${API_PREFIX}/nlp-sql/databases/${encodeURIComponent(dbId)}/tables`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    return parseJsonSafe<TablesResponse>(response);
  },

  async extractMetadataByDbId(dbId: string): Promise<MetadataExtractResponse> {
    const url = `${BASE}${API_PREFIX}/nlp-sql/extract-metadata-by-db-id?db_id=${encodeURIComponent(dbId)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: '',
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    return parseJsonSafe<MetadataExtractResponse>(response);
  },

  async nlpQueryByDbId(
    dbId: string,
    metadataTableName: string,
    question: string
  ): Promise<NlpToSqlResponse> {
    const url = `${BASE}${API_PREFIX}/nlp-sql/nlp-query-by-db-id?db_id=${encodeURIComponent(dbId)}&metadata_table_name=${encodeURIComponent(metadataTableName)}&question=${encodeURIComponent(question)}`;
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
    const answer = (raw.answer as string) || '';
    const results = parseAnswerToResults(answer);
    const xAxis = (raw.x_axis as string) || null;
    const yAxis = (raw.y_axis as string) || null;
    return {
      status: (raw.status as string) || 'success',
      sql: (raw.sql as string) || '',
      output_type: (raw.output_type as string) || 'table',
      db_type: (raw.db_type as string) || 'postgresql',
      answer,
      x_axis: xAxis,
      y_axis: yAxis,
      success: raw.status === 'success',
      results: results.length > 0 ? results : undefined,
      query: raw.sql as string,
    };
  },

  async getMetadataColumns(dbId: string, tableNames: string | string[]): Promise<MetadataColumnItem[]> {
    const names = Array.isArray(tableNames) ? tableNames.join(',') : tableNames;
    const url = `${BASE}${API_PREFIX}/metadata/columns?db_id=${encodeURIComponent(dbId)}&table_names=${encodeURIComponent(names)}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}: ${response.statusText}`);
    }
    return parseJsonSafe<MetadataColumnItem[]>(response);
  },

  async updateColumnDescription(payload: UpdateColumnDescriptionPayload): Promise<UpdateColumnDescriptionResponse> {
    const response = await fetch(`${BASE}${API_PREFIX}/metadata/column-description/single`, {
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
    return parseJsonSafe<UpdateColumnDescriptionResponse>(response);
  },

  async getSampleData(payload: SampleDataRequest): Promise<SampleDataRow[]> {
    const tableNames = Array.isArray(payload.table_names) ? payload.table_names : [payload.table_names];
    const body = {
      db_id: payload.db_id,
      table_names: tableNames.length === 1 ? tableNames[0] : tableNames.join(','),
      limit: payload.limit ?? 4,
    };
    const response = await fetch(`${BASE}${API_PREFIX}/metadata/sample-data`, {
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
    return parseJsonSafe<SampleDataRow[]>(response);
  },
};

export default quickInsightsApi;
