/**
 * Analytics + ETL API
 * Integration with Analytics backend for metadata extraction
 */

import { getETLUrl, SERVICE_URLS } from '../config/serviceUrls';

/* =========================
   Base URL Handling
   ========================= */

async function getBaseUrl(): Promise<string> {
  if (SERVICE_URLS.ETL) {
    return SERVICE_URLS.ETL;
  }

  const etlUrl = await getETLUrl();
  if (!etlUrl) {
    throw new Error('ETL service URL not found from gateway');
  }

  return etlUrl;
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
   Metadata Types
   ========================= */

export interface MetadataExtractRequest {
  // Core required fields
  db_type: string;
  table_name: string;
  
  // Connection fields - optional depending on db_type
  host?: string;
  port?: number | string;
  database_name?: string;
  username?: string;
  password?: string;
  
  // Database-specific optional fields
  connection_string?: string;
  ssl?: boolean | string;
  encrypt?: boolean | string;
  encrypted?: boolean | string;
  auth_source?: string;
  replica_set?: string;
  region?: string;
  access_key_id?: string;
  secret_access_key?: string;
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
  schema?: string;
  credentials_json?: string;
  core?: string;
  collection?: string;
  base_url?: string;
  protocol?: string;
  cloud_id?: string;
  api_key?: string;
  scheme?: string;
  connection_url?: string;
  srv?: boolean | string;
}

export interface MetadataExtractResponse {
  metadata_table_name: string;
  status: string;
  created_at?: string | null;
  db_type?: string;
  metadata?: Array<{
    name: string;
    data_type: string;
    nullable: boolean;
  }>;
}

/* =========================
   NLP to SQL Types
   ========================= */

export interface NlpToSqlRequest {
  // Core required fields
  db_type: string;
  table_name: string;
  metadata_table_name: string;
  question: string;
  
  // Connection fields - optional depending on db_type
  host?: string;
  port?: number | string;
  database_name?: string;
  username?: string;
  password?: string;
  
  // Database-specific optional fields
  connection_string?: string;
  ssl?: boolean | string;
  encrypt?: boolean | string;
  encrypted?: boolean | string;
  auth_source?: string;
  replica_set?: string;
  region?: string;
  access_key_id?: string;
  secret_access_key?: string;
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
  schema?: string;
  credentials_json?: string;
  core?: string;
  collection?: string;
  base_url?: string;
  protocol?: string;
  cloud_id?: string;
  api_key?: string;
  scheme?: string;
  connection_url?: string;
  srv?: boolean | string;
  
  // Output options
  output_type?: string;
}

export interface NlpToSqlResponse {
  success?: boolean;
  status?: string;
  message?: string;
  query?: string;  // SQL query from API
  sql?: string;    // Some responses use `sql`
  sql_query?: string;  // Legacy field name
  results?: any[];
  answer?: string;
  error?: string;
  output_type?: string;
  x_axis?: string;
  y_axis?: string;
  db_type?: string;
}

/* =========================
   API Wrapper
   ========================= */

export const analyticsApi = {
  /* ---------- Metadata Extract ---------- */

  async extractMetadata(
    payload: MetadataExtractRequest
  ): Promise<MetadataExtractResponse> {
    // Normalize payload to match backend expectations:
    // - port: must be string (e.g., "5432")
    // - boolean fields: must be string (e.g., "false", "true") or boolean
    // - Optional fields: pass through as-is
    const normalizedPayload: Record<string, any> = {};
    
    // Process all fields from payload
    for (const [key, value] of Object.entries(payload)) {
      if (value === null || value === undefined) {
        continue; // Skip null/undefined values
      }
      
      // Special handling for specific fields
      if (key === 'port') {
        normalizedPayload[key] = typeof value === 'number' ? String(value) : value;
      } else if (key === 'ssl' || key === 'encrypt' || key === 'encrypted' || key === 'srv') {
        // Convert boolean to string for these boolean fields
        if (typeof value === 'boolean') {
          normalizedPayload[key] = value ? 'true' : 'false';
        } else {
          normalizedPayload[key] = value;
        }
      } else {
        // Pass through all other fields as-is
        normalizedPayload[key] = value;
      }
    }

    const baseUrl = await getBaseUrl();
    const response = await fetch(`${baseUrl}/metadata/extract`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(normalizedPayload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }

    return parseJsonSafe<MetadataExtractResponse>(response);
  },

  /* ---------- NLP to SQL ---------- */

  async nlpToSqlQuery(
    payload: NlpToSqlRequest
  ): Promise<NlpToSqlResponse> {
    // Normalize payload to match backend expectations:
    // - port: must be string (e.g., "5432")
    // - boolean fields: must be string (e.g., "false", "true") or boolean
    // - Optional fields: pass through as-is
    const normalizedPayload: Record<string, any> = {};
    
    // Process all fields from payload
    for (const [key, value] of Object.entries(payload)) {
      if (value === null || value === undefined) {
        continue; // Skip null/undefined values
      }
      
      // Special handling for specific fields
      if (key === 'port') {
        normalizedPayload[key] = typeof value === 'number' ? String(value) : value;
      } else if (key === 'ssl' || key === 'encrypt' || key === 'encrypted' || key === 'srv') {
        // Convert boolean to string for these boolean fields
        if (typeof value === 'boolean') {
          normalizedPayload[key] = value ? 'true' : 'false';
        } else {
          normalizedPayload[key] = value;
        }
      } else {
        // Pass through all other fields as-is
        normalizedPayload[key] = value;
      }
    }

    const baseUrl = await getBaseUrl();
    const response = await fetch(`${baseUrl}/api/v1/query/nlp-to-sql`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(normalizedPayload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}: ${response.statusText}`);
    }
    // Parse raw JSON then normalize fields for UI
    const raw = await parseJsonSafe<any>(response);

    // Helper to parse results embedded in an answer string (e.g. "Found 3 results: {...}, {...}")
    const parseResultsFromAnswer = (answer?: string): any[] => {
      if (!answer) return [];
      try {
        const resultsPattern = /\{([^}]+)\}/g;
        const matches = answer.matchAll(resultsPattern);
        const results: any[] = [];
        for (const match of matches) {
          const dictStr = `{${match[1]}}`;
          try {
            const jsonStr = dictStr
              .replace(/'/g, '"')
              .replace(/Decimal\(['"]?([^'\")]+)['\"]?\)/g, '$1');
            const parsed = JSON.parse(jsonStr);
            results.push(parsed);
          } catch (e) {
            const obj: Record<string, any> = {};
            const pairs = match[1].split(',').map((s: string) => s.trim());
            for (const pair of pairs) {
              const colonIndex = pair.indexOf(':');
              if (colonIndex > 0) {
                let key = pair.substring(0, colonIndex).trim().replace(/['"]/g, '');
                let value = pair.substring(colonIndex + 1).trim();
                key = key.replace(/^['"]|['"]$/g, '');
                if (value.startsWith("'") && value.endsWith("'")) {
                  obj[key] = value.slice(1, -1);
                } else if (value.startsWith('"') && value.endsWith('"')) {
                  obj[key] = value.slice(1, -1);
                } else if (value.includes('Decimal(')) {
                  const decimalMatch = value.match(/Decimal\(['"]?([^'\")]+)['\"]?\)/);
                  if (decimalMatch) obj[key] = parseFloat(decimalMatch[1]);
                  else obj[key] = parseFloat(value) || value;
                } else {
                  const numValue = parseFloat(value);
                  obj[key] = isNaN(numValue) ? value : numValue;
                }
              }
            }
            if (Object.keys(obj).length > 0) results.push(obj);
          }
        }
        return results;
      } catch (err) {
        return [];
      }
    };

    const normalized: NlpToSqlResponse = {
      success: raw.success ?? (raw.status === 'success'),
      status: raw.status || undefined,
      message: raw.message || raw.error || undefined,
      query: raw.query || raw.sql || raw.sql_query || undefined,
      sql: raw.sql || raw.query || raw.sql_query || undefined,
      sql_query: raw.sql_query || raw.sql || raw.query || undefined,
      results: raw.results || raw.chart_data || parseResultsFromAnswer(raw.answer || raw.message),
      answer: raw.answer || raw.message || undefined,
      error: raw.error || undefined,
      output_type: raw.output_type || raw.outputType || undefined,
      x_axis: raw.x_axis || raw.xAxis || undefined,
      y_axis: raw.y_axis || raw.yAxis || undefined,
      db_type: raw.db_type || undefined,
    };

    return normalized;
  },
};

export default analyticsApi;