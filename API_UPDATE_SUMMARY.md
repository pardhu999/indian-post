# API Update Summary

## Overview

This document summarizes recent API integration updates for the India Post Intelligent Platform.

---

## AI Agent Builder API Integration (Latest)

### Overview
Integrated the full AI Agent Builder pipeline with backend APIs at `http://20.62.136.115`, enabling end-to-end agent creation from natural language input to committed code.

### New Service: aiAgentApi.ts

**Location:** `src/api/services/ai-ml/aiAgentApi.ts`

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `understandIntent` | POST `/intent/understand` | Analyze natural language, extract requirements, suggest data sources |
| `generatePlanning` | POST `/planning/generate` | Generate architectural blueprint from agent + selected sources |
| `generateCode` | POST `/codegen/generate` | Generate source code, config files, deployment artifacts |
| `scmCommit` | POST `/scm/commit` | Commit generated code to version control |

### Request/Response Flow

1. **Intent Understanding** (`natural_language_input`, `app_type`, `tenant_id`, `user_id`) → Returns `agent_id`, requirements, `ai_suggested_inputs`
2. **Planning Generate** (`agent_id`, `user_provided_inputs`, `app_type`) → Returns `blueprint_id`, architecture, dependencies
3. **Code Generation** (`agent_id`, `blueprint_id`, `app_type`) → Returns `generation_id`, `configuration_files`, `deployment_artifacts`
4. **SCM Commit** (`generation_id`, `agent_id`, `commit_message`, `branch_name`) → Returns `commit_id`, `repository_path`, `files_committed`

### Screens Updated

- **IntentUnderstandingScreen** – Calls `understandIntent`, `generatePlanning`; passes `app_type` (app | static | agent | ai-powered)
- **BlueprintPlanningScreen** – Calls `generateCode` on Approve; passes blueprint response
- **CodeGenerationScreen** – Displays `configuration_files`, `deployment_artifacts`; calls `scmCommit` on Commit to SCM
- **SCMScreen** – Displays `repository_path`, `files_committed`, commit metadata from API response

### Context Management

`tenant_id` and `user_id` are sourced from `localStorage` or environment variables (`VITE_TENANT_ID`, `VITE_USER_ID`) via `getIntentRequestContext()`.

### Build & Deploy APIs (aiAgentApi)

| Method   | Endpoint             | Purpose                                      |
|----------|----------------------|----------------------------------------------|
| `build`  | POST `/build/build`  | Trigger build from commit (agent_id, commit_hash) |
| `deploy` | POST `/deployment/deploy` | Deploy app (agent_id, app_id, app_type, image_name, image_tag) |

- **SCMScreen** calls `build` on "Proceed to Build & Deploy"; **BuildDeployScreen** calls `deploy` on "View Deployment Details". Build response includes `build_logs`, `build_metadata`, `image_name`, `image_tag`; deploy response includes deployment status and `application_url` / `public_url`.

### AI Agent Builder – UI / Frontend (Recent)

- **Loading overlays**: Lottie animations with cycling status messages on Code Gen (Committing to SCM), SCM (Proceed to Build & Deploy), Build & Deploy (View Deployment Details).
- **Build Logs**: Copy button copies full log; selection and context-menu copy disabled in log area.
- **App/Agent name**: Hyphenated format (e.g. `app-name`) indicated in UI; `slugifyAppId` used for deployment `app_id`.
- **Deployment Details**: Clicking Public URL shows 30s Lottie loading + countdown, then opens URL in new tab.
- **Step navigation**: Forward-only after prompt—no Back on Blueprint/Code Gen; sidebar allows only current (active) step; completed steps not clickable.

---

## Analytics API (Previous Update)

Updated the Analytics API integration to support comprehensive database connection parameters across all database types.

## Changes Made

### 1. **analyticsapi.ts** - Updated MetadataExtractRequest Interface
Expanded the `MetadataExtractRequest` interface to include all optional database connection fields:

**New Fields Added:**
- `connection_string`, `connection_url`, `uri`, `base_url` - Various connection string formats
- `encrypt`, `encrypted` - Encryption flags for SQL Server and others
- `auth_source`, `replica_set`, `srv` - MongoDB-specific fields
- `region` - AWS DynamoDB region
- `access_key_id`, `secret_access_key` - AWS credentials
- `endpoint_url` - Custom endpoint URLs
- `project_id`, `dataset`, `location` - BigQuery fields
- `org`, `bucket`, `token` - InfluxDB fields
- `keyspace`, `datacenter` - Cassandra fields
- `account`, `warehouse`, `role`, `schema` - Snowflake fields
- `credentials_json` - JSON credentials for Firestore/BigQuery
- `cloud_id`, `api_key`, `scheme`, `protocol` - Elasticsearch and API-specific fields

**Updated extractMetadata Function:**
- Enhanced payload normalization to handle all optional fields
- Properly converts boolean fields (ssl, encrypt, encrypted, srv) to strings
- Port values are converted to strings as required by backend
- All other fields are passed through as-is

### 2. **Analytics.tsx** - Updated Type Definitions

#### DatabaseConfig Type
Expanded to include all optional connection fields organized by database type:
- Common fields: host, port, database, username, password, ssl
- Connection strings: connection_string, connection_url, uri, base_url, url
- Database-specific fields properly grouped and documented

#### ETLSource Type
Updated with comprehensive connection field support matching the API requirements:
- All 40+ optional connection parameters are now available
- Supports both simple and advanced database configurations

#### DATABASE_CONFIGS Constants
Enhanced with additional optional fields for each database type:
- **PostgreSQL/MySQL/MariaDB/SQL Server**: Added schema, connection_string support
- **MongoDB**: Added auth_source, replica_set, srv support
- **Cassandra**: Added datacenter support
- **DynamoDB**: AWS credentials support maintained
- **Elasticsearch**: Added cloud_id, api_key support
- **BigQuery**: Proper dataset, location field support
- **Snowflake**: warehouse, role, schema support
- **InfluxDB**: org field support
- **Redis/Firestore/Others**: Enhanced optional field coverage

### 3. **handleRunETL Function**
Updated to pass all connection fields to the API:
- Builds comprehensive payload with all optional connection fields
- Filters out null/undefined values
- Maintains backward compatibility with core fields
- Properly passes SSL and other boolean flags

## Impact on UI

### Metadata Display
The metadata table display is already implemented in Analytics.tsx and will now:
1. Show when ETL extraction is successful
2. Display in the main Analytics view below the database information
3. Show column names, data types, and nullable status
4. Display metadata table name and creation timestamp

### ETL Dialog Enhancements
Users can now:
- Configure advanced database parameters for all supported databases
- See database-specific optional fields in the form
- Connect to databases with non-standard configurations
- Use connection strings instead of individual parameters when available

## API Curl Request Example Support
The implementation now fully supports all fields in requests like:
```bash
curl -X 'POST' '/metadata/extract' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
    "db_type": "postgresql",
    "host": "127.0.0.1",
    "port": 5432,
    "database_name": "target_db",
    "username": "postgres",
    "password": "password",
    "table_name": "my_table",
    "connection_string": "optional_string",
    "ssl": false,
    "encrypt": true,
    ... (and all other optional fields)
  }'
```

## Testing Recommendations

1. **Metadata Extraction**: Verify metadata is correctly extracted and displayed
2. **Field Support**: Test optional fields for different database types
3. **ETL Dialog**: Confirm new optional fields appear for relevant databases
4. **Backward Compatibility**: Ensure existing queries still work without new fields
5. **Metadata Table Display**: Verify the metadata table shows in the UI after ETL runs

## Notes
- All changes are backward compatible
- TypeScript type safety is maintained
- Field normalization ensures API compatibility
- UI will dynamically show/hide fields based on selected database type
