# India Post Intelligent Platform (IP²) - Project Structure

## Overview

This document describes the organized project structure for the India Post Intelligent Platform, designed for scalability, maintainability, and clear separation of concerns.

## Directory Structure

```
india-post/
├── src/
│   ├── api/                      # API integration layer
│   │   ├── config/               # API configuration
│   │   │   ├── client.ts         # Axios instance with interceptors
│   │   │   ├── constants.ts      # API endpoints and configuration
│   │   │   └── serviceUrls.ts    # Dynamic service URL management
│   │   ├── services/             # API service files organized by domain
│   │   │   ├── core/             # Core services (dashboard)
│   │   │   │   └── dashboard.service.ts
│   │   │   ├── database/         # Database services
│   │   │   │   └── connections.service.ts
│   │   │   ├── customer-hrms/    # Customer & HRMS services
│   │   │   │   └── complaints.service.ts
│   │   │   ├── credential/       # External credential / integration APIs
│   │   │   │   └── integrationapi.ts
│   │   │   ├── ai-ml/            # AI/ML services
│   │   │   │   ├── agents.service.ts
│   │   │   │   └── aiAgentApi.ts  # AI Agent Builder (intent, planning, codegen, scm, build, deploy)
│   │   │   ├── rag/              # RAG console integration APIs
│   │   │   │   └── ragconsoleapi.ts
│   │   │   ├── mlnote/           # ML Notebook APIs
│   │   │   │   └── mlnotebookapi.ts
│   │   │   ├── gateway/          # Gateway service registry
│   │   │   │   └── serviceRegistry.ts
│   │   │   ├── analyticsapi.ts   # Analytics services
│   │   │   └── index.ts          # Barrel exports for all services
│   │   ├── types/                # TypeScript types and interfaces
│   │   │   └── common.ts         # Common API types
│   │   ├── hooks/                # React hooks for API calls
│   │   │   └── useApi.ts         # Custom hooks (useApiQuery, useApiMutation)
│   │   ├── errors/               # Error handling
│   │   │   └── handler.ts        # Error handling utilities
│   │   ├── index.ts              # Main export file
│   │   └── README.md             # API documentation
│   │
│   ├── assets/                   # Static image assets
│   │   └── *.png                 # Image files
│   │
│   ├── components/
│   │   ├── features/             # Feature-specific components
│   │   │   ├── ai-agent/         # AI Agent Studio components
│   │   │   │   ├── AgentCard.tsx
│   │   │   │   ├── LogConsole.tsx
│   │   │   │   ├── MetricWidget.tsx
│   │   │   │   └── NodeBlock.tsx
│   │   │   └── ml-notebook/      # ML Notebook components
│   │   │       ├── BottomConsole.tsx
│   │   │       ├── DeploymentModal.tsx
│   │   │       ├── MLLeftSidebar.tsx
│   │   │       ├── MLRightSidebar.tsx
│   │   │       └── NotebookCell.tsx
│   │   ├── ip2/                  # IP² platform-specific components
│   │   │   ├── AIInsightsPanel.tsx
│   │   │   ├── BreadcrumbNav.tsx
│   │   │   ├── BulkActions.tsx
│   │   │   ├── CommandPalette.tsx
│   │   │   ├── ContextualHelp.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ExportMenu.tsx
│   │   │   ├── FilterPanel.tsx
│   │   │   ├── InfoTooltip.tsx
│   │   │   ├── KPICard.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   ├── PageHeader.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   └── TreeView.tsx
│   │   ├── layouts/              # Layout components
│   │   │   └── MainLayout.tsx
│   │   ├── loading/              # Loading screen components
│   │   │   ├── AIAgentLoadingScreen.tsx
│   │   │   ├── DatabaseLoadingScreen.tsx
│   │   │   └── MLNotebookLoadingScreen.tsx
│   │   ├── shared/               # Shared/reusable components
│   │   │   ├── DonutChart.tsx
│   │   │   ├── LoadingScreen.tsx
│   │   │   ├── ModuleLoader.tsx
│   │   │   ├── PillButton.tsx
│   │   │   └── StepCard.tsx
│   │   ├── ui/                   # Shadcn UI components (base components)
│   │   │   ├── accordion.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── table.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── [40+ more UI components]
│   │   └── figma/                # Figma-related components
│   │       └── ImageWithFallback.tsx
│   │
│   ├── imports/                  # Layout imports and helper composites
│   │   ├── 1440WDark.tsx
│   │   ├── 1440WDark-updated.tsx
│   │   ├── 1440WDark-enhanced.tsx
│   │   └── svg-q66tmtnaq6.ts
│   │
│   ├── pages/                    # Application pages organized by domain
│   │   ├── core/                 # Core platform pages
│   │   │   ├── Analytics.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Integrations.tsx
│   │   │   └── Settings.tsx
│   │   ├── ai-ml/                # AI/ML feature pages
│   │   │   ├── AIAgentStudio.tsx
│   │   │   ├── AppBuilder.tsx
│   │   │   ├── DocumentGenerator.tsx
│   │   │   ├── FraudDetection.tsx
│   │   │   ├── MLNotebook.tsx
│   │   │   ├── MLNotebookIntegrated.tsx
│   │   │   ├── PYXAgentBuilder.tsx
│   │   │   └── RAGConsole.tsx
│   │   ├── ai-agent-builder/     # AI Agent Builder workflow (Intent → Blueprint → Code → SCM → Build & Deploy → Deployment)
│   │   │   ├── AgentBuilderFlow.tsx
│   │   │   ├── AIAgentsRedesign.tsx      # Main orchestrator; forward-only step navigation after prompt
│   │   │   ├── IntentUnderstandingScreen.tsx
│   │   │   ├── BlueprintPlanningScreen.tsx
│   │   │   ├── CodeGenerationScreen.tsx
│   │   │   ├── SCMScreen.tsx
│   │   │   ├── BuildDeployScreen.tsx     # Build logs copy, hyphenated app name, Lottie on View Deployment
│   │   │   ├── DeploymentDetailsScreen.tsx  # Public URL 30s loading then open in new tab
│   │   │   ├── ObservabilityScreen.tsx
│   │   │   └── InteractiveModeDialog.tsx
│   │   ├── auth/                 # Authentication pages
│   │   │   └── Login.tsx
│   │   ├── database/             # Database management pages
│   │   │   ├── DatabaseHub.tsx
│   │   │   ├── DatabaseHubSplitPane.tsx
│   │   │   ├── DatabaseManagement.tsx
│   │   │   └── TableViewer.tsx
│   │   ├── mail-logistics/       # Mail & Logistics domain pages
│   │   │   ├── FleetManagement.tsx
│   │   │   ├── LastMileDelivery.tsx
│   │   │   ├── MailSortingCenter.tsx
│   │   │   └── RouteOptimization.tsx
│   │   ├── banking-finance/      # Banking & Finance domain pages
│   │   │   ├── AccountServices.tsx
│   │   │   ├── AuditCompliance.tsx
│   │   │   ├── InsuranceServices.tsx
│   │   │   ├── LoanDisbursement.tsx
│   │   │   ├── RevenueCollection.tsx
│   │   │   └── TransactionProcessing.tsx
│   │   ├── customer-hrms/        # Customer & HRMS domain pages
│   │   │   ├── ComplaintManagement.tsx
│   │   │   ├── ComplaintsDashboard.tsx
│   │   │   ├── CustomerEngagement.tsx
│   │   │   ├── EmployeeOnboarding.tsx
│   │   │   ├── FeedbackCollection.tsx
│   │   │   ├── PerformanceReviews.tsx
│   │   │   └── QueryResolution.tsx
│   │   └── governance/           # Governance & management pages
│   │       ├── DepartmentDetail.tsx
│   │       ├── Governance.tsx
│   │       └── PerformanceDetail.tsx
│   │
│   ├── utils/                    # Utility functions
│   │   ├── clipboard.ts          # Clipboard utilities
│   │   ├── credentialDefinitions.ts  # Credential definitions
│   │   ├── databaseHierarchy.ts  # Database hierarchy utilities
│   │   ├── designSystem.ts       # Design system tokens
│   │   └── performance.ts        # Performance utilities
│   │
│   ├── styles/                   # Global styles
│   │   └── globals.css
│   │
│   ├── types/                    # Global shared types
│   │   └── (placeholder for global types)
│   │
│   ├── App.tsx                   # Main application component
│   ├── main.tsx                  # Application entry point
│   ├── index.css                 # Global CSS
│   ├── vite-env.d.ts            # Vite environment types
│   └── README.md                 # Application documentation
│
├── .gitignore                    # Git ignore rules
├── API_INTEGRATION.md            # API integration documentation
├── index.html                    # HTML entry point
├── package-lock.json             # NPM lock file
├── package.json                  # Project dependencies and scripts
├── postcss.config.js             # PostCSS configuration
├── PROJECT_STRUCTURE.md          # This file
├── README.md                     # Main project documentation
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── tsconfig.node.json            # TypeScript Node configuration
└── vite.config.ts                # Vite build configuration
```

## Organization Principles

### 1. **Domain-Driven Architecture**

The project follows a domain-driven approach where code is organized by business domains:

#### Pages Organization
- **core/**: Core platform functionality (Dashboard, Analytics, Settings, Integrations)
- **ai-ml/**: AI and Machine Learning features (Agent Studio, ML Notebook, RAG Console)
- **auth/**: Authentication and authorization
- **database/**: Database management and operations
- **mail-logistics/**: Mail and logistics operations
- **banking-finance/**: Banking and financial services
- **customer-hrms/**: Customer service and HR management
- **governance/**: Governance, compliance, and management

#### API Services Organization
Services mirror the page organization for consistency:
- **core/**: Dashboard and analytics APIs
- **ai-ml/**: AI agent and ML services
- **database/**: Database connection services
- **customer-hrms/**: Complaint and HR services
- **credential/**: External integration services
- **rag/**: RAG console services
- **mlnote/**: ML Notebook services
- **gateway/**: Service registry and discovery

### 2. **Component Hierarchy**

Components are organized by **purpose and reusability level**:

#### Component Categories
- **features/**: Feature-specific components (ai-agent/, ml-notebook/)
- **ip2/**: Platform-specific reusable components (KPICard, PageHeader, Sidebar)
- **layouts/**: Layout components (MainLayout)
- **loading/**: Loading screen components for different modules
- **shared/**: Shared components used across multiple features
- **ui/**: Base UI components from Shadcn/ui library
- **figma/**: Figma-related utilities and components

### 3. **API Layer Architecture**

The API layer follows a **service-oriented architecture**:

#### Configuration Layer
- **client.ts**: Centralized Axios instance with interceptors
- **constants.ts**: API endpoints and configuration
- **serviceUrls.ts**: Dynamic service URL management

#### Service Layer
- Domain-specific services for business logic
- Type-safe interfaces for all API calls
- Centralized error handling

#### Integration Layer
- **hooks/**: React hooks for seamless component integration
- **types/**: TypeScript definitions for API contracts
- **errors/**: Error handling utilities

### 4. **Utility Organization**

Utilities are organized by functionality:
- **clipboard.ts**: Clipboard operations
- **credentialDefinitions.ts**: Credential management
- **databaseHierarchy.ts**: Database structure utilities
- **designSystem.ts**: Design system tokens and constants
- **performance.ts**: Performance monitoring utilities

## Import Path Strategy

### Relative Imports for Pages
Pages use relative imports to maintain flexibility:

```typescript
// From pages/core/Dashboard.tsx
import { KPICard } from '../../components/ip2/KPICard';
import { Button } from '../../components/ui/button';
import { dashboardService } from '../../api/services/core/dashboard.service';
```

### Barrel Exports for Services
Services use barrel exports for clean imports:

```typescript
// From api/services/index.ts
export { dashboardService } from './core/dashboard.service';
export { agentsService } from './ai-ml/agents.service';

// Usage in components
import { dashboardService, agentsService } from '@/api/services';
```

### Component Imports
Feature components reference shared components:

```typescript
// From components/features/ai-agent/AgentCard.tsx
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { StatusBadge } from '../../ip2/StatusBadge';
```

## Scalability Features

### 1. **Modular Architecture**
- Each domain is self-contained
- Easy to add new business domains
- Clear separation between features

### 2. **Component Reusability**
- Shared components reduce duplication
- Platform-specific components maintain consistency
- Feature components encapsulate domain logic

### 3. **API Abstraction**
- Service layer abstracts API complexity
- Hooks provide React integration
- Type safety ensures reliability

### 4. **Configuration Management**
- Environment-based configuration
- Dynamic service discovery
- Centralized constants

## Development Workflow

### Adding New Features

1. **Create Domain Folder** (if new domain)
   ```
   src/pages/new-domain/
   src/api/services/new-domain/
   ```

2. **Add Page Components**
   ```typescript
   // src/pages/new-domain/NewFeature.tsx
   export function NewFeature() {
     // Component implementation
   }
   ```

3. **Create API Services**
   ```typescript
   // src/api/services/new-domain/newFeature.service.ts
   export const newFeatureService = {
     // Service methods
   };
   ```

4. **Add Shared Components** (if needed)
   ```typescript
   // src/components/features/new-feature/
   // or src/components/shared/
   ```

5. **Update Routing**
   ```typescript
   // App.tsx
   import { NewFeature } from './pages/new-domain/NewFeature';
   ```

6. **Update Navigation**
   ```typescript
   // components/ip2/Sidebar.tsx
   // Add new navigation item
   ```

### Component Development

1. **Start with UI Components**: Use Shadcn/ui base components
2. **Create Shared Components**: For reusable functionality
3. **Build Feature Components**: For domain-specific logic
4. **Add Platform Components**: For IP²-specific patterns

### API Integration

1. **Define Types**: Add TypeScript interfaces
2. **Create Service**: Implement API methods
3. **Add Hooks**: Create React integration
4. **Handle Errors**: Implement error handling
5. **Export Service**: Add to barrel exports

## Benefits of This Structure

### 1. **Maintainability**
- Clear organization makes code easy to find and modify
- Domain separation reduces coupling
- Consistent patterns across the codebase

### 2. **Scalability**
- Easy to add new domains and features
- Component reusability reduces development time
- Modular architecture supports team collaboration

### 3. **Developer Experience**
- Intuitive file organization
- Type safety throughout the stack
- Consistent import patterns

### 4. **Performance**
- Lazy loading of domain modules
- Efficient component reuse
- Optimized build output

### 5. **Testing**
- Clear separation of concerns
- Mockable service layer
- Testable component hierarchy

## Migration and Refactoring

### Current State
The project has been organized according to this structure with:
- All pages moved to domain folders
- Components organized by purpose
- API services grouped by domain
- Consistent import patterns

### Future Improvements
1. **Add absolute imports** with path mapping
2. **Implement lazy loading** for domain modules
3. **Add component documentation** with Storybook
4. **Create shared design tokens** for consistency
5. **Add automated testing** for critical paths

## Best Practices

### File Naming
- Use PascalCase for components: `KPICard.tsx`
- Use camelCase for utilities: `designSystem.ts`
- Use kebab-case for assets: `india-post-logo.png`

### Component Structure
- One component per file
- Export component as default when single export
- Use named exports for multiple exports
- Include JSDoc comments for complex components

### Service Structure
- Group related API calls in single service
- Use consistent naming patterns
- Include error handling in all methods
- Export service object with methods

### Import Organization
- External imports first
- Internal imports second
- Relative imports last
- Group by source (components, utils, etc.)

This structure provides a solid foundation for the India Post Intelligent Platform, supporting both current needs and future growth.