# API Integration Architecture

This document describes the API integration architecture for the India Post Intelligent Platform (IP²).

## Overview

The API layer is built with a **service-oriented architecture** that provides:

- **Gateway-based routing** - Centralized API gateway at `http://192.168.100.212:8000`
- **AI Agent Builder API** - Dedicated service at `http://20.62.136.115` for intent, planning, code generation, SCM, build, and deploy
- **Domain-driven services** - Services organized by business domain
- **Type-safe integration** - Full TypeScript support with custom React hooks
- **Centralized error handling** - Consistent error management across the platform
- **Authentication & authorization** - Token-based auth with automatic refresh

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────────┐
│   React App     │    │   API Gateway    │    │   Backend Services  │
│                 │    │                  │    │                     │
│ ┌─────────────┐ │    │ ┌──────────────┐ │    │ ┌─────────────────┐ │
│ │ Components  │ │───▶│ │ Service      │ │───▶│ │ Dashboard API   │ │
│ │             │ │    │ │ Registry     │ │    │ │                 │ │
│ └─────────────┘ │    │ └──────────────┘ │    │ └─────────────────┘ │
│                 │    │                  │    │                     │
│ ┌─────────────┐ │    │ ┌──────────────┐ │    │ ┌─────────────────┐ │
│ │ API Hooks   │ │───▶│ │ Load         │ │───▶│ │ AI/ML Services  │ │
│ │             │ │    │ │ Balancer     │ │    │ │                 │ │
│ └─────────────┘ │    │ └──────────────┘ │    │ └─────────────────┘ │
│                 │    │                  │    │                     │
│ ┌─────────────┐ │    │ ┌──────────────┐ │    │ ┌─────────────────┐ │
│ │ Services    │ │───▶│ │ Auth &       │ │───▶│ │ Database APIs   │ │
│ │             │ │    │ │ Security     │ │    │ │                 │ │
│ └─────────────┘ │    │ └──────────────┘ │    │ └─────────────────┘ │
└─────────────────┘    └──────────────────┘    └─────────────────────┘
```

## Directory Structure

```
src/api/
├── config/                     # API configuration
│   ├── client.ts              # Axios instance with interceptors
│   ├── constants.ts           # API endpoints and configuration
│   └── serviceUrls.ts         # Dynamic service URL management
├── services/                   # Domain-organized API services
│   ├── core/                  # Core platform services
│   │   └── dashboard.service.ts
│   ├── ai-ml/                 # AI/ML services (agents.service.ts, aiAgentApi.ts: intent, planning, codegen, scm, build, deploy)
│   │   ├── agents.service.ts
│   │   └── aiAgentApi.ts
│   ├── database/              # Database management services
│   │   └── connections.service.ts
│   ├── customer-hrms/         # Customer & HRMS services
│   │   └── complaints.service.ts
│   ├── credential/            # External integration services
│   │   └── integrationapi.ts
│   ├── rag/                   # RAG console services
│   │   └── ragconsoleapi.ts
│   ├── mlnote/                # ML Notebook services
│   │   └── mlnotebookapi.ts
│   ├── gateway/               # Gateway service registry
│   │   └── serviceRegistry.ts
│   ├── analyticsapi.ts        # Analytics services
│   └── index.ts               # Service exports
├── types/                      # TypeScript definitions
│   └── common.ts              # Common API types
├── hooks/                      # React hooks for API integration
│   └── useApi.ts              # Custom API hooks
├── errors/                     # Error handling
│   └── handler.ts             # Error handling utilities
├── index.ts                    # Main API exports
└── README.md                   # Detailed API documentation
```

## Key Components

### 1. API Gateway Configuration

The platform uses a centralized API gateway for service discovery and routing:

```typescript
// Base gateway URL
export const BASE_API_URL = 'http://192.168.100.212:8000';

// Service registry for dynamic endpoint discovery
export const serviceRegistry = {
  async getServiceUrl(serviceName: string): Promise<string> {
    // Fetch service URL from gateway
    const response = await fetch(`${BASE_API_URL}/services/${serviceName}`);
    return response.json();
  }
};
```

### 2. HTTP Client Configuration

Centralized Axios client with interceptors:

```typescript
// Request interceptor - adds auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handles errors and token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Attempt token refresh
      await refreshToken();
    }
    return Promise.reject(error);
  }
);
```

### 3. Domain Services

Services are organized by business domain for better maintainability:

#### Dashboard Service
```typescript
export const dashboardService = {
  async getOverview(): Promise<DashboardOverview> {
    const response = await apiClient.get('/dashboard/overview');
    return response.data;
  },
  
  async getKPIs(): Promise<KPI[]> {
    const response = await apiClient.get('/dashboard/kpis');
    return response.data;
  }
};
```

#### AI Agents Service
```typescript
export const agentsService = {
  async getAll(): Promise<AIAgent[]> {
    const response = await apiClient.get('/ai-agents');
    return response.data;
  },
  
  async create(agent: CreateAgentRequest): Promise<AIAgent> {
    const response = await apiClient.post('/ai-agents', agent);
    return response.data;
  },
  
  async deploy(id: string): Promise<DeploymentResult> {
    const response = await apiClient.post(`/ai-agents/${id}/deploy`);
    return response.data;
  }
};
```

#### AI Agent Builder API (aiAgentApi.ts)

The AI Agent Builder uses a dedicated backend at `http://20.62.136.115` for the full agent creation pipeline:

```typescript
// Intent Understanding - Analyze natural language input
await aiAgentApi.understandIntent({
  natural_language_input: "A static campaign website...",
  app_type: "static"  // app | static | agent | ai-powered
});

// Planning Generate - Create blueprint from agent + selected sources
await aiAgentApi.generatePlanning({
  agent_id: "...",
  user_provided_inputs: [...],
  app_type: "static"
});

// Code Generation - Generate code from blueprint
await aiAgentApi.generateCode({
  agent_id: "...",
  blueprint_id: "...",
  app_type: "static"
});

// SCM Commit - Commit generated code to repository
await aiAgentApi.scmCommit({
  generation_id: "...",
  agent_id: "...",
  commit_message: "{agent_id} initial codebase",
  branch_name: "main"
});

// Build - Trigger build from commit (SCMScreen → Build & Deploy)
await aiAgentApi.build({ agent_id: "...", commit_hash: "..." });

// Deploy - Deploy app (BuildDeployScreen → Deployment Details)
await aiAgentApi.deploy({
  agent_id: "...",
  app_id: "app-name",
  app_type: "static",
  image_name: "...",
  image_tag: "..."
});
```

**Endpoints:**
- `POST /intent/understand` - Analyze requirements from natural language
- `POST /planning/generate` - Generate architectural blueprint
- `POST /codegen/generate` - Generate source code and artifacts
- `POST /scm/commit` - Commit code to version control
- `POST /build/build` - Trigger build from commit
- `POST /deployment/deploy` - Deploy app to container

**Context:** `tenant_id` and `user_id` are sourced from `localStorage` or env vars (`VITE_TENANT_ID`, `VITE_USER_ID`).

### 4. React Hooks Integration

Custom hooks provide seamless React integration:

```typescript
// Query hook for data fetching
export function useApiQuery<T>(
  queryFn: () => Promise<T>,
  deps: any[] = [],
  options: QueryOptions<T> = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const execute = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await queryFn();
      setData(result);
      options.onSuccess?.(result);
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError);
      options.onError?.(apiError);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch: execute };
}

// Mutation hook for data modifications
export function useApiMutation<T, P>(
  mutationFn: (params: P) => Promise<T>,
  options: MutationOptions<T, P> = {}
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const mutate = useCallback(async (params: P) => {
    try {
      setLoading(true);
      setError(null);
      const result = await mutationFn(params);
      options.onSuccess?.(result, params);
      return result;
    } catch (err) {
      const apiError = handleApiError(err);
      setError(apiError);
      options.onError?.(apiError, params);
      throw apiError;
    } finally {
      setLoading(false);
    }
  }, [mutationFn]);

  return { mutate, loading, error };
}
```

## Usage Examples

### Basic Service Usage

```typescript
import { dashboardService } from '@/api';

// Get dashboard data
const kpis = await dashboardService.getKPIs();
```

### Using Hooks in Components

```typescript
import { useApiQuery, useApiMutation } from '@/api';
import { dashboardService } from '@/api/services/core/dashboard.service';

function Dashboard() {
  // Query hook for data fetching
  const { data, loading, error, refetch } = useApiQuery(
    () => dashboardService.getKPIs(),
    []
  );

  // Mutation hook for updates
  const { mutate: updateKPI } = useApiMutation(
    (data) => dashboardService.updateKPI(data),
    {
      onSuccess: () => refetch(),
    }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.map(kpi => (
        <KPICard key={kpi.id} data={kpi} onUpdate={updateKPI} />
      ))}
    </div>
  );
}
```

### Error Handling

```typescript
import { handleErrorWithToast } from '@/api';

try {
  await apiCall();
} catch (error) {
  // Automatic error handling with toast notifications
  handleErrorWithToast(error);
}
```

## Authentication Flow

1. **Login**: User credentials sent to `/auth/login`
2. **Token Storage**: Access and refresh tokens stored in localStorage
3. **Request Interception**: Access token automatically added to requests
4. **Token Refresh**: On 401 errors, refresh token used to get new access token
5. **Logout**: Tokens cleared from localStorage

## Service Registry

The gateway provides dynamic service discovery:

```typescript
// Services are registered with the gateway
const services = {
  'dashboard': 'http://dashboard-service:3001',
  'ai-agents': 'http://ai-service:3002',
  'database': 'http://db-service:3003',
  // ... more services
};

// Client fetches service URLs dynamically
const serviceUrl = await serviceRegistry.getServiceUrl('dashboard');
```

## Error Handling Strategy

### Error Types
- **Network Errors**: Connection failures, timeouts
- **HTTP Errors**: 4xx and 5xx status codes
- **Validation Errors**: Request/response validation failures
- **Business Logic Errors**: Domain-specific errors

### Error Response Format
```typescript
interface ApiError {
  message: string;
  statusCode: number;
  code: string;
  details?: any;
  timestamp: string;
}
```

### Automatic Error Handling
- Toast notifications for user-facing errors
- Console logging for debugging
- Retry logic for transient failures
- Fallback UI states for critical errors

## Performance Optimizations

1. **Request Deduplication**: Prevent duplicate concurrent requests
2. **Response Caching**: Cache GET requests with TTL
3. **Request Batching**: Batch multiple requests when possible
4. **Lazy Loading**: Load services on-demand
5. **Connection Pooling**: Reuse HTTP connections

## Security Features

1. **Token-based Authentication**: JWT tokens with refresh mechanism
2. **Request Signing**: HMAC signing for sensitive requests
3. **Rate Limiting**: Client-side rate limiting
4. **Input Validation**: Request/response validation
5. **HTTPS Enforcement**: Secure transport layer

## Monitoring & Logging

1. **Request Logging**: All API calls logged with metadata
2. **Performance Metrics**: Response times and success rates
3. **Error Tracking**: Detailed error reporting
4. **Health Checks**: Service availability monitoring

## Adding New Services

1. **Create Service File**: Add to appropriate domain folder
2. **Define Types**: Add TypeScript interfaces
3. **Add Endpoints**: Update constants file
4. **Export Service**: Add to index.ts
5. **Register with Gateway**: Update service registry
6. **Add Tests**: Unit and integration tests

## Environment Configuration

```env
# API Gateway
VITE_API_BASE_URL=http://192.168.100.212:8000

# AI Agent Builder API (intent, planning, codegen, scm)
# Base URL is in aiAgentApi.ts: http://20.62.136.115
VITE_TENANT_ID=23
VITE_USER_ID=5

# Authentication
VITE_AUTH_TOKEN_KEY=auth_token
VITE_REFRESH_TOKEN_KEY=refresh_token

# Timeouts (milliseconds)
VITE_API_TIMEOUT=30000
VITE_RETRY_ATTEMPTS=3

# Feature Flags
VITE_ENABLE_REQUEST_LOGGING=true
VITE_ENABLE_RESPONSE_CACHING=true
```

## Best Practices

1. **Use TypeScript**: Always define types for requests/responses
2. **Handle Errors**: Implement proper error handling
3. **Use Hooks**: Prefer hooks over direct service calls in components
4. **Cache Wisely**: Cache static data, avoid caching dynamic data
5. **Test Thoroughly**: Unit test services and integration test flows
6. **Monitor Performance**: Track API performance and optimize bottlenecks
7. **Document APIs**: Keep API documentation up to date
8. **Version APIs**: Use semantic versioning for API changes