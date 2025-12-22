/**
 * Analytics API
 * Integration with NLP query backend for database analytics
 *
 * Backend example (from curl):
 *   POST http://192.168.100.136:8000/nlp/query
 *   Body: {
 *     "question": "What is the average transaction value?",
 *     "database_config": {
 *       "db_type": "postgresql",
 *       "connection": {
 *         "host": "127.0.0.1",
 *         "port": 5432,
 *         "database": "ETL_db",
 *         "username": "postgres",
 *         "password": "Nags10@"
 *       },
 *       "table_name": "etl_analytics_data"
 *     }
 *   }
 */

export interface DatabaseConnection {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
}

export interface DatabaseConfig {
  db_type: string;
  connection: DatabaseConnection;
  table_name: string;
}

export interface AnalyticsQueryPayload {
  question: string;
  database_config: DatabaseConfig;
}

export interface AnalyticsQueryResponse {
  question: string;
  /**
   * Free-form answer from the analytics backend. This can be:
   * - A natural language sentence, OR
   * - A JSON/array-like string representing tabular data
   *   e.g. "[{'Product_Category': 'serum', 'transactions_count': 206}, ...]"
   */
  answer: string;
  sql: string;
  database: string;
  table: string;
  /**
   * Optional structured data field if the backend returns chart-ready data
   * separately from the textual answer.
   */
  chart_data?: Array<Record<string, unknown>>;
}

// ETL API Interfaces
export interface DatabaseSource {
  source_type: 'database';
  database_type: string;
  connection: DatabaseConnection;
  table_name: string;
}

export interface FileSource {
  source_type: 'file';
  file_type: string;
  file_path: string;
}

export interface ApiSource {
  source_type: 'api';
  api_type: string;
  url: string;
  method: string;
  auth_token: string;
}

export type ETLSource = DatabaseSource | FileSource | ApiSource;

export interface ETLTarget {
  target_type: 'database';
  database_type: string;
  connection: DatabaseConnection;
}

export interface ETLRunPayload {
  read_from: ETLSource[];
  store_into: ETLTarget;
}

export interface ETLStats {
  rows_extracted: number;
  rows_loaded: number;
  rows_removed: number;
  duplicates_removed: number;
  rows_with_nulls_removed: number;
}

export interface ETLConversion {
  date_fields_normalized: string[];
  numeric_fields_converted: boolean;
  text_standardized: boolean;
  conversion_failures: number;
}

export interface ETLTargetInfo {
  database: string;
  table: string;
  status: string;
}

export interface ETLRunResponse {
  success: boolean;
  message: string;
  stats: ETLStats;
  conversion: ETLConversion;
  target: ETLTargetInfo;
}

export interface AnalyticsApiConfig {
  /**
   * Full base URL of the analytics backend, e.g. "http://192.168.100.136:8000"
   * Defaults to the IP/port from the provided curl command.
   */
  baseUrl?: string;
}

const DEFAULT_BASE_URL = 'http://192.168.100.136:8000';

/**
 * Simple wrapper over fetch specifically for the analytics backend.
 * This intentionally does NOT use the shared apiClient because it targets
 * a different host/base path.
 */
export const analyticsApi = {
  /**
   * Query analytics using natural language question
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.136:8000/nlp/query' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: application/json' \
   *   -d '{
   *     "question": "What is the average transaction value?",
   *     "database_config": {
   *       "db_type": "postgresql",
   *       "connection": {
   *         "host": "127.0.0.1",
   *         "port": 5432,
   *         "database": "ETL_db",
   *         "username": "postgres",
   *         "password": "Nags10@"
   *       },
   *       "table_name": "etl_analytics_data"
   *     }
   *   }'
   */
  async query(
    payload: AnalyticsQueryPayload,
    config?: AnalyticsApiConfig
  ): Promise<AnalyticsQueryResponse> {
    const baseUrl = config?.baseUrl ?? DEFAULT_BASE_URL;
    const url = `${baseUrl}/nlp/query`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Analytics query failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as AnalyticsQueryResponse;
    }

    throw new Error('Analytics API returned non-JSON response');
  },

  /**
   * Run ETL process
   *
   * Mirrors:
   * curl -X 'POST' \
   *   'http://192.168.100.136:8000/etl/run' \
   *   -H 'accept: application/json' \
   *   -H 'Content-Type: application/json' \
   *   -d '{
   *     "read_from": [...],
   *     "store_into": {...}
   *   }'
   */
  async runETL(
    payload: ETLRunPayload,
    config?: AnalyticsApiConfig
  ): Promise<ETLRunResponse> {
    const baseUrl = config?.baseUrl ?? DEFAULT_BASE_URL;
    const url = `${baseUrl}/etl/run`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `ETL run failed: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as ETLRunResponse;
    }

    throw new Error('ETL API returned non-JSON response');
  },
};

export default analyticsApi;

