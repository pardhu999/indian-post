# API Integration Guide

This directory contains all API-related code for the India Post Intelligent Platform (IP²).

## Structure

```
api/
├── config/              # API configuration
│   ├── client.ts        # Axios instance with interceptors
│   └── constants.ts     # API endpoints and configuration
├── services/            # API service files organized by domain
│   ├── core/           # Core services (dashboard, analytics)
│   ├── ai-ml/          # AI/ML services (agents.service, aiAgentApi: intent, planning, codegen, scm, build, deploy)
│   ├── database/       # Database services
│   ├── mail-logistics/ # Mail & Logistics services
│   ├── banking-finance/# Banking & Finance services
│   ├── customer-hrms/  # Customer & HRMS services
│   └── governance/     # Governance services
├── types/              # TypeScript types and interfaces
│   └── common.ts       # Common API types
├── hooks/              # React hooks for API calls
│   └── useApi.ts       # Custom hooks (useApiQuery, useApiMutation)
├── errors/             # Error handling
│   └── handler.ts      # Error handling utilities
└── index.ts            # Main export file
```

## Quick Start

### 1. Configuration

Set your API base URL in `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

Or update `src/api/config/constants.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-domain.com/api',
  // ...
};
```

### 2. Using Services

Import and use services directly:

```typescript
import { dashboardService } from '@/api/services/core/dashboard.service';

// In your component
const kpis = await dashboardService.getKPIs();
```

### 3. Using Hooks

Use custom hooks for React components:

```typescript
import { useApiQuery, useApiMutation } from '@/api';

function Dashboard() {
  // Query hook
  const { data, loading, error, refetch } = useApiQuery(
    () => dashboardService.getKPIs(),
    [], // dependencies
    {
      onSuccess: (data) => console.log('KPIs loaded', data),
      showErrorToast: true,
    }
  );

  // Mutation hook
  const { mutate, loading: saving } = useApiMutation(
    (data) => dashboardService.updateKPI(data),
    {
      onSuccess: () => {
        toast.success('KPI updated successfully');
        refetch();
      },
    }
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.map(kpi => (
        <div key={kpi.id}>{kpi.label}</div>
      ))}
    </div>
  );
}
```

## API Client

The API client (`api/config/client.ts`) is configured with:

- **Base URL**: Automatically prepended to all requests
- **Timeout**: 30 seconds default
- **Interceptors**:
  - Request: Adds auth token, request ID
  - Response: Handles errors, token refresh

### Authentication

The client automatically adds the auth token from localStorage:

```typescript
// Token is automatically added to requests
localStorage.setItem('auth_token', 'your-token');
```

### Token Refresh

On 401 errors, the client automatically attempts to refresh the token using the refresh token from localStorage.

## Services

Services are organized by domain. Each service file exports functions for that domain's API endpoints.

### Example: Dashboard Service

```typescript
import { dashboardService } from '@/api/services/core/dashboard.service';

// Get dashboard overview
const overview = await dashboardService.getOverview();

// Get KPIs
const kpis = await dashboardService.getKPIs();

// Get metrics with date range
const metrics = await dashboardService.getMetrics({
  dateRange: {
    start: '2024-01-01',
    end: '2024-01-31',
  },
});
```

### Example: AI Agents Service

```typescript
import { agentsService } from '@/api/services/ai-ml/agents.service';

// Get all agents
const agents = await agentsService.getAll();

// Create new agent
const newAgent = await agentsService.create({
  name: 'My Agent',
  description: 'Agent description',
  type: 'ocr',
  workflow: { /* workflow config */ },
});

// Deploy agent
const deployed = await agentsService.deploy(newAgent.id);
```

### Example: AI Agent Builder API (aiAgentApi)

Used by the AI Agent Builder workflow (Intent → Blueprint → Code Gen → SCM → Build & Deploy → Deployment):

```typescript
import { aiAgentApi } from '@/api/services/ai-ml/aiAgentApi';

// understandIntent, generatePlanning, generateCode, scmCommit, build, deploy
const buildRes = await aiAgentApi.build({ agent_id, commit_hash });
const deployRes = await aiAgentApi.deploy({ agent_id, app_id, app_type, image_name, image_tag });
```

## Error Handling

Errors are automatically handled and formatted:

```typescript
import { handleErrorWithToast, ApiError } from '@/api';

try {
  await someApiCall();
} catch (error) {
  // Error is automatically formatted and toast shown
  const apiError = handleErrorWithToast(error);
  console.error(apiError.message, apiError.statusCode);
}
```

### Custom Error Handling

```typescript
import { useApiQuery } from '@/api';

const { data, error } = useApiQuery(
  () => apiCall(),
  [],
  {
    onError: (error: ApiError) => {
      // Custom error handling
      if (error.statusCode === 404) {
        // Handle not found
      }
    },
    showErrorToast: false, // Disable automatic toast
  }
);
```

## Types

Common types are defined in `api/types/common.ts`:

- `ApiResponse<T>` - Standard API response wrapper
- `PaginatedResponse<T>` - Paginated response
- `QueryParams` - Query parameters
- `IdParam` - ID parameter type

## Adding New Services

1. Create a new service file in the appropriate domain folder:

```typescript
// src/api/services/your-domain/your-service.service.ts
import apiClient from '../../config/client';
import { API_ENDPOINTS } from '../../config/constants';
import { ApiResponse, IdParam } from '../../types/common';

export interface YourEntity {
  id: string;
  name: string;
  // ...
}

export const yourService = {
  async getAll(): Promise<YourEntity[]> {
    const response = await apiClient.get<ApiResponse<YourEntity[]>>(
      API_ENDPOINTS.YOUR_ENDPOINT.LIST
    );
    return response.data.data;
  },
  
  async getById(id: IdParam): Promise<YourEntity> {
    const response = await apiClient.get<ApiResponse<YourEntity>>(
      API_ENDPOINTS.YOUR_ENDPOINT.GET(String(id))
    );
    return response.data.data;
  },
  
  // Add more methods...
};

export default yourService;
```

2. Add endpoints to `api/config/constants.ts`:

```typescript
export const API_ENDPOINTS = {
  // ... existing endpoints
  YOUR_ENDPOINT: {
    LIST: '/your-endpoint',
    GET: (id: string) => `/your-endpoint/${id}`,
    // ...
  },
};
```

3. Export from `api/index.ts`:

```typescript
export { yourService } from './services/your-domain/your-service.service';
```

## Best Practices

1. **Always use TypeScript types** for request/response data
2. **Use hooks for React components** - easier state management
3. **Handle errors appropriately** - use error handling utilities
4. **Keep services focused** - one service per domain/feature
5. **Use constants for endpoints** - easier to maintain
6. **Add JSDoc comments** - document your API functions

## Environment Variables

Create a `.env` file in the root:

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

Access in code:

```typescript
import.meta.env.VITE_API_BASE_URL
```

## Testing

Mock the API client for testing:

```typescript
import { vi } from 'vitest';
import apiClient from '@/api/config/client';

vi.mock('@/api/config/client', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    // ...
  },
}));
```

