# API Integration Structure

This document describes the API integration structure for the India Post Intelligent Platform.

## Overview

The API integration is organized in a scalable, maintainable structure that follows best practices:

- **Domain-based organization** - Services organized by business domain
- **Type-safe** - Full TypeScript support
- **Error handling** - Centralized error handling
- **React hooks** - Custom hooks for easy integration
- **Interceptors** - Request/response interceptors for auth, logging, etc.

## Directory Structure

```
src/api/
├── config/
│   ├── client.ts              # Axios instance with interceptors
│   └── constants.ts           # API endpoints and configuration
├── services/                  # API service files
│   ├── core/                 # Core platform services
│   │   └── dashboard.service.ts
│   ├── ai-ml/                # AI/ML services
│   │   ├── agents.service.ts
│   │   └── aiAgent.service.ts
│   ├── database/             # Database services
│   │   └── connections.service.ts
│   ├── customer-hrms/        # Customer & HRMS services
│   │   └── complaints.service.ts
│   ├── credential/           # Credential / external integration APIs
│   │   └── integrationapi.ts
│   ├── rag/                  # RAG console / LLM integration APIs
│   │   └── ragconsoleapi.ts
│   └── index.ts              # Barrel exports for all services
├── types/
│   └── common.ts             # Common TypeScript types
├── hooks/
│   └── useApi.ts             # React hooks for API calls
├── errors/
│   └── handler.ts            # Error handling utilities
├── index.ts                  # Main export file
└── README.md                 # Detailed API documentation
```

## Key Features

### 1. Centralized Configuration

All API configuration is in `api/config/`:
- Base URL from environment variables
- Timeout settings
- All endpoint definitions

### 2. Type-Safe Services

Each service is fully typed and can be imported directly or via the service barrel:

```typescript
import { agentsService } from '@/api/services/ai-ml/agents.service';
// or
import { agentsService } from '@/api/services';

const agent = await agentsService.getById('123');
// agent is typed as AIAgent
```

### 3. React Hooks

Custom hooks for easy React integration:

```typescript
const { data, loading, error } = useApiQuery(
  () => dashboardService.getKPIs()
);
```

### 4. Error Handling

Automatic error handling with toast notifications:

```typescript
// Errors are automatically handled and shown
const { error } = useApiQuery(() => apiCall());
```

### 5. Authentication

Automatic token management:
- Tokens stored in localStorage
- Automatically added to requests
- Automatic token refresh on 401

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
  const { data, loading, error, refetch } = useApiQuery(
    () => dashboardService.getKPIs(),
    []
  );

  const { mutate } = useApiMutation(
    (data) => dashboardService.updateKPI(data),
    {
      onSuccess: () => refetch(),
    }
  );

  // Component JSX...
}
```

### Error Handling

```typescript
import { handleErrorWithToast } from '@/api';

try {
  await apiCall();
} catch (error) {
  handleErrorWithToast(error);
}
```

## Next Steps

1. **Install dependencies**: Run `npm install` to install axios
2. **Set environment variables**: Create `.env` file with `VITE_API_BASE_URL`
3. **Update endpoints**: Modify `api/config/constants.ts` with your actual endpoints
4. **Create services**: Add service files for your API endpoints
5. **Integrate in components**: Use hooks or services in your React components

## Adding New Services

See `src/api/README.md` for detailed instructions on adding new services.

