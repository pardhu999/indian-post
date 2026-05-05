# India Post Intelligent Platform (IP²)

A comprehensive AI-powered command and analytics platform for the Department of Posts, Government of India, based on the "Final Design of India Post" Figma design.

## Quick Start

### Prerequisites

- **Node.js** 18+
- **npm** (or yarn / pnpm)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd india-post
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment configuration**  
   Create a `.env` file in the root (optional). The app can use defaults from `src/api/config/constants.ts`:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   App runs at **http://localhost:3000** (see `vite.config.ts`).

5. **Build for production**
   ```bash
   npm run build
   ```
   Output is in the `dist/` folder.

## Tech Stack

| Area | Technology |
|------|------------|
| **Framework** | React 18 + TypeScript |
| **Build** | Vite 6.x |
| **Styling** | Tailwind CSS v4 |
| **UI** | Shadcn/ui + Radix UI |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Routing** | React Router DOM v7 |
| **Data fetching & cache** | TanStack React Query v5 |
| **HTTP** | Axios (API layer), native `fetch` (analytics ETL/NLP-SQL) |
| **Forms** | React Hook Form |
| **Animation** | Motion (Framer Motion) |
| **Notifications** | Sonner (toast) |
| **Export** | jsPDF, html2canvas, xlsx |

## Project Structure

```
src/
├── api/                    # API integration layer
│   ├── config/             # constants.ts, serviceUrls.ts, client.ts
│   ├── analytics/          # quickInsightsApi.ts, quickInsightsQueries.ts (React Query)
│   ├── services/           # Domain services (database, ai-ml, gateway, credential, rag, mlnote, core)
│   ├── hooks/               # useApi
│   ├── errors/              # Error handling
│   └── types/
├── components/             # Reusable UI components
│   ├── ui/                 # Shadcn base components
│   ├── ip2/                # Platform components (KPICard, Sidebar, etc.)
│   ├── features/           # Feature-specific components
│   ├── layouts/            # MainLayout
│   └── loading/            # Loading screens
├── config/                 # App config (e.g. databaseSources)
├── pages/                  # Application pages by domain
│   ├── core/               # Dashboard, Analytics, Settings, Integrations
│   ├── analytics-studio/   # Analytics Studio (mode → data source → tables → studio → pinned)
│   ├── ai-ml/              # PYX Agent, ML Notebook, RAG, Document Gen, Fraud, App Builder
│   ├── ai-agent-builder/   # Agent builder (Intent → Blueprint → Code → SCM → Build & Deploy → Deployment)
│   ├── auth/               # Login
│   ├── database/           # DatabaseHub, TableViewer, DatabaseManagement
│   ├── mail-logistics/     # Mail sorting, Fleet, Last mile, Route optimization
│   ├── banking-finance/    # Account, Transaction, Loan, Revenue, Insurance, Audit
│   ├── customer-hrms/     # Complaints, Query resolution, Engagement, Onboarding, Feedback, Performance
│   └── governance/         # Governance, Department/Performance detail
├── utils/
├── App.tsx                 # Routes and app shell
└── main.tsx                # Entry (QueryClientProvider, BrowserRouter)
```

## Key Features

### Core Platform

- **Dashboard** – Real-time KPIs, metrics, and operational overview
- **Analytics** – Entry to Analytics Studio (Quick Insights / Modeling)
- **Settings** – User preferences and system configuration
- **Integrations** – External system connections

### Analytics Studio

- **Mode selection** – Quick (single DB) or Modeling (multi-DB)
- **Data source** – Connect PostgreSQL and other sources; session-based ETL
- **Table selection** – Select tables; extract metadata; **@ table mention** in modeling (type `@` in query to insert table names)
- **Quick Insights / Studio** – Natural-language questions → NLP-to-SQL; pin results to dashboards
- **Pinned dashboards** – View and manage pinned widgets (stored in memory + localStorage)

### AI/ML

- **AI Agent Builder** – Intent → Blueprint → Code Gen → SCM → Build & Deploy → Deployment Details; Lottie loading overlays, cycling messages, build logs copy, hyphenated app name, Public URL 30s loading; forward-only step navigation after prompt (see [src/README.md](src/README.md)).
- **ML Notebook** – Integrated development environment
- **RAG Console** – Conversational knowledge search
- **Document Generator**, **Fraud Detection**, **App Builder**

### Domain Modules

- **Database** – Connection hub, table viewer, health monitoring
- **Mail & Logistics** – Fleet, last mile, route optimization, sorting
- **Banking & Finance** – Accounts, transactions, loans, insurance, audit
- **Customer & HRMS** – Complaints, resolution, engagement, onboarding, performance
- **Governance** – Access, audit, compliance

## Development

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **dev** | `npm run dev` | Start Vite dev server (http://localhost:3000) |
| **build** | `npm run build` | Production build to `dist/` |

### Code Organization

- **Domain-driven structure** – Pages and components by business domain
- **React Query** – Server state for analytics (databases, tables, metadata); cached when navigating
- **Type-safe API** – TypeScript throughout; types in API modules
- **Design system** – Tailwind CSS; Shadcn/ui; design tokens

### Adding New Features

1. Add page under `src/pages/<domain>/`
2. Register route in `App.tsx`
3. Add navigation in MainLayout / Sidebar
4. Add API in `src/api/services/<domain>/` or `src/api/analytics/` as appropriate
5. Use React Query hooks for server data (see `src/api/analytics/quickInsightsQueries.ts`)

## Documentation

| Document | Description |
|----------|-------------|
| [DEVELOPER.md](DEVELOPER.md) | Developer guide: setup, architecture, conventions |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Detailed codebase organization |
| [API_INTEGRATION.md](API_INTEGRATION.md) | API layer and gateway |
| [API_UPDATE_SUMMARY.md](API_UPDATE_SUMMARY.md) | Recent API changes |
| [src/README.md](src/README.md) | Application features and design system |
| [src/api/README.md](src/api/README.md) | API services and usage |

## Design System

- **Primary**: #C21807 (India Post Red)
- **Secondary**: #0B1B34 (Deep Navy Blue)
- **Accent**: #F5C518 (Golden Yellow)
- **Analytics / CTAs**: #0052FF (blue)

Typography and spacing use design tokens and Tailwind; components from Shadcn/ui and Radix UI.

## External References

- **Figma**: [Final Design of India Post](https://www.figma.com/design/XTixlPPjbEOvvvxopFet2M/Final-Design-of-India-post)
- **API base URL**: Configure in `.env` (`VITE_API_BASE_URL`) or `src/api/config/constants.ts` (`BASE_API_URL`)

## License

Government of India – Department of Posts
# indian-post # indian-post
# indian-post
