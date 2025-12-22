# India Post Intelligent Platform (IP²) - Project Structure

## Overview
This document describes the organized project structure for the India Post Intelligent Platform.

## Directory Structure

> This reflects the current `src/` codebase on disk.

```
src/
├── api/                      # API integration layer
│   ├── config/               # API configuration
│   │   ├── client.ts         # Axios instance with interceptors
│   │   └── constants.ts      # API endpoints and configuration
│   ├── services/             # API service files organized by domain
│   │   ├── core/             # Core services (dashboard KPIs)
│   │   │   └── dashboard.service.ts
│   │   ├── ai-ml/            # AI/ML services
│   │   │   ├── agents.service.ts
│   │   │   └── aiAgent.service.ts
│   │   ├── database/         # Database services
│   │   │   └── connections.service.ts
│   │   ├── customer-hrms/    # Customer & HRMS services
│   │   │   └── complaints.service.ts
│   │   ├── credential/       # External credential / integration APIs
│   │   │   └── integrationapi.ts
│   │   ├── rag/              # RAG console integration APIs
│   │   │   └── ragconsoleapi.ts
│   │   └── index.ts          # Barrel exports for all services
│   ├── types/                # TypeScript types and interfaces
│   │   └── common.ts         # Common API types
│   ├── hooks/                # React hooks for API calls
│   │   └── useApi.ts         # Custom hooks (useApiQuery, useApiMutation)
│   ├── errors/               # Error handling
│   │   └── handler.ts        # Error handling utilities
│   ├── index.ts              # Main export file
│   └── README.md             # API documentation
│
├── assets/                   # Static image assets
│   └── *.png
│
├── components/
│   ├── features/             # Feature-specific components
│   │   ├── ai-agent/         # AI Agent Studio components
│   │   │   ├── AgentCard.tsx
│   │   │   ├── LogConsole.tsx
│   │   │   ├── MetricWidget.tsx
│   │   │   └── NodeBlock.tsx
│   │   └── ml-notebook/      # ML Notebook components
│   │       ├── BottomConsole.tsx
│   │       ├── DeploymentModal.tsx
│   │       ├── MLLeftSidebar.tsx
│   │       ├── MLRightSidebar.tsx
│   │       └── NotebookCell.tsx
│   ├── ip2/                  # IP² platform-specific components
│   │   ├── AIInsightsPanel.tsx
│   │   ├── BreadcrumbNav.tsx
│   │   ├── BulkActions.tsx
│   │   ├── CommandPalette.tsx
│   │   ├── ContextualHelp.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ExportMenu.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── InfoTooltip.tsx
│   │   ├── KPICard.tsx
│   │   ├── MobileNav.tsx
│   │   ├── PageHeader.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── StatusBadge.tsx
│   │   └── TreeView.tsx
│   ├── layouts/              # Layout components
│   │   └── MainLayout.tsx
│   ├── loading/              # Loading screen components
│   │   ├── AIAgentLoadingScreen.tsx
│   │   ├── DatabaseLoadingScreen.tsx
│   │   └── MLNotebookLoadingScreen.tsx
│   ├── shared/               # Shared/reusable components
│   │   ├── DonutChart.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── ModuleLoader.tsx
│   │   ├── PillButton.tsx
│   │   └── StepCard.tsx
│   ├── ui/                   # Shadcn UI components (base components)
│   │   └── [all Shadcn components]
│   └── figma/                # Figma-related components
│       └── ImageWithFallback.tsx
│
├── imports/                  # Layout imports and helper composites
│   ├── 1440WDark.tsx
│   ├── 1440WDark-updated.tsx
│   └── 1440WDark-enhanced.tsx
│
├── pages/                    # Application pages organized by domain
│   ├── core/                 # Core platform pages
│   │   ├── Analytics.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Integrations.tsx
│   │   └── Settings.tsx
│   ├── ai-ml/                # AI/ML feature pages
│   │   ├── AIAgentStudio.tsx
│   │   ├── AppBuilder.tsx
│   │   ├── DocumentGenerator.tsx
│   │   ├── FraudDetection.tsx
│   │   ├── MLNotebook.tsx
│   │   ├── MLNotebookIntegrated.tsx
│   │   ├── PYXAgentBuilder.tsx
│   │   └── RAGConsole.tsx
│   ├── database/             # Database management pages
│   │   ├── DatabaseHub.tsx
│   │   ├── DatabaseHubSplitPane.tsx
│   │   ├── DatabaseManagement.tsx
│   │   └── TableViewer.tsx
│   ├── mail-logistics/       # Mail & Logistics domain pages
│   │   ├── FleetManagement.tsx
│   │   ├── LastMileDelivery.tsx
│   │   ├── MailSortingCenter.tsx
│   │   └── RouteOptimization.tsx
│   ├── banking-finance/      # Banking & Finance domain pages
│   │   ├── AccountServices.tsx
│   │   ├── AuditCompliance.tsx
│   │   ├── InsuranceServices.tsx
│   │   ├── LoanDisbursement.tsx
│   │   ├── RevenueCollection.tsx
│   │   └── TransactionProcessing.tsx
│   ├── customer-hrms/        # Customer & HRMS domain pages
│   │   ├── ComplaintManagement.tsx
│   │   ├── ComplaintsDashboard.tsx
│   │   ├── CustomerEngagement.tsx
│   │   ├── EmployeeOnboarding.tsx
│   │   ├── FeedbackCollection.tsx
│   │   ├── PerformanceReviews.tsx
│   │   └── QueryResolution.tsx
│   └── governance/           # Governance & management pages
│       ├── DepartmentDetail.tsx
│       ├── Governance.tsx
│       └── PerformanceDetail.tsx
│
├── utils/                    # Utility functions
│   ├── clipboard.ts          # Clipboard utilities
│   ├── credentialDefinitions.ts  # Credential definitions
│   ├── databaseHierarchy.ts  # Database hierarchy utilities
│   ├── designSystem.ts       # Design system tokens
│   └── performance.ts        # Performance utilities
│
├── styles/                   # Global styles
│   └── globals.css
│
├── types/                    # Global shared types (currently minimal)
│   └── (placeholder)
│
├── docs/                     # Documentation files
│   ├── ALL_LOADING_SCREENS.md
│   ├── DATABASE_LOADING_SPEC.md
│   ├── DASHBOARD_ICONS_COMPARISON.md
│   ├── DASHBOARD_MODULE_ICONS.md
│   ├── DURATION_UPDATE.md
│   ├── LOADING_COMPARISON.md
│   ├── QUICK_MODULE_NAVIGATION.md
│   ├── QUICK_REFERENCE.md
│   ├── README.md
│   └── README_LOADING.md
│
├── guidelines/               # Development guidelines
│   └── Guidelines.md
│
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global CSS
```

## Organization Principles

### 1. **Pages Organization**
Pages are organized by **business domain/feature**:
- **core/**: Core platform functionality (Dashboard, Analytics, Settings, Integrations)
- **ai-ml/**: AI and Machine Learning features
- **database/**: Database management and operations
- **mail-logistics/**: Mail and logistics operations
- **banking-finance/**: Banking and financial services
- **customer-hrms/**: Customer service and HR management
- **governance/**: Governance, compliance, and management

### 2. **Components Organization**
Components are organized by **purpose and reusability**:
- **features/**: Feature-specific components grouped by feature area
- **ip2/**: Platform-specific reusable components
- **layouts/**: Layout components
- **loading/**: Loading screen components
- **shared/**: Shared/reusable components used across features
- **ui/**: Base UI components (Shadcn)
- **figma/**: Figma-related utilities

### 3. **Documentation**
All documentation files (`.md`) are centralized in the `docs/` folder for easy access and maintenance.

### 4. **Utilities**
Utility functions are kept flat in `utils/` as they are already well-organized by purpose.

## Import Paths

### Pages
All pages in subdirectories use relative paths:
```typescript
// From pages/core/Dashboard.tsx
import { KPICard } from '../../components/ip2/KPICard';
import { Button } from '../../components/ui/button';
```

### Components
Feature components reference shared components:
```typescript
// From components/features/ml-notebook/NotebookCell.tsx
import { Button } from '../../ui/button';
```

### App.tsx
Main app file uses organized imports:
```typescript
// Core Pages
import { Dashboard } from './pages/core/Dashboard';
import { Analytics } from './pages/core/Analytics';

// AI/ML Pages
import { AIAgentStudio } from './pages/ai-ml/AIAgentStudio';
```

## Benefits of This Structure

1. **Scalability**: Easy to add new features by creating new domain folders
2. **Maintainability**: Related files are grouped together
3. **Discoverability**: Clear organization makes it easy to find files
4. **Separation of Concerns**: Domain-specific code is isolated
5. **Reusability**: Shared components are clearly separated from feature-specific ones

## Migration Notes

All import paths have been updated to reflect the new structure. The application should work exactly as before, but with a much more organized codebase.

