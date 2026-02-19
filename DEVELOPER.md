# India Post Intelligent Platform (IP²) – Developer Guide

This guide is for developers working on the IP² codebase. It covers setup, architecture, conventions, and how to add or change features.

---

## Table of Contents

1. [Prerequisites & Setup](#prerequisites--setup)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Key Modules](#key-modules)
5. [API Layer](#api-layer)
6. [State & Data Fetching](#state--data-fetching)
7. [Coding Conventions](#coding-conventions)
8. [Adding New Features](#adding-new-features)
9. [Environment & Configuration](#environment--configuration)
10. [Build & Scripts](#build--scripts)
11. [Related Documentation](#related-documentation)

---

## Prerequisites & Setup

### Required

- **Node.js** 18+
- **npm** (or yarn / pnpm)

### Local Setup

```bash
# Clone the repository
git clone <repository-url>
cd india-post

# Install dependencies
npm install

# Optional: create .env (see Environment & Configuration)
# VITE_API_BASE_URL=http://localhost:8000

# Start development server (http://localhost:3000)
npm run dev
```

### First-Time Run

1. Optionally set `VITE_API_BASE_URL` in `.env` or use the default in `src/api/config/constants.ts` (`BASE_API_URL`).
2. Run `npm run dev` and open the app; login, analytics, and database features call the configured backend.

---

## Tech Stack

| Area | Technology |
|------|------------|
| **Framework** | React 18 + TypeScript |
| **Build** | Vite 6.x |
| **Styling** | Tailwind CSS v4 |
| **UI primitives** | Radix UI, Shadcn/ui |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Routing** | React Router DOM v7 |
| **Data fetching / cache** | TanStack React Query v5 |
| **HTTP** | Axios (API layer), native `fetch` (analytics ETL/NLP-SQL) |
| **Forms** | React Hook Form |
| **Animation** | Motion (Framer Motion) |
| **Notifications** | Sonner (toast) |
| **PDF/Export** | jsPDF, html2canvas |
| **Sheets** | xlsx |

---

## Project Structure

```
india-post/
├── src/
│   ├── api/                    # API layer
│   │   ├── config/             # constants.ts, serviceUrls.ts, client.ts
│   │   ├── analytics/          # quickInsightsApi.ts, quickInsightsQueries.ts (React Query)
│   │   ├── services/           # Domain services
│   │   │   ├── database/       # connections.service.ts
│   │   │   ├── ai-ml/          # aiAgentApi.ts, agents.service.ts
│   │   │   ├── gateway/        # serviceRegistry.ts
│   │   │   ├── credential/     # integrationapi.ts
│   │   │   ├── rag/            # ragconsoleapi.ts
│   │   │   ├── mlnote/         # mlnotebookapi.ts
│   │   │   ├── core/           # dashboard.service.ts
│   │   │   └── customer-hrms/  # complaints.service.ts
│   │   ├── hooks/              # useApi.ts
│   │   ├── errors/             # handler.ts
│   │   └── types/              # common.ts
│   ├── components/
│   │   ├── ui/                 # Shadcn base components
│   │   ├── ip2/                # Platform components (KPICard, Sidebar, etc.)
│   │   ├── features/           # Feature-specific (ai-agent, ml-notebook)
│   │   ├── layouts/            # MainLayout
│   │   └── loading/            # AIAgent, MLNotebook, Database loading screens
│   ├── config/                 # App config (e.g. databaseSources)
│   ├── pages/                  # Route-level pages by domain
│   │   ├── core/               # Dashboard, Analytics, Settings, Integrations
│   │   ├── analytics-studio/   # Analytics Studio flow
│   │   ├── ai-ml/              # PYX Agent, ML Notebook, RAG, Document Gen, Fraud, App Builder
│   │   ├── ai-agent-builder/   # Agent builder workflow
│   │   ├── auth/               # Login
│   │   ├── database/           # DatabaseHub, TableViewer, DatabaseManagement
│   │   ├── mail-logistics/     # Mail sorting, Fleet, Last mile, Route optimization
│   │   ├── banking-finance/    # Account, Transaction, Loan, Revenue, Insurance, Audit
│   │   ├── customer-hrms/      # Complaints, Query resolution, Engagement, etc.
│   │   └── governance/         # Governance, Department/Performance detail
│   ├── utils/
│   ├── App.tsx                 # Routes and app shell
│   └── main.tsx                # Entry (QueryClientProvider, BrowserRouter)
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── README.md
├── DEVELOPER.md                # This file
├── PROJECT_STRUCTURE.md
├── API_INTEGRATION.md
└── API_UPDATE_SUMMARY.md
```

For more detail, see **PROJECT_STRUCTURE.md**.

---

## Key Modules

### Analytics Studio (`src/pages/analytics-studio/`)

Multi-step flow: **Mode selection** → **Data source** → **Table selection** → **Studio** (Quick Insights or Modeling) → **Pinned dashboards**.

- **AnalyticsStudio.tsx** – Workflow steps, URL sync (`step=`, `mode=`, `session_id=`), state (selected DBs, tables, metadata, sessionId). Passes `initialSelectedTables` and `initialDatabaseSelections` when returning to table selection so previous selections are restored.
- **DataSourceManager.tsx** – Connect data sources; uses `useDatabasesQuery` (React Query).
- **TableSelectionNew.tsx** – Select tables; uses `useTablesQuery`, `useTablesMultiDbQuery`, `useExtractMetadataByDbIdQuery`, `useExtractMetadataMultiDbQuery`. Supports **@ table mention** in modeling (table list for the query input).
- **QuickInsightsWorkspace.tsx** – Ask questions, run NLP-to-SQL; when user types `@` in modeling mode, shows table list to insert table names into the question.
- **PinnedDashboard.tsx** – View and manage pinned widgets/dashboards; refresh and export actions.
- **analyticsPinnedStore.ts** – In-memory + localStorage for pinned widgets and dashboards.

### React Query (TanStack Query)

- **Provider**: `main.tsx` wraps the app with `QueryClientProvider` (defaults: `staleTime: 0`, `refetchOnWindowFocus: false`, `placeholderData` to keep previous data).
- **Hooks**: `src/api/analytics/quickInsightsQueries.ts` – `useTablesQuery`, `useTablesMultiDbQuery`, `useExtractMetadataByDbIdQuery`, `useExtractMetadataMultiDbQuery`.
- **Behavior**: Cached data is shown when navigating back (no loading flash); one request per query key. Uses `placeholderData: keepPreviousData` for tables/metadata. No background refetch interval; refetch when query key changes or explicit refetch.

### Database

- **DatabaseHub**, **TableViewer**, **DataSourceManager** – Use `src/api/services/database/connections.service.ts` and `src/api/analytics/quickInsightsApi.ts` for connections and ETL/NLP-SQL.

### AI Agent Builder

- **ai-agent-builder/** – Full pipeline: Intent → Blueprint → Code Gen → SCM → Build & Deploy → Deployment Details. Uses `src/api/services/ai-ml/aiAgentApi.ts` (understandIntent, generatePlanning, generateCode, scmCommit, build, deploy) and gateway/service registry where configured.
- **Screens**: IntentUnderstandingScreen, BlueprintPlanningScreen, CodeGenerationScreen, SCMScreen, BuildDeployScreen, DeploymentDetailsScreen (orchestrator: AIAgentsRedesign.tsx).
- **UX**: Lottie loading overlays with cycling messages on commit/build/deploy actions; build logs have a single Copy button (selection/copy disabled in log area); app name uses hyphenated format (e.g. `app-name`); Public URL click shows 30s loading then opens in new tab; step navigation is forward-only after the prompt (no Back on Blueprint/Code Gen, sidebar only current step clickable).

---

## API Layer

- **Base URL**: `src/api/config/constants.ts` (`BASE_API_URL`). Overridable via env `VITE_API_BASE_URL`.
- **Dynamic URLs**: `src/api/config/serviceUrls.ts` (and gateway registry if used).
- **Analytics / Quick Insights**: `src/api/analytics/quickInsightsApi.ts` – databases, tables, extract-metadata (single/multi-db), nlp-query (single/multi-db), connect database.
- **Domain services**: `src/api/services/` – database, ai-ml, gateway, credential, rag, mlnote, core, customer-hrms.

See **API_INTEGRATION.md** and **src/api/README.md** for details.

---

## State & Data Fetching

- **Server state**: Use **React Query** for server data (tables, metadata, databases). Use query keys and `placeholderData: keepPreviousData` to avoid loading flicker on navigation.
- **UI / workflow state**: React `useState` in workflow parents (e.g. `AnalyticsStudio`) for step, selected DBs, selected tables, sessionId; pass as props or initial values (e.g. `initialSelectedTables`, `initialDatabaseSelections`) when re-mounting children so previous selections persist when navigating back.
- **Pinned dashboards**: `analyticsPinnedStore.ts` (in-memory + localStorage).

---

## Coding Conventions

- **Components**: PascalCase files (e.g. `TableSelectionNew.tsx`). One main component per file; named exports.
- **Utilities / services**: camelCase files (e.g. `quickInsightsApi.ts`, `connections.service.ts`).
- **No `console.log` / `console.error`** in production paths; use toasts or error boundaries where appropriate.
- **Types**: Prefer TypeScript interfaces for props and API responses; keep types next to the API (e.g. in `quickInsightsApi.ts`) or in `api/types/`.
- **Imports**: Prefer relative paths; group: React → third-party → internal.

---

## Adding New Features

### New page

1. Add the page under `src/pages/<domain>/<PageName>.tsx`.
2. Register the route in `App.tsx`.
3. Add navigation in MainLayout / Sidebar (or relevant nav component).

### New API integration

1. Add types and functions in `src/api/services/<domain>/` or `src/api/analytics/` as appropriate.
2. For server state shared across screens, add a React Query hook in `quickInsightsQueries.ts` or a new `*Queries.ts` file and use it in the UI.
3. Use `constants.ts` or `serviceUrls.ts` for base URL and path constants.

### New reusable component

- **Generic UI**: `src/components/ui/` or shared components folder.
- **Platform (IP²)**: `src/components/ip2/`.
- **Feature-specific**: `src/components/features/<feature>/`.

---

## Environment & Configuration

- **Base API URL**: Set via env `VITE_API_BASE_URL` or edit `src/api/config/constants.ts` (`BASE_API_URL`).
- **Vite**: Only variables prefixed with `VITE_` are exposed to the client.
- Example `.env`:
  ```env
  VITE_API_BASE_URL=http://localhost:8000
  ```

---

## Build & Scripts

| Script | Command | Description |
|--------|--------|-------------|
| **dev** | `npm run dev` | Start Vite dev server (default port 3000) |
| **build** | `npm run build` | Production build to `dist/` |

---

## Related Documentation

- **README.md** – Project overview, quick start, features.
- **PROJECT_STRUCTURE.md** – Detailed folder and file organization.
- **API_INTEGRATION.md** – API architecture and gateway.
- **API_UPDATE_SUMMARY.md** – Recent API changes (e.g. AI Agent Builder, Analytics).
- **src/README.md** – Application features and design system.
- **src/api/README.md** – API usage and services.

---

## Design System (Quick Reference)

- **Primary**: #C21807 (India Post Red)
- **Secondary**: #0B1B34 (Deep Navy Blue)
- **Accent**: #F5C518 (Golden Yellow)
- **Analytics / actions**: #0052FF (blue) in Analytics Studio and many CTAs.

Typography and spacing follow the design tokens and Tailwind setup in the repo.
