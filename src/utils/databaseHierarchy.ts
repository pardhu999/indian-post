// Database hierarchy utility functions

export interface HierarchyNode {
  id: string;
  name: string;
  type: 'server' | 'database' | 'schema' | 'table' | 'view' | 'collection' | 'keyspace' | 'index' | 'measurement' | 'bucket' | 'dataset' | 'node' | 'relationship' | 'function' | 'procedure' | 'trigger';
  children?: HierarchyNode[];
  metadata?: {
    rowCount?: number;
    size?: string;
    lastUpdated?: string;
    columns?: any[];
  };
}

// Generate hierarchy based on database type
export const generateDatabaseHierarchy = (dbTypeId: string, connectionName: string): HierarchyNode => {
  switch (dbTypeId) {
    case 'postgresql':
      return generatePostgreSQLHierarchy(connectionName);
    case 'mysql':
    case 'mariadb':
      return generateMySQLHierarchy(connectionName);
    case 'oracle':
      return generateOracleHierarchy(connectionName);
    case 'sqlserver':
      return generateSQLServerHierarchy(connectionName);
    case 'sqlite':
      return generateSQLiteHierarchy(connectionName);
    case 'mongodb':
      return generateMongoDBHierarchy(connectionName);
    case 'cassandra':
      return generateCassandraHierarchy(connectionName);
    case 'redis':
      return generateRedisHierarchy(connectionName);
    case 'elasticsearch':
    case 'solr':
      return generateElasticsearchHierarchy(connectionName);
    case 'neo4j':
      return generateNeo4jHierarchy(connectionName);
    case 'influxdb':
      return generateInfluxDBHierarchy(connectionName);
    case 'timescaledb':
      return generateTimescaleDBHierarchy(connectionName);
    case 'snowflake':
      return generateSnowflakeHierarchy(connectionName);
    case 'bigquery':
      return generateBigQueryHierarchy(connectionName);
    case 'dynamodb':
      return generateDynamoDBHierarchy(connectionName);
    case 'firebase':
      return generateFirebaseHierarchy(connectionName);
    case 'couchdb':
      return generateCouchDBHierarchy(connectionName);
    case 'arangodb':
      return generateArangoDBHierarchy(connectionName);
    case 'memcached':
      return generateMemcachedHierarchy(connectionName);
    default:
      return generateDefaultHierarchy(connectionName);
  }
};

// PostgreSQL: Server → Database → Schema → Tables/Views/Functions
const generatePostgreSQLHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'PostgreSQL 16',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'company_db',
        type: 'database',
        children: [
          {
            id: 'schema-public',
            name: 'public',
            type: 'schema',
            children: [
              {
                id: 'table-employees',
                name: 'employees',
                type: 'table',
                metadata: {
                  rowCount: 15847,
                  size: '2.4 MB',
                  lastUpdated: '2 hours ago',
                },
              },
              {
                id: 'table-departments',
                name: 'departments',
                type: 'table',
                metadata: {
                  rowCount: 245,
                  size: '45 KB',
                  lastUpdated: '1 day ago',
                },
              },
              {
                id: 'view-active-employees',
                name: 'active_employees',
                type: 'view',
                metadata: {
                  rowCount: 14532,
                  lastUpdated: '2 hours ago',
                },
              },
            ],
          },
          {
            id: 'schema-hr',
            name: 'hr',
            type: 'schema',
            children: [
              {
                id: 'table-payroll',
                name: 'payroll',
                type: 'table',
                metadata: {
                  rowCount: 89234,
                  size: '12.1 MB',
                  lastUpdated: '10 minutes ago',
                },
              },
              {
                id: 'table-attendance',
                name: 'attendance',
                type: 'table',
                metadata: {
                  rowCount: 125789,
                  size: '18.3 MB',
                  lastUpdated: '5 minutes ago',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'db-sales',
        name: 'sales_db',
        type: 'database',
        children: [
          {
            id: 'schema-public-sales',
            name: 'public',
            type: 'schema',
            children: [
              {
                id: 'table-orders',
                name: 'orders',
                type: 'table',
                metadata: {
                  rowCount: 45621,
                  size: '8.7 MB',
                  lastUpdated: '15 minutes ago',
                },
              },
              {
                id: 'table-customers',
                name: 'customers',
                type: 'table',
                metadata: {
                  rowCount: 12456,
                  size: '3.2 MB',
                  lastUpdated: '1 hour ago',
                },
              },
            ],
          },
          {
            id: 'schema-regional',
            name: 'regional',
            type: 'schema',
            children: [
              {
                id: 'table-zones',
                name: 'zones',
                type: 'table',
                metadata: {
                  rowCount: 56,
                  size: '12 KB',
                  lastUpdated: '3 days ago',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'db-analytics',
        name: 'analytics_db',
        type: 'database',
        children: [
          {
            id: 'schema-reports',
            name: 'reports',
            type: 'schema',
            children: [
              {
                id: 'table-mail-tracking',
                name: 'mail_tracking',
                type: 'table',
                metadata: {
                  rowCount: 125789,
                  size: '18.3 MB',
                  lastUpdated: '5 minutes ago',
                },
              },
            ],
          },
          {
            id: 'schema-dashboards',
            name: 'dashboards',
            type: 'schema',
            children: [
              {
                id: 'view-performance',
                name: 'performance_metrics',
                type: 'view',
                metadata: {
                  rowCount: 1234,
                  lastUpdated: '1 hour ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// MySQL/MariaDB: Server → Database → Tables/Views (no schema layer)
const generateMySQLHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'MySQL 8.0',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'company_db',
        type: 'database',
        children: [
          {
            id: 'table-employees',
            name: 'employees',
            type: 'table',
            metadata: {
              rowCount: 15847,
              size: '2.4 MB',
              lastUpdated: '2 hours ago',
            },
          },
          {
            id: 'table-departments',
            name: 'departments',
            type: 'table',
            metadata: {
              rowCount: 245,
              size: '45 KB',
              lastUpdated: '1 day ago',
            },
          },
          {
            id: 'view-active-employees',
            name: 'active_employees',
            type: 'view',
          },
          {
            id: 'proc-calculate-bonus',
            name: 'calculate_bonus',
            type: 'procedure',
          },
        ],
      },
      {
        id: 'db-sales',
        name: 'sales_db',
        type: 'database',
        children: [
          {
            id: 'table-customers',
            name: 'customers',
            type: 'table',
            metadata: {
              rowCount: 12456,
              size: '3.2 MB',
              lastUpdated: '1 hour ago',
            },
          },
          {
            id: 'table-orders',
            name: 'orders',
            type: 'table',
            metadata: {
              rowCount: 45621,
              size: '8.7 MB',
              lastUpdated: '15 minutes ago',
            },
          },
        ],
      },
      {
        id: 'db-analytics',
        name: 'analytics_db',
        type: 'database',
        children: [
          {
            id: 'table-reports',
            name: 'reports',
            type: 'table',
            metadata: {
              rowCount: 8934,
              size: '1.8 MB',
              lastUpdated: '30 minutes ago',
            },
          },
          {
            id: 'table-logs',
            name: 'logs',
            type: 'table',
            metadata: {
              rowCount: 234567,
              size: '45 MB',
              lastUpdated: '1 minute ago',
            },
          },
        ],
      },
    ],
  };
};

// Oracle: Server → Instance → Database → Schema (User) → Tables
const generateOracleHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'Oracle 21c',
    type: 'server',
    children: [
      {
        id: 'db-orcl',
        name: 'ORCL',
        type: 'database',
        children: [
          {
            id: 'schema-hr',
            name: 'HR',
            type: 'schema',
            children: [
              {
                id: 'table-employees',
                name: 'EMPLOYEES',
                type: 'table',
                metadata: {
                  rowCount: 15847,
                  size: '2.4 MB',
                  lastUpdated: '2 hours ago',
                },
              },
              {
                id: 'table-departments',
                name: 'DEPARTMENTS',
                type: 'table',
                metadata: {
                  rowCount: 245,
                  size: '45 KB',
                  lastUpdated: '1 day ago',
                },
              },
            ],
          },
          {
            id: 'schema-sales',
            name: 'SALES',
            type: 'schema',
            children: [
              {
                id: 'table-customers',
                name: 'CUSTOMERS',
                type: 'table',
                metadata: {
                  rowCount: 12456,
                  size: '3.2 MB',
                  lastUpdated: '1 hour ago',
                },
              },
              {
                id: 'table-orders',
                name: 'ORDERS',
                type: 'table',
                metadata: {
                  rowCount: 45621,
                  size: '8.7 MB',
                  lastUpdated: '15 minutes ago',
                },
              },
            ],
          },
          {
            id: 'schema-finance',
            name: 'FINANCE',
            type: 'schema',
            children: [
              {
                id: 'table-invoices',
                name: 'INVOICES',
                type: 'table',
                metadata: {
                  rowCount: 23456,
                  size: '5.6 MB',
                  lastUpdated: '3 hours ago',
                },
              },
              {
                id: 'table-expenses',
                name: 'EXPENSES',
                type: 'table',
                metadata: {
                  rowCount: 8765,
                  size: '1.9 MB',
                  lastUpdated: '2 hours ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// SQL Server: Server → Database → Schema → Tables
const generateSQLServerHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'SQL Server 2022',
    type: 'server',
    children: [
      {
        id: 'db-master',
        name: 'master',
        type: 'database',
        children: [
          {
            id: 'schema-dbo',
            name: 'dbo',
            type: 'schema',
            children: [
              {
                id: 'table-spt-values',
                name: 'spt_values',
                type: 'table',
                metadata: {
                  rowCount: 2506,
                  size: '156 KB',
                  lastUpdated: 'System table',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'db-sales',
        name: 'sales_db',
        type: 'database',
        children: [
          {
            id: 'schema-dbo-sales',
            name: 'dbo',
            type: 'schema',
            children: [
              {
                id: 'table-employees',
                name: 'employees',
                type: 'table',
                metadata: {
                  rowCount: 15847,
                  size: '2.4 MB',
                  lastUpdated: '2 hours ago',
                },
              },
              {
                id: 'table-departments',
                name: 'departments',
                type: 'table',
                metadata: {
                  rowCount: 245,
                  size: '45 KB',
                  lastUpdated: '1 day ago',
                },
              },
            ],
          },
          {
            id: 'schema-hr',
            name: 'hr',
            type: 'schema',
            children: [
              {
                id: 'table-payroll',
                name: 'payroll',
                type: 'table',
                metadata: {
                  rowCount: 89234,
                  size: '12.1 MB',
                  lastUpdated: '10 minutes ago',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'db-hr',
        name: 'hr_db',
        type: 'database',
        children: [
          {
            id: 'schema-finance',
            name: 'finance',
            type: 'schema',
            children: [
              {
                id: 'table-invoices',
                name: 'invoices',
                type: 'table',
                metadata: {
                  rowCount: 23456,
                  size: '5.6 MB',
                  lastUpdated: '3 hours ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// SQLite: File → Tables/Views/Indexes (no server/schema)
const generateSQLiteHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'file',
    name: connectionName || 'company.db',
    type: 'database',
    children: [
      {
        id: 'table-employees',
        name: 'employees',
        type: 'table',
        metadata: {
          rowCount: 15847,
          size: '2.4 MB',
          lastUpdated: '2 hours ago',
        },
      },
      {
        id: 'table-departments',
        name: 'departments',
        type: 'table',
        metadata: {
          rowCount: 245,
          size: '45 KB',
          lastUpdated: '1 day ago',
        },
      },
      {
        id: 'view-dept-summary',
        name: 'dept_summary',
        type: 'view',
      },
      {
        id: 'table-mail-tracking',
        name: 'mail_tracking',
        type: 'table',
        metadata: {
          rowCount: 125789,
          size: '18.3 MB',
          lastUpdated: '5 minutes ago',
        },
      },
    ],
  };
};

// MongoDB: Server → Database → Collection → Document
const generateMongoDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'MongoDB 7.0',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'company_db',
        type: 'database',
        children: [
          {
            id: 'collection-users',
            name: 'users',
            type: 'collection',
            metadata: {
              rowCount: 12456,
              size: '3.2 MB',
              lastUpdated: '1 hour ago',
            },
          },
          {
            id: 'collection-posts',
            name: 'posts',
            type: 'collection',
            metadata: {
              rowCount: 34521,
              size: '8.9 MB',
              lastUpdated: '30 minutes ago',
            },
          },
        ],
      },
      {
        id: 'db-banking',
        name: 'banking_system',
        type: 'database',
        children: [
          {
            id: 'collection-mail-documents',
            name: 'mail_documents',
            type: 'collection',
            metadata: {
              rowCount: 56789,
              size: '15.4 MB',
              lastUpdated: '20 minutes ago',
            },
          },
          {
            id: 'collection-transactions',
            name: 'banking_transactions',
            type: 'collection',
            metadata: {
              rowCount: 98765,
              size: '22.7 MB',
              lastUpdated: '5 minutes ago',
            },
          },
        ],
      },
      {
        id: 'db-analytics',
        name: 'analytics_db',
        type: 'database',
        children: [
          {
            id: 'collection-events',
            name: 'events',
            type: 'collection',
            metadata: {
              rowCount: 234567,
              size: '45.6 MB',
              lastUpdated: '1 minute ago',
            },
          },
        ],
      },
    ],
  };
};

// Cassandra: Cluster → Keyspace → Table
const generateCassandraHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'cluster',
    name: connectionName || 'Cassandra Cluster',
    type: 'server',
    children: [
      {
        id: 'keyspace-company',
        name: 'company_data',
        type: 'keyspace',
        children: [
          {
            id: 'table-employees',
            name: 'employees',
            type: 'table',
            metadata: {
              rowCount: 15847,
              size: '2.4 MB',
              lastUpdated: '2 hours ago',
            },
          },
          {
            id: 'table-departments',
            name: 'departments',
            type: 'table',
            metadata: {
              rowCount: 245,
              size: '45 KB',
              lastUpdated: '1 day ago',
            },
          },
          {
            id: 'table-attendance',
            name: 'attendance',
            type: 'table',
            metadata: {
              rowCount: 125789,
              size: '18.3 MB',
              lastUpdated: '5 minutes ago',
            },
          },
        ],
      },
      {
        id: 'keyspace-analytics',
        name: 'analytics_keyspace',
        type: 'keyspace',
        children: [
          {
            id: 'table-events',
            name: 'events',
            type: 'table',
            metadata: {
              rowCount: 234567,
              size: '45.6 MB',
              lastUpdated: '1 minute ago',
            },
          },
        ],
      },
    ],
  };
};

// Redis: Server → Database (0-15) → Keys
const generateRedisHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'Redis 7.2',
    type: 'server',
    children: [
      {
        id: 'db-0',
        name: 'Database 0',
        type: 'database',
        children: [
          {
            id: 'key-session',
            name: 'session:*',
            type: 'table',
            metadata: {
              rowCount: 5432,
              size: '890 KB',
              lastUpdated: '2 minutes ago',
            },
          },
          {
            id: 'key-cache-user',
            name: 'cache:user:*',
            type: 'table',
            metadata: {
              rowCount: 8765,
              size: '1.2 MB',
              lastUpdated: '5 minutes ago',
            },
          },
          {
            id: 'key-queue',
            name: 'queue:mail',
            type: 'table',
            metadata: {
              rowCount: 234,
              size: '45 KB',
              lastUpdated: 'Just now',
            },
          },
        ],
      },
      {
        id: 'db-1',
        name: 'Database 1',
        type: 'database',
        children: [
          {
            id: 'key-leaderboard',
            name: 'leaderboard:*',
            type: 'table',
            metadata: {
              rowCount: 1234,
              size: '156 KB',
              lastUpdated: '10 minutes ago',
            },
          },
        ],
      },
    ],
  };
};

// Elasticsearch: Cluster → Index → Document
const generateElasticsearchHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'cluster',
    name: connectionName || 'Elasticsearch Cluster',
    type: 'server',
    children: [
      {
        id: 'index-logs',
        name: 'logs-2024',
        type: 'index',
        metadata: {
          rowCount: 2345678,
          size: '45.6 GB',
          lastUpdated: '1 minute ago',
        },
      },
      {
        id: 'index-products',
        name: 'search-products',
        type: 'index',
        metadata: {
          rowCount: 45678,
          size: '234 MB',
          lastUpdated: '1 hour ago',
        },
      },
      {
        id: 'index-users',
        name: 'user-profiles',
        type: 'index',
        metadata: {
          rowCount: 12456,
          size: '89 MB',
          lastUpdated: '30 minutes ago',
        },
      },
    ],
  };
};

// Neo4j: Server → Database → Nodes/Relationships
const generateNeo4jHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'Neo4j 5.13',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'company_graph',
        type: 'database',
        children: [
          {
            id: 'node-person',
            name: 'Person',
            type: 'node',
            metadata: {
              rowCount: 12345,
              size: '2.3 MB',
              lastUpdated: '2 hours ago',
            },
          },
          {
            id: 'node-postoffice',
            name: 'PostOffice',
            type: 'node',
            metadata: {
              rowCount: 23456,
              size: '4.1 MB',
              lastUpdated: '3 hours ago',
            },
          },
          {
            id: 'rel-sentmail',
            name: 'SENT_MAIL',
            type: 'relationship',
            metadata: {
              rowCount: 89765,
              size: '8.9 MB',
              lastUpdated: '1 hour ago',
            },
          },
          {
            id: 'rel-worksat',
            name: 'WORKS_AT',
            type: 'relationship',
            metadata: {
              rowCount: 12345,
              size: '1.2 MB',
              lastUpdated: '2 hours ago',
            },
          },
        ],
      },
    ],
  };
};

// InfluxDB: Server → Organization → Bucket → Measurement
const generateInfluxDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'InfluxDB 2.7',
    type: 'server',
    children: [
      {
        id: 'org-indiapost',
        name: 'india_post',
        type: 'database',
        children: [
          {
            id: 'bucket-sensors',
            name: 'sensors_data',
            type: 'bucket',
            children: [
              {
                id: 'measure-temp',
                name: 'temperature',
                type: 'measurement',
                metadata: {
                  rowCount: 2345678,
                  size: '45.6 MB',
                  lastUpdated: '1 minute ago',
                },
              },
              {
                id: 'measure-humidity',
                name: 'humidity',
                type: 'measurement',
                metadata: {
                  rowCount: 2345678,
                  size: '43.2 MB',
                  lastUpdated: '1 minute ago',
                },
              },
            ],
          },
          {
            id: 'bucket-metrics',
            name: 'system_metrics',
            type: 'bucket',
            children: [
              {
                id: 'measure-cpu',
                name: 'cpu_usage',
                type: 'measurement',
                metadata: {
                  rowCount: 987654,
                  size: '23.4 MB',
                  lastUpdated: '30 seconds ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// TimescaleDB: Server → Database → Schema → Hypertable
const generateTimescaleDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'TimescaleDB (PostgreSQL 15)',
    type: 'server',
    children: [
      {
        id: 'db-iot',
        name: 'iot_data',
        type: 'database',
        children: [
          {
            id: 'schema-public',
            name: 'public',
            type: 'schema',
            children: [
              {
                id: 'hypertable-sensor',
                name: 'sensor_data (Hypertable)',
                type: 'table',
                metadata: {
                  rowCount: 2345678,
                  size: '456 MB',
                  lastUpdated: '1 minute ago',
                },
              },
              {
                id: 'table-devices',
                name: 'device_metadata',
                type: 'table',
                metadata: {
                  rowCount: 234,
                  size: '45 KB',
                  lastUpdated: '1 day ago',
                },
              },
            ],
          },
          {
            id: 'schema-analytics',
            name: 'analytics',
            type: 'schema',
            children: [
              {
                id: 'hypertable-network',
                name: 'network_usage (Hypertable)',
                type: 'table',
                metadata: {
                  rowCount: 987654,
                  size: '234 MB',
                  lastUpdated: '2 minutes ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// Snowflake: Account → Database → Schema → Tables
const generateSnowflakeHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'account',
    name: connectionName || 'Snowflake Account',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'COMPANY_DB',
        type: 'database',
        children: [
          {
            id: 'schema-public',
            name: 'PUBLIC',
            type: 'schema',
            children: [
              {
                id: 'table-employees',
                name: 'EMPLOYEES',
                type: 'table',
                metadata: {
                  rowCount: 15847,
                  size: '2.4 MB',
                  lastUpdated: '2 hours ago',
                },
              },
              {
                id: 'table-departments',
                name: 'DEPARTMENTS',
                type: 'table',
                metadata: {
                  rowCount: 245,
                  size: '45 KB',
                  lastUpdated: '1 day ago',
                },
              },
            ],
          },
          {
            id: 'schema-hr',
            name: 'HR',
            type: 'schema',
            children: [
              {
                id: 'view-payroll',
                name: 'PAYROLL_VIEW',
                type: 'view',
              },
            ],
          },
        ],
      },
      {
        id: 'db-analytics',
        name: 'ANALYTICS_DB',
        type: 'database',
        children: [
          {
            id: 'schema-reports',
            name: 'REPORTS',
            type: 'schema',
            children: [
              {
                id: 'table-sales',
                name: 'SALES_SUMMARY',
                type: 'table',
                metadata: {
                  rowCount: 45621,
                  size: '8.7 MB',
                  lastUpdated: '15 minutes ago',
                },
              },
            ],
          },
        ],
      },
    ],
  };
};

// BigQuery: Project → Dataset → Table
const generateBigQueryHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'project',
    name: connectionName || 'company-analytics',
    type: 'server',
    children: [
      {
        id: 'dataset-hr',
        name: 'hr_data',
        type: 'dataset',
        children: [
          {
            id: 'table-employees',
            name: 'employees',
            type: 'table',
            metadata: {
              rowCount: 15847,
              size: '2.4 MB',
              lastUpdated: '2 hours ago',
            },
          },
          {
            id: 'table-payroll',
            name: 'payroll',
            type: 'table',
            metadata: {
              rowCount: 89234,
              size: '12.1 MB',
              lastUpdated: '10 minutes ago',
            },
          },
          {
            id: 'view-summary',
            name: 'employee_summary',
            type: 'view',
          },
        ],
      },
      {
        id: 'dataset-sales',
        name: 'sales_data',
        type: 'dataset',
        children: [
          {
            id: 'table-orders',
            name: 'orders',
            type: 'table',
            metadata: {
              rowCount: 45621,
              size: '8.7 MB',
              lastUpdated: '15 minutes ago',
            },
          },
          {
            id: 'table-customers',
            name: 'customers',
            type: 'table',
            metadata: {
              rowCount: 12456,
              size: '3.2 MB',
              lastUpdated: '1 hour ago',
            },
          },
        ],
      },
      {
        id: 'dataset-reports',
        name: 'reports_data',
        type: 'dataset',
        children: [
          {
            id: 'view-revenue',
            name: 'revenue_by_region',
            type: 'view',
          },
        ],
      },
    ],
  };
};

// DynamoDB: Account → Table → Item
const generateDynamoDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'account',
    name: connectionName || 'AWS Account',
    type: 'server',
    children: [
      {
        id: 'table-employees',
        name: 'Employees',
        type: 'table',
        metadata: {
          rowCount: 15847,
          size: '2.4 MB',
          lastUpdated: '2 hours ago',
        },
      },
      {
        id: 'table-payroll',
        name: 'Payroll',
        type: 'table',
        metadata: {
          rowCount: 89234,
          size: '12.1 MB',
          lastUpdated: '10 minutes ago',
        },
      },
      {
        id: 'table-orders',
        name: 'Orders',
        type: 'table',
        metadata: {
          rowCount: 45621,
          size: '8.7 MB',
          lastUpdated: '15 minutes ago',
        },
      },
    ],
  };
};

// Firebase Firestore: Project → Collection → Document
const generateFirebaseHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'project',
    name: connectionName || 'Firebase Project',
    type: 'server',
    children: [
      {
        id: 'collection-users',
        name: 'users',
        type: 'collection',
        metadata: {
          rowCount: 12456,
          size: '3.2 MB',
          lastUpdated: '1 hour ago',
        },
      },
      {
        id: 'collection-products',
        name: 'products',
        type: 'collection',
        metadata: {
          rowCount: 3421,
          size: '1.2 MB',
          lastUpdated: '1 day ago',
        },
      },
      {
        id: 'collection-orders',
        name: 'orders',
        type: 'collection',
        metadata: {
          rowCount: 45621,
          size: '8.7 MB',
          lastUpdated: '15 minutes ago',
        },
      },
    ],
  };
};

// CouchDB: Server → Database → Document
const generateCouchDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'CouchDB 3.3',
    type: 'server',
    children: [
      {
        id: 'db-employees',
        name: 'employees_db',
        type: 'database',
        children: [
          {
            id: 'doc-employees',
            name: 'Documents',
            type: 'collection',
            metadata: {
              rowCount: 15847,
              size: '2.4 MB',
              lastUpdated: '2 hours ago',
            },
          },
        ],
      },
      {
        id: 'db-orders',
        name: 'orders_db',
        type: 'database',
        children: [
          {
            id: 'doc-orders',
            name: 'Documents',
            type: 'collection',
            metadata: {
              rowCount: 45621,
              size: '8.7 MB',
              lastUpdated: '15 minutes ago',
            },
          },
        ],
      },
    ],
  };
};

// ArangoDB: Server → Database → Collection (+ Graphs)
const generateArangoDBHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName || 'ArangoDB 3.11',
    type: 'server',
    children: [
      {
        id: 'db-company',
        name: 'company_db',
        type: 'database',
        children: [
          {
            id: 'collection-employees',
            name: 'employees',
            type: 'collection',
            metadata: {
              rowCount: 15847,
              size: '2.4 MB',
              lastUpdated: '2 hours ago',
            },
          },
          {
            id: 'collection-departments',
            name: 'departments',
            type: 'collection',
            metadata: {
              rowCount: 245,
              size: '45 KB',
              lastUpdated: '1 day ago',
            },
          },
        ],
      },
      {
        id: 'db-sales',
        name: 'sales_db',
        type: 'database',
        children: [
          {
            id: 'collection-orders',
            name: 'orders',
            type: 'collection',
            metadata: {
              rowCount: 45621,
              size: '8.7 MB',
              lastUpdated: '15 minutes ago',
            },
          },
        ],
      },
    ],
  };
};

// Memcached: Cluster → Node → Memory → Keys
const generateMemcachedHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'cluster',
    name: `Memcached Cluster - ${connectionName}`,
    type: 'server',
    children: [
      {
        id: 'node-1',
        name: 'Node 1',
        type: 'database',
        children: [
          {
            id: 'key-session',
            name: 'session_*',
            type: 'table',
            metadata: {
              rowCount: 5432,
              size: '890 KB',
              lastUpdated: '2 minutes ago',
            },
          },
          {
            id: 'key-cache',
            name: 'cache_*',
            type: 'table',
            metadata: {
              rowCount: 8765,
              size: '1.2 MB',
              lastUpdated: '5 minutes ago',
            },
          },
        ],
      },
      {
        id: 'node-2',
        name: 'Node 2',
        type: 'database',
        children: [
          {
            id: 'key-user',
            name: 'user_*',
            type: 'table',
            metadata: {
              rowCount: 3421,
              size: '567 KB',
              lastUpdated: '3 minutes ago',
            },
          },
        ],
      },
    ],
  };
};

// Default hierarchy for unknown databases
const generateDefaultHierarchy = (connectionName: string): HierarchyNode => {
  return {
    id: 'server',
    name: connectionName,
    type: 'server',
    children: [
      {
        id: 'db-default',
        name: 'default_db',
        type: 'database',
        children: [
          {
            id: 'table-data',
            name: 'data',
            type: 'table',
            metadata: {
              rowCount: 1000,
              size: '100 KB',
              lastUpdated: '1 hour ago',
            },
          },
        ],
      },
    ],
  };
};
