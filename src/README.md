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

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4.0
- **Charts**: Recharts
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React

## Project Structure

```
/
├── components/
│   ├── ip2/               # IP² specific components
│   │   ├── KPICard.tsx
│   │   ├── PageHeader.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Sidebar.tsx
│   │   └── StatusBadge.tsx
│   └── ui/                # Shadcn UI components
├── pages/                 # Main application pages
│   ├── Dashboard.tsx
│   ├── AIAgentStudio.tsx
│   ├── DatabaseHub.tsx
│   ├── ComplaintsDashboard.tsx
│   ├── Analytics.tsx
│   ├── DocumentGenerator.tsx
│   ├── RAGConsole.tsx
│   ├── FraudDetection.tsx
│   ├── AppBuilder.tsx
│   ├── Governance.tsx
│   └── Settings.tsx
├── utils/
│   └── designSystem.ts    # Design tokens and constants
├── styles/
│   └── globals.css        # Global styles and CSS variables
└── App.tsx                # Main application entry point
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

## Development

This is a prototype/mockup application with simulated data. To extend it:

1. Replace mock data with real API calls
2. Implement backend integration
3. Add authentication/authorization
4. Connect to actual databases
5. Deploy AI models
6. Add real-time data streaming

## License

Government of India - Department of Posts
