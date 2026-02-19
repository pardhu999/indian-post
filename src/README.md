# India Post Intelligent Platform (IP²)

A comprehensive AI-powered command and analytics platform for the Department of Posts, Government of India.

## Overview

The India Post Intelligent Platform (IP²) is a unified web application that consolidates all departmental operations—Mail, Banking, and Citizen Services—under a single AI-powered command and analytics system.

## Features

### 🏠 **Home Dashboard**
- Real-time operational KPIs and metrics
- AI-powered natural language search
- Live delivery trends and sentiment analysis
- Regional performance overview
- AI activity feed with alerts

### 🧩 **AI Agent Studio**
- Visual node-based agent builder
- Drag-and-drop workflow creation
- Pre-built agent templates (OCR, Document Generator, Complaint Resolver)
- Real-time testing and deployment
- Performance monitoring

### 🤖 **AI Agent Builder** (PYX / end-to-end pipeline)
End-to-end flow: Intent → Blueprint → Code Gen → SCM → Build & Deploy → Deployment Details. Uses `src/api/services/ai-ml/aiAgentApi.ts`.

- **Intent Understanding**: Natural language → requirements, suggested data sources (`understandIntent`, `generatePlanning`)
- **Blueprint Planning**: Architecture and dependencies; Lottie + cycling messages while generating blueprint/code
- **Code Generation**: Generated source, config, deployment artifacts (`generateCode`); Lottie + cycling messages on "Committing to SCM..."
- **SCM Operations**: Commit to version control (`scmCommit`); Lottie + cycling messages on "Proceed to Build & Deploy"
- **Build & Deploy**: Name agent (hyphenated format e.g. `app-name`), view build logs (Copy button; selection/copy disabled in log area), trigger deploy; Lottie + cycling messages on "View Deployment Details"
- **Deployment Details**: Status, Public URL (click opens after 30s loading animation + countdown), deployment metadata, observability link

**Screens:** IntentUnderstandingScreen, BlueprintPlanningScreen, CodeGenerationScreen, SCMScreen, BuildDeployScreen, DeploymentDetailsScreen. **Step navigation:** Forward-only after submitting the prompt (no Back button on Blueprint/Code Gen; sidebar only allows current step; cannot go back to previous steps).

### 🧪 **ML Notebook**
- Integrated notebook environment for experiments
- Code, markdown, and output cells
- Dataset upload and preview
- Inline charts and visualizations
- Model training and evaluation workspace

### 🗄️ **Database Connections Hub**
- Centralized database management
- Real-time health monitoring
- Connection testing and sync status
- Activity logging
- Multi-database support (PostgreSQL, MongoDB, MySQL, Oracle)

### 💬 **Complaint Resolver Dashboard**
- AI-driven complaint automation
- Sentiment trend analysis
- Auto-resolution tracking
- Geographic distribution heatmap
- Escalation management

### 📊 **Data Analytics & NLP Explorer**
- Natural language query interface
- Auto-generated visualizations
- AI-powered insights
- Multi-departmental performance tracking
- Exportable reports

### 📃 **Document Generator Agent**
- AI-powered template generation
- Government-standard letterheads
- Multiple document types (RFP, RTI, Legal, Tender)
- Editable previews
- PDF export

### 💭 **Unified RAG Console**
- Conversational AI interface
- Multi-source knowledge querying
- Confidence scoring
- Source citations
- Context-aware responses

### 🔍 **Fraud & Anomaly Detection**
- Real-time monitoring
- Machine learning-based detection
- Visual anomaly heatmaps
- Explainable AI insights
- Alert management

### 🧰 **App Builder Studio**
- Low-code application creator
- Drag-and-drop components
- Workflow automation
- Department-level tools
- Internal app publishing

### 🛡️ **Governance & Access Control**
- Role-based permissions
- User management
- Audit logging
- Compliance monitoring
- Session tracking

### ⚙️ **Settings & Profile**
- User profile management
- Notification preferences
- Theme customization
- Security settings
- Multi-language support

## Design System

### Colors
- **Primary**: #C21807 (India Post Red)
- **Secondary**: #0B1B34 (Deep Navy Blue)
- **Accent**: #F5C518 (Golden Yellow)
- **Success**: #2E7D32
- **Error**: #D32F2F
- **Warning**: #FBC02D
- **Info**: #1976D2

### Typography
- **Font Family**: Inter, Noto Sans
- **H1**: 32px/40px, Bold
- **H2**: 24px/32px, Semi-bold
- **H3**: 20px/28px, Medium
- **Body**: 16px/24px, Regular

### Spacing
- Based on 4px modular scale
- xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px, 2xl: 32px, 3xl: 48px

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build**: Vite 6.x
- **Styling**: Tailwind CSS v4.1
- **Charts**: Recharts
- **UI Components**: Shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Routing**: React Router DOM v7

## Project Structure

```
src/
├── api/                   # API integration layer
│   ├── config/            # client, constants, serviceUrls
│   ├── services/          # Domain-organized services
│   │   ├── core/          # dashboard.service
│   │   ├── ai-ml/         # agents.service, aiAgentApi (Agent Builder)
│   │   ├── database/      # connections.service
│   │   ├── credential/    # integrationapi
│   │   ├── customer-hrms/ # complaints.service
│   │   ├── rag/           # ragconsoleapi
│   │   ├── mlnote/        # mlnotebookapi
│   │   ├── gateway/       # serviceRegistry
│   │   └── analyticsapi
│   ├── hooks/             # useApi (useApiQuery, useApiMutation)
│   ├── types/             # common.ts
│   └── errors/            # handler.ts
├── components/
│   ├── features/          # ai-agent/, ml-notebook/
│   ├── ip2/               # KPICard, PageHeader, SearchBar, Sidebar, StatusBadge, etc.
│   ├── layouts/           # MainLayout
│   ├── loading/           # AIAgent, Database, MLNotebook loading screens
│   ├── shared/            # DonutChart, LoadingScreen, ModuleLoader, PillButton, StepCard
│   ├── ui/                # Shadcn UI components (50+ components)
│   └── figma/             # ImageWithFallback
├── pages/                 # Domain-organized pages
│   ├── core/              # Dashboard, Analytics, Settings, Integrations
│   ├── ai-ml/             # AIAgentStudio, AppBuilder, DocumentGenerator, FraudDetection,
│   │                      # MLNotebook, MLNotebookIntegrated, PYXAgentBuilder, RAGConsole
│   ├── ai-agent-builder/  # AIAgentsRedesign, IntentUnderstandingScreen, BlueprintPlanningScreen,
│   │                      # CodeGenerationScreen, SCMScreen, BuildDeployScreen, etc.
│   ├── auth/              # Login
│   ├── database/          # DatabaseHub, DatabaseManagement, TableViewer
│   ├── mail-logistics/    # FleetManagement, LastMileDelivery, MailSortingCenter, RouteOptimization
│   ├── banking-finance/   # AccountServices, AuditCompliance, InsuranceServices, LoanDisbursement,
│   │                      # RevenueCollection, TransactionProcessing
│   ├── customer-hrms/     # ComplaintManagement, ComplaintsDashboard, CustomerEngagement,
│   │                      # EmployeeOnboarding, FeedbackCollection, PerformanceReviews, QueryResolution
│   └── governance/       # Governance, DepartmentDetail, PerformanceDetail
├── utils/
│   ├── designSystem.ts    # Design tokens and constants
│   ├── clipboard.ts
│   ├── credentialDefinitions.ts
│   ├── databaseHierarchy.ts
│   ├── oauth.ts
│   └── performance.ts
├── styles/
│   └── globals.css
├── App.tsx
└── main.tsx
```

## Usage

The application uses a sidebar navigation system. Click on any menu item to navigate between different modules:

1. **Home Dashboard** - Overview of all operations
2. **AI Agent Studio** - Build and deploy AI agents
3. **ML Notebook** - Experiment with models and data
4. **Database Hub** - Manage data connections
5. **Complaints** - Monitor and resolve complaints
6. **Analytics** - Generate insights from data
7. **Documents** - Create official documents
8. **RAG Console** - Conversational knowledge search
9. **Fraud Detection** - Monitor anomalies
10. **App Builder** - Create internal tools
11. **Governance** - Manage access and permissions
12. **Settings** - Configure preferences

## Key Features

### Reusable Components
- KPICard - Metric display cards with icons
- PageHeader - Consistent page titles with actions
- SearchBar - AI-powered search with NLP
- StatusBadge - Color-coded status indicators
- Sidebar - Navigation menu

### Responsive Design
- Desktop-first approach
- Grid-based layouts
- Flexible components
- Mobile-ready

### Engineering Best Practices
- Semantic HTML
- Component architecture
- TypeScript for type safety
- Modular code structure
- Reusable utilities
- Clean, maintainable code

## Recent updates (AI Agent Builder)

- **Loading overlays**: Lottie animations on Code Gen (Committing to SCM), SCM (Proceed to Build & Deploy), Build & Deploy (View Deployment Details), with cycling status messages.
- **Build Logs**: Single "Copy" button copies full log; text selection and context-menu copy disabled in the log area.
- **App/Agent name**: Helper text and placeholder state hyphenated format (e.g. `customer-support-agent`); `slugifyAppId` converts input to `app_id` for deployment.
- **Public URL**: Clicking the deployment Public URL shows a 30-second Lottie loading screen with countdown, then opens the URL in a new tab.
- **Step navigation**: After submitting the prompt (Intent), user cannot go back: no Back button on Blueprint/Code Gen screens; sidebar allows only the current (active) step to be clicked; completed steps are not navigable.

## Development

The application integrates with backend APIs (see `API_INTEGRATION.md`, `API_UPDATE_SUMMARY.md`). To extend:

1. Add or update API services under `src/api/services/` (by domain)
2. Use `useApiQuery` / `useApiMutation` from `src/api/hooks/useApi.ts` in components
3. Add new pages under the appropriate domain in `src/pages/` and register routes in `App.tsx`
4. Add navigation items in `components/ip2/Sidebar.tsx` as needed

## License

Government of India - Department of Posts
