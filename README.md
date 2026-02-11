# India Post Intelligent Platform (IP²)

A comprehensive AI-powered command and analytics platform for the Department of Posts, Government of India, based on the "Final Design of India Post" Figma design.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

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

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://192.168.100.212:8000
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS v4.1.18
- **UI Components**: Shadcn/ui + Radix UI
- **Charts & Visualization**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM v7
- **Form Handling**: React Hook Form
- **State Management**: React Hooks + Custom API hooks

## 📁 Project Structure

The application is organized by business domains and feature areas:

```
src/
├── api/                    # API integration layer
├── components/             # Reusable UI components
│   ├── features/          # Feature-specific components
│   ├── ip2/               # Platform-specific components
│   ├── shared/            # Shared components
│   └── ui/                # Base UI components (Shadcn)
├── pages/                  # Application pages by domain
│   ├── core/              # Dashboard, Analytics, Settings
│   ├── ai-ml/             # AI/ML features
│   ├── database/          # Database management
│   ├── mail-logistics/    # Mail & logistics operations
│   ├── banking-finance/   # Banking & financial services
│   ├── customer-hrms/     # Customer service & HR
│   └── governance/        # Governance & compliance
├── utils/                  # Utility functions
└── styles/                 # Global styles
```

## 🎯 Key Features

### Core Platform
- **Dashboard**: Real-time KPIs, metrics, and operational overview
- **Analytics**: Data visualization and insights
- **Settings**: User preferences and system configuration
- **Integrations**: External system connections

### AI/ML Capabilities
- **AI Agent Builder**: End-to-end agent creation from natural language—Intent Understanding → Blueprint Planning → Code Generation → SCM Commit
- **AI Agent Studio**: Visual workflow builder for AI agents
- **ML Notebook**: Integrated development environment
- **Document Generator**: AI-powered document creation
- **RAG Console**: Conversational knowledge search
- **Fraud Detection**: Anomaly detection and monitoring
- **App Builder**: Low-code application development

### Domain-Specific Modules
- **Mail & Logistics**: Fleet management, route optimization, sorting centers
- **Banking & Finance**: Account services, loans, insurance, compliance
- **Customer & HRMS**: Complaint management, employee onboarding, performance
- **Database Management**: Connection hub, table viewer, health monitoring
- **Governance**: Access control, audit trails, compliance monitoring

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Code Organization

- **Domain-driven structure**: Pages and components organized by business domain
- **Feature-based components**: Reusable components grouped by feature area
- **Type-safe API layer**: Full TypeScript support with custom hooks
- **Design system**: Consistent styling with Tailwind CSS and design tokens

### Adding New Features

1. Create page components in appropriate domain folder (`src/pages/domain/`)
2. Add reusable components in `src/components/features/` or `src/components/shared/`
3. Create API services in `src/api/services/domain/`
4. Update routing in `App.tsx`
5. Add navigation items in `Sidebar.tsx`

## 📚 Documentation

- **[Project Structure](PROJECT_STRUCTURE.md)**: Detailed codebase organization
- **[API Integration](API_INTEGRATION.md)**: API layer architecture and usage
- **[API Update Summary](API_UPDATE_SUMMARY.md)**: Recent API changes (AI Agent Builder, Analytics)
- **[Application Features](src/README.md)**: Feature overview and design system
- **[API Services](src/api/README.md)**: Detailed API integration guide

## 🎨 Design System

### Colors
- **Primary**: #C21807 (India Post Red)
- **Secondary**: #0B1B34 (Deep Navy Blue)
- **Accent**: #F5C518 (Golden Yellow)

### Typography
- **Font**: Inter, Noto Sans
- **Responsive scaling**: 16px base with modular scale

### Components
- Built on Shadcn/ui and Radix UI primitives
- Consistent spacing using 4px grid system
- Accessible and responsive design

## 🔗 External References

- **Figma Design**: [Final Design of India Post](https://www.figma.com/design/XTixlPPjbEOvvvxopFet2M/Final-Design-of-India-post)
- **API Gateway**: http://192.168.100.212:8000
- **AI Agent Builder API**: http://20.62.136.115 (intent, planning, codegen, scm)

## 📄 License

Government of India - Department of Posts