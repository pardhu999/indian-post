/**
 * Analytics + ETL API
 * Integration with Analytics backend for NLP-SQL queries
 */

import { BASE_API_URL } from '../config/constants';

/* =========================
   Base URL Handling
   ========================= */

async function getBaseUrl(): Promise<string> {
  return BASE_API_URL;
}

/* =========================
   Common Helper
   ========================= */

async function parseJsonSafe<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await response.json()) as T;
  }
  return {} as T;
}

/* =========================
   API Types
   ========================= */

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
  references: {
    table: string;
    column: string;
  };
}

export interface TableMetadata {
  table_name: string;
  primary_key: string[];
  columns: TableColumn[];
  foreign_keys: ForeignKey[];
}

export interface MetadataExtractResponse {
  metadata_table_name: string;
  db_type: string;
  tables: TableMetadata[];
  status: string;
  created_at: string;
}

export interface NlpToSqlRequest {
  db_type: string;
  table_name: string;
  metadata_table_name: string;
  question: string;
  host?: string;
  port?: number | string;
  database_name?: string;
  username?: string;
  password?: string;
  ssl?: boolean | string;
  output_type?: string;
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
  results?: any[];
  error?: string;
}

/* =========================
   API Wrapper
   ========================= */

export const analyticsApi = {
  /* ---------- Get Databases ---------- */
  async getDatabases(): Promise<DatabasesResponse> {
    const baseUrl = await getBaseUrl();
    const response = await fetch(`${baseUrl}/etl/api/v1/nlp-sql/databases`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }

    return parseJsonSafe<DatabasesResponse>(response);
  },

  /* ---------- Get Tables ---------- */
  async getTables(dbId: string): Promise<TablesResponse> {
    const baseUrl = await getBaseUrl();
    const response = await fetch(`${baseUrl}/etl/api/v1/nlp-sql/databases/${dbId}/tables`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }

    return parseJsonSafe<TablesResponse>(response);
  },

  /* ---------- Extract Metadata ---------- */
  async extractMetadata(dbId: string, tableNames: string[]): Promise<MetadataExtractResponse> {
    const baseUrl = await getBaseUrl();
    const tableNamesParam = tableNames.join(',');
    const response = await fetch(`${baseUrl}/etl/api/v1/nlp-sql/extract-metadata-by-db-id?db_id=${dbId}&table_name=${encodeURIComponent(tableNamesParam)}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: '',
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }

    return parseJsonSafe<MetadataExtractResponse>(response);
  },

  /* ---------- NLP to SQL Query ---------- */
  async nlpToSqlQuery(dbId: string, tableNames: string[], metadataTableName: string, question: string): Promise<NlpToSqlResponse> {
    const baseUrl = await getBaseUrl();
    const tableNamesParam = tableNames.join(',');
    const questionParam = encodeURIComponent(question);
    
    const response = await fetch(`${baseUrl}/etl/api/v1/nlp-sql/nlp-query-by-db-id?db_id=${dbId}&table_name=${encodeURIComponent(tableNamesParam)}&metadata_table_name=${metadataTableName}&question=${questionParam}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: '',
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }

    const raw = await parseJsonSafe<any>(response);

    // Helper to parse results from answer string
    const parseResultsFromAnswer = (answer?: string): any[] => {
      if (!answer) return [];
      try {
        // Extract numeric result from "Found X results: Y" format
        const match = answer.match(/Found \d+ results?: (.+)/);
        if (match) {
          const resultValue = match[1].trim();
          const numValue = parseFloat(resultValue);
          if (!isNaN(numValue)) {
            return [{ total_employees: numValue }];
          }
        }
        return [];
      } catch (err) {
        return [];
      }
    };

    const normalized: NlpToSqlResponse = {
      status: raw.status || 'success',
      sql: raw.sql || '',
      output_type: raw.output_type || 'table',
      db_type: raw.db_type || 'postgresql',
      answer: raw.answer || '',
      x_axis: raw.x_axis || null,
      y_axis: raw.y_axis || null,
      success: raw.status === 'success',
      results: parseResultsFromAnswer(raw.answer),
      query: raw.sql,
    };

    return normalized;
  },
};

export default analyticsApi;