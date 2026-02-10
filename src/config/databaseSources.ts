/**
 * Database source configurations for the Data Source / Choose Data Source UI.
 * 21 databases with their connection fields. Connection Name is excluded per design.
 */

import { Database, Cloud, FileUp, Leaf, Zap, Search, Activity, Clock } from 'lucide-react';

export type FieldType = 'text' | 'password' | 'number' | 'textarea' | 'checkbox';

export interface FieldConfig {
  key: string;
  label: string;
  placeholder: string;
  type: FieldType;
  required?: boolean;
  defaultValue?: string;
}

export interface DatabaseSourceConfig {
  id: string;
  name: string;
  type: string;
  icon: typeof Database;
  color: string;
  description: string;
  popular: boolean;
  defaultPort: string;
  fields: FieldConfig[];
}

const inputClass =
  'w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E9F0] rounded-xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0052FF] focus:border-transparent';

export const getInputClassName = () => inputClass;

export const DATABASE_SOURCES: DatabaseSourceConfig[] = [
  // === RELATIONAL ===
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    type: 'SQL Database',
    icon: Database,
    color: '#0052FF',
    description: 'Open-source relational database',
    popular: true,
    defaultPort: '5432',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost or IP address', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '5432', type: 'number', required: true, defaultValue: '5432' },
      { key: 'database', label: 'Database Name', placeholder: 'database_name', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    type: 'SQL Database',
    icon: Database,
    color: '#F59E0B',
    description: "World's most popular database",
    popular: true,
    defaultPort: '3306',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost or IP address', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '3306', type: 'number', required: true, defaultValue: '3306' },
      { key: 'database', label: 'Database Name', placeholder: 'database_name', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'mariadb',
    name: 'MariaDB',
    type: 'SQL Database',
    icon: Database,
    color: '#C0765A',
    description: 'Community-developed MySQL fork',
    popular: false,
    defaultPort: '3306',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '3306', type: 'number', required: true, defaultValue: '3306' },
      { key: 'database', label: 'Database Name', placeholder: 'database_name', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'oracle',
    name: 'Oracle Database',
    type: 'SQL Database',
    icon: Database,
    color: '#F80000',
    description: 'Enterprise-grade relational database',
    popular: false,
    defaultPort: '1521',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '1521', type: 'number', required: true, defaultValue: '1521' },
      { key: 'service_name', label: 'Service Name', placeholder: 'ORCL', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'sqlserver',
    name: 'SQL Server',
    type: 'SQL Database',
    icon: Database,
    color: '#CC2927',
    description: 'Microsoft relational database system',
    popular: false,
    defaultPort: '1433',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '1433', type: 'number', required: true, defaultValue: '1433' },
      { key: 'database', label: 'Database Name', placeholder: 'database_name', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    type: 'SQL Database',
    icon: Database,
    color: '#003B57',
    description: 'Lightweight embedded database',
    popular: false,
    defaultPort: 'N/A',
    fields: [
      { key: 'file_path', label: 'Database File Path', placeholder: 'path/to/database.sqlite', type: 'text', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === NOSQL ===
  {
    id: 'mongodb',
    name: 'MongoDB',
    type: 'NoSQL Database',
    icon: Leaf,
    color: '#10B981',
    description: 'Document-oriented NoSQL database',
    popular: true,
    defaultPort: '27017',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '27017', type: 'number', required: true, defaultValue: '27017' },
      { key: 'database', label: 'Database Name', placeholder: 'my_database', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: false },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: false },
      { key: 'connection_string', label: 'Connection String (optional)', placeholder: 'mongodb://...', type: 'text', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'cassandra',
    name: 'Apache Cassandra',
    type: 'NoSQL Database',
    icon: Database,
    color: '#1287B1',
    description: 'Distributed wide-column NoSQL database',
    popular: false,
    defaultPort: '9042',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '9042', type: 'number', required: true, defaultValue: '9042' },
      { key: 'keyspace', label: 'Keyspace', placeholder: 'my_keyspace', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: false },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: false },
      { key: 'datacenter', label: 'Datacenter', placeholder: 'datacenter1', type: 'text', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'couchdb',
    name: 'CouchDB',
    type: 'NoSQL Database',
    icon: Database,
    color: '#E42528',
    description: 'Document-oriented NoSQL database',
    popular: false,
    defaultPort: '5984',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '5984', type: 'number', required: true, defaultValue: '5984' },
      { key: 'database', label: 'Database Name', placeholder: 'my_database', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: false },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'dynamodb',
    name: 'Amazon DynamoDB',
    type: 'NoSQL Database',
    icon: Cloud,
    color: '#4053D6',
    description: 'AWS managed NoSQL database',
    popular: false,
    defaultPort: '443',
    fields: [
      { key: 'region', label: 'Region', placeholder: 'ap-south-1', type: 'text', required: true },
      { key: 'access_key_id', label: 'Access Key ID', placeholder: 'AKIA...', type: 'text', required: true },
      { key: 'secret_access_key', label: 'Secret Access Key', placeholder: '••••••••', type: 'password', required: true },
      { key: 'endpoint_url', label: 'Endpoint URL (optional)', placeholder: 'https://dynamodb.region.amazonaws.com', type: 'text', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'firebase',
    name: 'Firebase Firestore',
    type: 'NoSQL Database',
    icon: Cloud,
    color: '#FFCA28',
    description: 'Cloud-hosted NoSQL database',
    popular: false,
    defaultPort: 'N/A',
    fields: [
      { key: 'project_id', label: 'Project ID', placeholder: 'my-project-id', type: 'text', required: true },
      { key: 'credentials_json', label: 'Credentials JSON / API Key', placeholder: 'Paste JSON or API key', type: 'textarea', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'arangodb',
    name: 'ArangoDB',
    type: 'NoSQL Database',
    icon: Database,
    color: '#DDE072',
    description: 'Multi-model NoSQL database',
    popular: false,
    defaultPort: '8529',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '8529', type: 'number', required: true, defaultValue: '8529' },
      { key: 'database', label: 'Database Name', placeholder: '_system', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'root', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === CACHE ===
  {
    id: 'redis',
    name: 'Redis',
    type: 'Cache',
    icon: Zap,
    color: '#DC382D',
    description: 'In-memory data structure store',
    popular: false,
    defaultPort: '6379',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '6379', type: 'number', required: true, defaultValue: '6379' },
      { key: 'username', label: 'Username (optional)', placeholder: 'default', type: 'text', required: false },
      { key: 'password', label: 'Password (optional)', placeholder: '••••••••', type: 'password', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'memcached',
    name: 'Memcached',
    type: 'Cache',
    icon: Zap,
    color: '#000000',
    description: 'High-performance distributed memory cache',
    popular: false,
    defaultPort: '11211',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '11211', type: 'number', required: true, defaultValue: '11211' },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === SEARCH ===
  {
    id: 'elasticsearch',
    name: 'Elasticsearch',
    type: 'Search',
    icon: Search,
    color: '#005571',
    description: 'Distributed search and analytics engine',
    popular: false,
    defaultPort: '9200',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '9200', type: 'number', required: true, defaultValue: '9200' },
      { key: 'index', label: 'Index (optional)', placeholder: 'my_index', type: 'text', required: false },
      { key: 'username', label: 'Username (optional)', placeholder: 'elastic', type: 'text', required: false },
      { key: 'password', label: 'Password (optional)', placeholder: '••••••••', type: 'password', required: false },
      { key: 'api_key', label: 'API Key (optional)', placeholder: 'Use API key for authentication', type: 'password', required: false },
      { key: 'cloud_id', label: 'Cloud ID (optional)', placeholder: 'Elastic Cloud deployment ID', type: 'text', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'solr',
    name: 'Apache Solr',
    type: 'Search',
    icon: Search,
    color: '#D9411E',
    description: 'Enterprise search platform',
    popular: false,
    defaultPort: '8983',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '8983', type: 'number', required: true, defaultValue: '8983' },
      { key: 'collection', label: 'Collection', placeholder: 'my_collection', type: 'text', required: true },
      { key: 'username', label: 'Username (optional)', placeholder: 'username', type: 'text', required: false },
      { key: 'password', label: 'Password (optional)', placeholder: '••••••••', type: 'password', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === GRAPH ===
  {
    id: 'neo4j',
    name: 'Neo4j',
    type: 'Graph Database',
    icon: Activity,
    color: '#008CC1',
    description: 'Graph database management system',
    popular: false,
    defaultPort: '7687',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '7687', type: 'number', required: true, defaultValue: '7687' },
      { key: 'database', label: 'Database Name (optional)', placeholder: 'neo4j', type: 'text', required: false },
      { key: 'username', label: 'Username', placeholder: 'neo4j', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === TIME-SERIES ===
  {
    id: 'influxdb',
    name: 'InfluxDB',
    type: 'Time-Series',
    icon: Clock,
    color: '#22ADF6',
    description: 'Time-series database',
    popular: false,
    defaultPort: '8086',
    fields: [
      { key: 'host', label: 'URL', placeholder: 'http://localhost:8086', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '8086', type: 'number', required: true, defaultValue: '8086' },
      { key: 'organization', label: 'Organization', placeholder: 'my_org', type: 'text', required: true },
      { key: 'bucket', label: 'Bucket', placeholder: 'my_bucket', type: 'text', required: true },
      { key: 'token', label: 'Token / API Key', placeholder: 'InfluxDB API token', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'timescaledb',
    name: 'TimescaleDB',
    type: 'Time-Series',
    icon: Clock,
    color: '#FDB515',
    description: 'PostgreSQL extension for time-series',
    popular: false,
    defaultPort: '5432',
    fields: [
      { key: 'host', label: 'Host', placeholder: 'localhost', type: 'text', required: true },
      { key: 'port', label: 'Port', placeholder: '5432', type: 'number', required: true, defaultValue: '5432' },
      { key: 'database', label: 'Database Name', placeholder: 'database_name', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  // === CLOUD WAREHOUSES ===
  {
    id: 'snowflake',
    name: 'Snowflake',
    type: 'Cloud Warehouse',
    icon: Cloud,
    color: '#8B5CF6',
    description: 'Cloud data warehouse platform',
    popular: true,
    defaultPort: '443',
    fields: [
      { key: 'account', label: 'Account Identifier', placeholder: 'orgname-account', type: 'text', required: true },
      { key: 'username', label: 'Username', placeholder: 'username', type: 'text', required: true },
      { key: 'password', label: 'Password', placeholder: '••••••••', type: 'password', required: true },
      { key: 'warehouse', label: 'Warehouse (optional)', placeholder: 'COMPUTE_WH', type: 'text', required: false },
      { key: 'database', label: 'Database (optional)', placeholder: 'MY_DB', type: 'text', required: false },
      { key: 'role', label: 'Role (optional)', placeholder: 'ACCOUNTADMIN', type: 'text', required: false },
      { key: 'api_key', label: 'API Key (optional)', placeholder: 'Key pair auth', type: 'password', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
  {
    id: 'bigquery',
    name: 'Google BigQuery',
    type: 'Cloud Warehouse',
    icon: Cloud,
    color: '#EF4444',
    description: 'Google Cloud analytics warehouse',
    popular: true,
    defaultPort: 'N/A',
    fields: [
      { key: 'project_id', label: 'Project ID', placeholder: 'my-project-id', type: 'text', required: true },
      { key: 'credentials_json', label: 'Credentials JSON / API Key', placeholder: 'Paste service account JSON or API key', type: 'textarea', required: true },
      { key: 'dataset', label: 'Dataset (optional)', placeholder: 'my_dataset', type: 'text', required: false },
      { key: 'location', label: 'Location (optional)', placeholder: 'US', type: 'text', required: false },
      { key: 'ssl', label: 'Use SSL/TLS connection', placeholder: '', type: 'checkbox', required: false },
    ],
  },
];

// CSV/File upload is separate from DBs
export const FILE_UPLOAD_SOURCE = {
  id: 'csv',
  name: 'CSV / Excel Upload',
  type: 'File Upload',
  icon: FileUp,
  color: '#6B7280',
  description: 'Upload CSV, Excel, or JSON files',
  popular: true,
};
