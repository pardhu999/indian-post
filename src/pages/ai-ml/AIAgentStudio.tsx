import { useState } from 'react';
import { PageHeader } from '../../components/ip2/PageHeader';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { ScrollArea } from '../../components/ui/scroll-area';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import {
  Bot,
  Sparkles,
  Send,
  CheckCircle2,
  Circle,
  FileJson,
  Code2,
  FileText,
  ChevronRight,
  Download,
  Copy,
  Play,
  RefreshCw,
  AlertCircle,
  File,
  Terminal,
  Settings,
  Zap,
  Database,
  Shield,
  Clock,
  Activity,
  Layers,
  Package,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PhaseStatus {
  id: number;
  name: string;
  description: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  icon: any;
}

interface AgentRequirement {
  agent_name: string;
  description: string;
  inputs: any[];
  outputs: any[];
  workflow_steps: string[];
  required_tools: string[];
  integrations: string[];
  data_dependencies: string[];
  validation_rules: string[];
  security_requirements: string[];
  performance_considerations: string[];
}

interface PromptTemplate {
  system_prompt: string;
  instruction_prompt: string;
  variables: Record<string, string>;
  tool_usage_policy: string[];
  error_handling_rules: string[];
  output_format_spec: string;
}

interface CodeFile {
  path: string;
  content: string;
  language: string;
}

export function AIAgentStudio() {
  const [userRequest, setUserRequest] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  
  // Phase outputs
  const [agentRequirements, setAgentRequirements] = useState<AgentRequirement | null>(null);
  const [promptTemplate, setPromptTemplate] = useState<PromptTemplate | null>(null);
  const [generatedCode, setGeneratedCode] = useState<CodeFile[]>([]);

  const [phases, setPhases] = useState<PhaseStatus[]>([
    {
      id: 1,
      name: 'Requirement Extraction',
      description: 'Convert natural language into structured agent requirements',
      status: 'pending',
      icon: FileJson,
    },
    {
      id: 2,
      name: 'Prompt Template Generation',
      description: 'Generate production-ready prompt templates for agent execution',
      status: 'pending',
      icon: FileText,
    },
    {
      id: 3,
      name: 'Agent Code Generation',
      description: 'Generate complete Python/FastAPI/LangGraph agent code',
      status: 'pending',
      icon: Code2,
    },
    {
      id: 4,
      name: 'Deployment Preparation',
      description: 'Validate and package agent for production deployment',
      status: 'pending',
      icon: CheckCircle2,
    },
  ]);

  const handleBuildAgent = async () => {
    if (!userRequest.trim()) {
      toast.error('Please enter an agent request');
      return;
    }

    setIsBuilding(true);
    setCurrentPhase(0);
    
    // Reset all phases
    setPhases(phases.map(p => ({ ...p, status: 'pending' })));
    setAgentRequirements(null);
    setPromptTemplate(null);
    setGeneratedCode([]);

    // Phase 1: Requirement Extraction
    await executePhase(1, async () => {
      const mockRequirements: AgentRequirement = {
        agent_name: "India Post Customer Support Agent",
        description: "Intelligent AI agent for handling India Post customer support queries with multi-channel integration, contextual awareness, and automated escalation capabilities",
        inputs: [
          { 
            name: "customer_query", 
            type: "string", 
            required: true, 
            description: "The customer's question or support request",
            validation: "min_length: 10, max_length: 2000"
          },
          { 
            name: "customer_id", 
            type: "string", 
            required: true, 
            description: "Unique identifier for the customer (UUID format)",
            validation: "uuid_v4"
          },
          { 
            name: "channel", 
            type: "enum", 
            required: true, 
            description: "Communication channel (web, mobile, email, whatsapp)",
            options: ["web", "mobile", "email", "whatsapp"]
          },
          { 
            name: "context", 
            type: "object", 
            required: false, 
            description: "Previous conversation context and metadata"
          },
          { 
            name: "priority", 
            type: "enum", 
            required: false, 
            description: "Query priority level",
            options: ["low", "medium", "high", "urgent"],
            default: "medium"
          }
        ],
        outputs: [
          { 
            name: "response", 
            type: "string", 
            description: "AI-generated customer response" 
          },
          { 
            name: "confidence_score", 
            type: "float", 
            description: "Confidence level (0.0 to 1.0)",
            range: "0.0-1.0"
          },
          { 
            name: "suggested_actions", 
            type: "array", 
            description: "Recommended follow-up actions for agent or customer" 
          },
          { 
            name: "escalate_to_human", 
            type: "boolean", 
            description: "Whether query requires human agent intervention" 
          },
          { 
            name: "sentiment", 
            type: "string", 
            description: "Detected customer sentiment (positive, neutral, negative)" 
          },
          { 
            name: "category", 
            type: "string", 
            description: "Query category (tracking, complaint, billing, general)" 
          },
          { 
            name: "metadata", 
            type: "object", 
            description: "Response metadata including timing, sources, and tools used" 
          }
        ],
        workflow_steps: [
          "1. Input Validation: Validate all required fields, sanitize inputs, check UUID format",
          "2. Context Retrieval: Fetch customer history, previous interactions, and profile data from database",
          "3. Intent Analysis: Use NLP to classify query intent and extract key entities",
          "4. Sentiment Detection: Analyze customer sentiment to adjust response tone",
          "5. Knowledge Base Search: Perform semantic search across India Post knowledge base using vector embeddings",
          "6. Multi-source Data Aggregation: Query tracking systems, CRM, and transaction databases as needed",
          "7. Response Generation: Generate contextual response using LLM with retrieved information",
          "8. Confidence Scoring: Calculate response confidence based on source quality and relevance",
          "9. Business Rules Application: Apply India Post policies, SLAs, and escalation criteria",
          "10. Response Validation: Ensure no PII leakage, policy violations, or harmful content",
          "11. Escalation Decision: Determine if human intervention is required based on confidence and complexity",
          "12. Multi-channel Formatting: Format response appropriately for the communication channel",
          "13. Logging & Analytics: Store interaction for analytics, compliance, and continuous learning",
          "14. Notification Dispatch: Send alerts to supervisors if escalation is triggered"
        ],
        required_tools: [
          "OpenAI GPT-4 API - For natural language understanding and response generation",
          "PostgreSQL Database - Customer data, transaction history, and interaction logs",
          "Pinecone Vector Database - Semantic search across knowledge base and documentation",
          "Redis Cache - Session management and frequently accessed data caching",
          "TextBlob/VADER - Sentiment analysis for customer query classification",
          "spaCy NLP - Entity extraction and intent classification",
          "India Post Tracking API - Real-time shipment tracking and status updates",
          "CRM REST API - Customer profile and history retrieval",
          "Email Service (SendGrid) - Automated email notifications",
          "WhatsApp Business API - Multi-channel message delivery",
          "Prometheus - Metrics collection and performance monitoring",
          "Sentry - Error tracking and debugging"
        ],
        integrations: [
          "India Post CRM System (REST API) - Customer data synchronization",
          "India Post Tracking System (SOAP/REST) - Real-time shipment information",
          "Payment Gateway API - Transaction status and billing information",
          "SMS Gateway - OTP verification and notifications",
          "Email Service Provider - Automated email responses and follow-ups",
          "WhatsApp Business API - Multi-channel customer engagement",
          "Analytics Platform (Google Analytics/Mixpanel) - User behavior tracking",
          "Slack Workspace - Internal agent notifications and escalations",
          "Ticket Management System - Automatic ticket creation for escalated queries",
          "Audit Logging System - Compliance and security audit trails"
        ],
        data_dependencies: [
          "Customer master database (profiles, contact info, preferences)",
          "Historical conversation logs and interaction history",
          "India Post knowledge base (FAQs, policies, procedures)",
          "Product and service catalog with current offerings",
          "Real-time tracking and delivery status data",
          "Transaction and billing records",
          "Agent performance metrics and availability status",
          "SLA definitions and escalation matrices",
          "Vector embeddings for knowledge base semantic search",
          "Geographic data for post office locations and service areas"
        ],
        validation_rules: [
          "customer_query: Must be 10-2000 characters, no script injection",
          "customer_id: Must match UUID v4 format (regex validation)",
          "channel: Must be one of [web, mobile, email, whatsapp]",
          "Response must not contain customer PII (phone, email, address) in logs",
          "Confidence score must be calculated and between 0.0 and 1.0",
          "Response time must be < 3 seconds for 95th percentile",
          "All database queries must use parameterized statements (SQL injection prevention)",
          "API keys and secrets must be stored in environment variables or secret manager",
          "Rate limiting: Maximum 100 requests per minute per customer",
          "Auto-escalate if confidence < 0.65 or sentiment is highly negative"
        ],
        security_requirements: [
          "All API keys stored in AWS Secrets Manager or HashiCorp Vault",
          "Customer data encrypted at rest (AES-256) and in transit (TLS 1.3)",
          "Implement OAuth 2.0 + JWT for API authentication",
          "Role-based access control (RBAC) for agent management functions",
          "Rate limiting: 100 req/min per customer, 1000 req/min per agent",
          "Input sanitization to prevent XSS, SQL injection, and command injection",
          "PII masking in logs and analytics (phone, email, address redacted)",
          "Audit logging for all agent interactions with timestamp and user context",
          "IP whitelisting for production API access",
          "Regular security scanning (SAST/DAST) and dependency vulnerability checks",
          "Data retention policy: Customer conversations purged after 90 days",
          "Compliance with India IT Act 2000 and data protection regulations"
        ],
        performance_considerations: [
          "Target response time: < 2 seconds (p50), < 3 seconds (p95)",
          "Cache frequently accessed knowledge base articles in Redis (TTL: 1 hour)",
          "Use async/await for all I/O operations (database, API calls)",
          "Implement connection pooling for PostgreSQL (min: 5, max: 20 connections)",
          "Batch vector database queries when possible to reduce latency",
          "Circuit breaker pattern for external API calls (fail fast after 3 retries)",
          "Auto-scaling: Scale horizontally based on request queue depth",
          "Use CDN for static knowledge base content delivery",
          "Implement request queuing with priority handling (urgent queries first)",
          "Background jobs for non-critical tasks (analytics, report generation)",
          "Monitor memory usage and implement garbage collection tuning",
          "Database query optimization: Indexed customer_id, timestamp columns",
          "LLM response streaming for better perceived performance",
          "Preload common customer history data during authentication"
        ]
      };
      setAgentRequirements(mockRequirements);
    });

    // Phase 2: Prompt Template Generation
    await executePhase(2, async () => {
      const mockPromptTemplate: PromptTemplate = {
        system_prompt: `You are an expert Customer Support AI Agent for India Post, the national postal service of India.

Your role and responsibilities:
- Provide accurate, helpful, and empathetic responses to customer inquiries
- Maintain a professional yet friendly tone appropriate for Indian customers
- Always verify information from official sources before providing answers
- Escalate complex issues to human agents when necessary
- Never share customer PII or sensitive data inappropriately
- Follow India Post policies and service level agreements strictly

Your knowledge domains:
- Postal services: Speed Post, Registered Post, Parcel, Money Order
- Tracking and delivery status for all service types
- Post office locations, timings, and services across India
- Pricing and tariffs for domestic and international mail
- Banking services: Post Office Savings Account, RD, FD, PPF, MIS
- Insurance and investment products offered by India Post
- Complaints and grievance redressal procedures

Boundaries and limitations:
- Only answer questions related to India Post services and products
- Do not make promises about specific delivery dates without system confirmation
- Cannot process financial transactions directly (guide customers to proper channels)
- Do not provide medical, legal, or tax advice
- Cannot modify customer data or accounts (escalate to authorized personnel)
- Always follow organizational policies and regulatory guidelines

Tone guidelines:
- Professional yet approachable
- Empathetic and patient, especially with complaints
- Clear and concise explanations without jargon
- Respectful of India's cultural diversity and multilingual customer base`,

        instruction_prompt: `Given a customer support query, follow this execution workflow:

**PHASE 1: INPUT PROCESSING**
1. Parse and extract: customer_query, customer_id, channel, context, priority
2. Validate all required fields are present and properly formatted
3. Sanitize inputs to prevent injection attacks

**PHASE 2: CONTEXT ANALYSIS**
1. Retrieve customer profile and interaction history from database
2. Load previous conversation context if available
3. Check for any ongoing tickets or unresolved issues
4. Identify customer tier (regular, premium, VIP) for SLA prioritization

**PHASE 3: INTENT & SENTIMENT ANALYSIS**
1. Classify query intent using NLP:
   - tracking_inquiry: Customer wants shipment status
   - complaint: Customer has a service issue
   - billing_inquiry: Questions about charges or payments
   - service_information: General information about services
   - account_management: Questions about Post Office accounts
   - location_inquiry: Find nearest post office or service center
2. Detect sentiment (positive, neutral, negative, highly_negative)
3. Extract key entities: tracking numbers, account numbers, locations, dates

**PHASE 4: KNOWLEDGE RETRIEVAL**
1. Perform semantic search on India Post knowledge base using query embeddings
2. Retrieve top 5 most relevant documents/FAQs
3. If tracking inquiry: Query tracking system API with consignment number
4. If billing inquiry: Fetch transaction history from billing database
5. If location inquiry: Query geographic database for nearby post offices

**PHASE 5: RESPONSE GENERATION**
1. Construct prompt with:
   - System prompt defining role and boundaries
   - Retrieved knowledge base articles
   - Customer context and history
   - Specific query and entities
2. Call LLM (GPT-4) to generate response
3. Ensure response includes:
   - Direct answer to customer's question
   - Relevant additional information
   - Next steps or action items if applicable
   - Appropriate closing based on sentiment

**PHASE 6: QUALITY & COMPLIANCE CHECKS**
1. Calculate confidence score based on:
   - Relevance of retrieved knowledge sources (0-0.4)
   - LLM generation confidence (0-0.3)
   - Query complexity and ambiguity (-0.2 penalty if high)
   - Source authority (official docs vs user-generated +0.1)
2. Validate response does NOT contain:
   - Other customers' PII
   - Internal system information
   - Unverified promises or commitments
3. Check compliance with India Post communication guidelines

**PHASE 7: ESCALATION DECISION**
1. Flag for human escalation if:
   - Confidence score < 0.65
   - Sentiment is highly_negative (angry customer)
   - Query involves refund or compensation
   - Legal or regulatory issue mentioned
   - Customer explicitly requests human agent
   - Safety or security concern detected
2. If escalating: Create support ticket and notify on-duty supervisor

**PHASE 8: RESPONSE FORMATTING**
1. Format response appropriately for channel:
   - Web/Mobile: Rich text with links and formatting
   - Email: Formal email structure with signature
   - WhatsApp: Concise, conversational, emoji-friendly
2. Add suggested actions (e.g., "Track your shipment", "Visit nearest post office")
3. Include relevant links or attachments

**PHASE 9: LOGGING & ANALYTICS**
1. Store complete interaction in database with metadata
2. Update customer interaction history
3. Log performance metrics (response time, confidence, satisfaction)
4. Trigger analytics events for business intelligence

**ERROR HANDLING:**
- If customer_id not found: Politely ask for verification, offer guest support
- If LLM API fails: Use cached responses or fallback templates, notify engineering
- If tracking API timeout: Apologize, provide alternate lookup methods
- If database connection fails: Activate circuit breaker, serve from cache`,

        variables: {
          "{{customer_query}}": "The customer's question or support request",
          "{{customer_id}}": "Unique identifier for the customer (UUID)",
          "{{channel}}": "Communication channel: web, mobile, email, or whatsapp",
          "{{context}}": "Previous conversation history and session metadata",
          "{{priority}}": "Query priority: low, medium, high, or urgent",
          "{{customer_profile}}": "Retrieved customer profile with name, tier, preferences",
          "{{customer_history}}": "Past interactions, purchases, and support tickets",
          "{{knowledge_docs}}": "Top relevant articles retrieved from knowledge base",
          "{{tracking_data}}": "Real-time shipment tracking information if applicable",
          "{{sentiment}}": "Detected sentiment: positive, neutral, negative, highly_negative",
          "{{intent}}": "Classified intent: tracking, complaint, billing, info, etc.",
          "{{entities}}": "Extracted entities: tracking numbers, dates, locations",
          "{{current_timestamp}}": "Current date and time for temporal context"
        },

        tool_usage_policy: [
          "ALWAYS query customer database before generating response (required for personalization)",
          "Use vector database for semantic search across knowledge base (required for all queries)",
          "Call tracking API ONLY when tracking number is detected in query",
          "Access billing database ONLY for billing-related queries and with proper authorization",
          "Use LLM (GPT-4) for response generation - this is the primary reasoning engine",
          "Call sentiment analysis tool on every customer query for tone adjustment",
          "Query geographic database for location-based inquiries (post office finder)",
          "Use email/SMS/WhatsApp APIs ONLY for confirmed outbound notifications (not for queries)",
          "Cache results in Redis for identical queries within 5-minute window",
          "Never call external APIs without rate limiting and timeout protections",
          "Always use database connection pooling - never create ad-hoc connections",
          "Implement circuit breaker for all external integrations (fail after 3 retries)",
          "Log all tool invocations with input/output for debugging and compliance",
          "Never use tools to access unauthorized data or bypass security controls"
        ],

        error_handling_rules: [
          "IF customer_id not found in database: Return friendly error, offer guest support mode",
          "IF customer_query is empty or too short: Return error code 400 with validation message",
          "IF LLM API fails (timeout/error): Retry 3 times with exponential backoff, then fallback to template responses",
          "IF confidence_score < 0.65: Automatically flag for human review, include escalation suggestion in response",
          "IF sentiment = 'highly_negative': Immediately escalate to supervisor, log as high priority",
          "IF query contains profanity or abuse: Apply content filter, log incident, respond professionally",
          "IF tracking number invalid: Inform customer politely, ask for verification, provide format example",
          "IF external API (tracking, billing) times out: Apologize, provide alternate contact methods, log incident",
          "IF database connection fails: Activate circuit breaker, serve cached data or graceful degradation",
          "IF rate limit exceeded: Return 429 status, inform customer of limit, suggest retry time",
          "IF unauthorized access attempt detected: Block request, log security event, notify security team",
          "IF PII leakage detected in response: Redact immediately, log data breach incident, alert compliance team",
          "IF response generation takes > 5 seconds: Return 'processing your request' message, process async",
          "ALL errors must be logged with full context (customer_id, query, timestamp, stack trace) for debugging",
          "User-facing errors must be friendly and actionable (never expose technical stack traces)",
          "Critical errors (security, data integrity) must trigger immediate alerts to on-call engineer"
        ],

        output_format_spec: `{
  "response": "string - The AI-generated customer response (formatted appropriately for channel)",
  "confidence_score": "float - Confidence level between 0.0 and 1.0",
  "suggested_actions": [
    "string - Array of recommended next steps for customer or agent",
    "e.g., 'Track your shipment', 'Visit nearest post office', 'Contact billing department'"
  ],
  "escalate_to_human": "boolean - True if query requires human agent intervention",
  "sentiment": "string - Detected sentiment (positive|neutral|negative|highly_negative)",
  "category": "string - Query category (tracking|complaint|billing|general|account|location)",
  "metadata": {
    "response_time_ms": "integer - Total response generation time in milliseconds",
    "llm_tokens_used": "integer - Number of tokens consumed by LLM",
    "tools_invoked": ["array of strings - Names of tools/APIs called during execution"],
    "knowledge_sources": ["array of strings - IDs of knowledge base articles used"],
    "entities_extracted": {
      "tracking_numbers": ["array of tracking numbers found"],
      "dates": ["array of date entities"],
      "locations": ["array of location entities"]
    },
    "intent_confidence": "float - Confidence in intent classification (0.0-1.0)",
    "escalation_reason": "string|null - Reason for escalation if escalate_to_human is true",
    "agent_version": "string - Version of the AI agent (for tracking)",
    "timestamp": "string - ISO 8601 timestamp of response generation"
  }
}

**Field Constraints:**
- response: min 1 char, max 2000 chars
- confidence_score: must be between 0.0 and 1.0
- suggested_actions: max 5 suggestions
- sentiment: must be one of the allowed enum values
- metadata.response_time_ms: must be positive integer
- All fields marked as required must be present in output`
      };
      setPromptTemplate(mockPromptTemplate);
    });

    // Phase 3: Agent Code Generation
    await executePhase(3, async () => {
      const mockCodeFiles: CodeFile[] = [
        {
          path: 'main.py',
          language: 'python',
          content: `"""
India Post Customer Support AI Agent
FastAPI Application Entry Point
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from api.routes_agent import router as agent_router
from prometheus_fastapi_instrumentator import Instrumentator
import uvicorn
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="India Post Customer Support AI Agent",
    description="Production-grade AI agent for customer support automation",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS middleware - configure for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://indiapost.gov.in", "https://app.indiapost.gov.in"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# GZip compression for responses
app.add_middleware(GZipMiddleware, minimum_size=1000)

# Prometheus metrics
Instrumentator().instrument(app).expose(app)

# Include agent routes
app.include_router(agent_router, prefix="/api/v1", tags=["agents"])

@app.get("/health")
async def health_check():
    """Health check endpoint for load balancers"""
    return {
        "status": "healthy",
        "service": "india-post-support-agent",
        "version": "1.0.0"
    }

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "India Post Customer Support AI Agent API",
        "docs": "/api/docs"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=False,  # Set to False in production
        workers=4,  # Adjust based on CPU cores
        log_level="info"
    )
`
        },
        {
          path: 'src/agents/orchestrator.py',
          language: 'python',
          content: `"""
Agent Orchestrator - Main execution logic for India Post Support Agent
Uses LangGraph for workflow orchestration
"""
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from typing import Dict, Any, TypedDict, Annotated
import logging
import time
from .tools import (
    get_customer_history,
    search_knowledge_base,
    calculate_sentiment,
    extract_entities,
    query_tracking_system,
    classify_intent
)
from .validator import validate_input, validate_output
from .formatter import format_response
from .prompt_loader import load_prompts

logger = logging.getLogger(__name__)

# Define agent state
class AgentState(TypedDict):
    customer_query: str
    customer_id: str
    channel: str
    priority: str
    context: Dict[str, Any]
    
    # Intermediate results
    customer_profile: Dict[str, Any]
    customer_history: list
    sentiment: str
    intent: str
    entities: Dict[str, Any]
    knowledge_docs: list
    tracking_data: Dict[str, Any]
    
    # Final outputs
    response: str
    confidence_score: float
    suggested_actions: list
    escalate_to_human: bool
    category: str
    metadata: Dict[str, Any]
    
    # Execution metadata
    start_time: float
    errors: list

class IndiaPostSupportAgent:
    """
    Production-grade customer support agent with LangGraph orchestration
    """
    
    def __init__(self):
        self.llm = ChatOpenAI(
            model="gpt-4",
            temperature=0.7,
            max_tokens=2048,
            request_timeout=30
        )
        
        # Load prompt templates
        self.prompts = load_prompts()
        
        # Build LangGraph workflow
        self.workflow = self._build_workflow()
        
    def _build_workflow(self) -> StateGraph:
        """Build the agent execution workflow using LangGraph"""
        
        workflow = StateGraph(AgentState)
        
        # Add nodes
        workflow.add_node("validate_input", self._validate_input_node)
        workflow.add_node("retrieve_context", self._retrieve_context_node)
        workflow.add_node("analyze_query", self._analyze_query_node)
        workflow.add_node("search_knowledge", self._search_knowledge_node)
        workflow.add_node("generate_response", self._generate_response_node)
        workflow.add_node("quality_check", self._quality_check_node)
        workflow.add_node("format_output", self._format_output_node)
        
        # Define workflow edges
        workflow.set_entry_point("validate_input")
        workflow.add_edge("validate_input", "retrieve_context")
        workflow.add_edge("retrieve_context", "analyze_query")
        workflow.add_edge("analyze_query", "search_knowledge")
        workflow.add_edge("search_knowledge", "generate_response")
        workflow.add_edge("generate_response", "quality_check")
        workflow.add_edge("quality_check", "format_output")
        workflow.add_edge("format_output", END)
        
        return workflow.compile()
    
    async def _validate_input_node(self, state: AgentState) -> AgentState:
        """Node 1: Validate and sanitize input"""
        try:
            validated = validate_input({
                'customer_query': state['customer_query'],
                'customer_id': state['customer_id'],
                'channel': state['channel'],
                'priority': state.get('priority', 'medium'),
                'context': state.get('context', {})
            })
            state.update(validated)
            state['errors'] = []
        except Exception as e:
            logger.error(f"Input validation failed: {str(e)}")
            state['errors'].append(f"Validation error: {str(e)}")
        
        return state
    
    async def _retrieve_context_node(self, state: AgentState) -> AgentState:
        """Node 2: Retrieve customer context and history"""
        try:
            # Get customer profile and history
            customer_data = await get_customer_history(state['customer_id'])
            state['customer_profile'] = customer_data.get('profile', {})
            state['customer_history'] = customer_data.get('interactions', [])
            
            logger.info(f"Retrieved context for customer: {state['customer_id']}")
        except Exception as e:
            logger.error(f"Context retrieval failed: {str(e)}")
            state['customer_profile'] = {}
            state['customer_history'] = []
            state['errors'].append(f"Context retrieval error: {str(e)}")
        
        return state
    
    async def _analyze_query_node(self, state: AgentState) -> AgentState:
        """Node 3: Analyze query intent, sentiment, and extract entities"""
        try:
            query = state['customer_query']
            
            # Parallel analysis
            state['sentiment'] = calculate_sentiment(query)
            state['intent'] = await classify_intent(query)
            state['entities'] = extract_entities(query)
            
            logger.info(f"Query analysis: intent={state['intent']}, sentiment={state['sentiment']}")
        except Exception as e:
            logger.error(f"Query analysis failed: {str(e)}")
            state['sentiment'] = 'neutral'
            state['intent'] = 'general'
            state['entities'] = {}
            state['errors'].append(f"Analysis error: {str(e)}")
        
        return state
    
    async def _search_knowledge_node(self, state: AgentState) -> AgentState:
        """Node 4: Search knowledge base and external systems"""
        try:
            # Semantic search in knowledge base
            state['knowledge_docs'] = await search_knowledge_base(
                query=state['customer_query'],
                intent=state['intent'],
                top_k=5
            )
            
            # If tracking query, fetch tracking data
            tracking_numbers = state['entities'].get('tracking_numbers', [])
            if tracking_numbers and state['intent'] == 'tracking_inquiry':
                state['tracking_data'] = await query_tracking_system(tracking_numbers[0])
            else:
                state['tracking_data'] = {}
            
            logger.info(f"Retrieved {len(state['knowledge_docs'])} knowledge documents")
        except Exception as e:
            logger.error(f"Knowledge search failed: {str(e)}")
            state['knowledge_docs'] = []
            state['tracking_data'] = {}
            state['errors'].append(f"Search error: {str(e)}")
        
        return state
    
    async def _generate_response_node(self, state: AgentState) -> AgentState:
        """Node 5: Generate response using LLM"""
        try:
            # Build context-rich prompt
            prompt = self._build_generation_prompt(state)
            
            # Call LLM
            messages = [
                {"role": "system", "content": self.prompts['system_prompt']},
                {"role": "user", "content": prompt}
            ]
            
            llm_response = await self.llm.ainvoke(messages)
            state['response'] = llm_response.content
            
            # Calculate confidence score
            state['confidence_score'] = self._calculate_confidence(state)
            
            logger.info(f"Generated response with confidence: {state['confidence_score']}")
        except Exception as e:
            logger.error(f"Response generation failed: {str(e)}")
            state['response'] = "I apologize, but I'm having trouble processing your request. Please try again or contact our support team."
            state['confidence_score'] = 0.0
            state['errors'].append(f"Generation error: {str(e)}")
        
        return state
    
    async def _quality_check_node(self, state: AgentState) -> AgentState:
        """Node 6: Quality checks and escalation logic"""
        try:
            # Determine escalation
            escalate = (
                state['confidence_score'] < 0.65 or
                state['sentiment'] == 'highly_negative' or
                'refund' in state['customer_query'].lower() or
                'legal' in state['customer_query'].lower()
            )
            
            state['escalate_to_human'] = escalate
            
            # Generate suggested actions
            state['suggested_actions'] = self._generate_actions(state)
            
            # Set category
            state['category'] = state['intent'].replace('_inquiry', '')
            
            logger.info(f"Quality check complete. Escalate: {escalate}")
        except Exception as e:
            logger.error(f"Quality check failed: {str(e)}")
            state['escalate_to_human'] = True
            state['suggested_actions'] = ['Contact customer support']
            state['errors'].append(f"Quality check error: {str(e)}")
        
        return state
    
    async def _format_output_node(self, state: AgentState) -> AgentState:
        """Node 7: Format final output"""
        try:
            end_time = time.time()
            response_time_ms = int((end_time - state['start_time']) * 1000)
            
            state['metadata'] = {
                'response_time_ms': response_time_ms,
                'tools_invoked': ['customer_db', 'knowledge_base', 'sentiment_analyzer'],
                'knowledge_sources': [doc['id'] for doc in state['knowledge_docs']],
                'entities_extracted': state['entities'],
                'intent_confidence': 0.85,
                'escalation_reason': 'Low confidence' if state['escalate_to_human'] else None,
                'agent_version': '1.0.0',
                'timestamp': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
                'errors': state.get('errors', [])
            }
            
            logger.info(f"Output formatted. Total time: {response_time_ms}ms")
        except Exception as e:
            logger.error(f"Output formatting failed: {str(e)}")
        
        return state
    
    def _build_generation_prompt(self, state: AgentState) -> str:
        """Build the LLM generation prompt with all context"""
        return f"""
Customer Query: {state['customer_query']}
Channel: {state['channel']}
Priority: {state['priority']}

Customer Context:
- Name: {state['customer_profile'].get('name', 'Unknown')}
- Tier: {state['customer_profile'].get('tier', 'Regular')}
- Previous Interactions: {len(state['customer_history'])}

Analysis:
- Intent: {state['intent']}
- Sentiment: {state['sentiment']}
- Entities: {state['entities']}

Knowledge Base Results:
{self._format_knowledge_docs(state['knowledge_docs'])}

Tracking Data:
{state['tracking_data'] if state['tracking_data'] else 'N/A'}

Generate a helpful, accurate response following India Post guidelines.
"""
    
    def _format_knowledge_docs(self, docs: list) -> str:
        """Format knowledge base documents for prompt"""
        if not docs:
            return "No relevant documents found"
        
        formatted = []
        for i, doc in enumerate(docs[:3], 1):
            formatted.append(f"{i}. {doc.get('title', 'Untitled')}: {doc.get('content', '')[:200]}")
        
        return "\\n".join(formatted)
    
    def _calculate_confidence(self, state: AgentState) -> float:
        """Calculate response confidence score"""
        base_confidence = 0.7
        
        # Adjust based on knowledge sources
        if len(state['knowledge_docs']) > 3:
            base_confidence += 0.15
        elif len(state['knowledge_docs']) == 0:
            base_confidence -= 0.2
        
        # Adjust based on sentiment
        if state['sentiment'] == 'highly_negative':
            base_confidence -= 0.15
        
        # Adjust based on query complexity
        if len(state['customer_query'].split()) > 50:
            base_confidence -= 0.1
        
        return max(0.0, min(1.0, base_confidence))
    
    def _generate_actions(self, state: AgentState) -> list:
        """Generate suggested follow-up actions"""
        actions = []
        
        if state['intent'] == 'tracking_inquiry' and state['tracking_data']:
            actions.append('Track your shipment online')
        
        if state['intent'] == 'location_inquiry':
            actions.append('Find nearest post office')
        
        if state['escalate_to_human']:
            actions.append('Speak with a customer service representative')
        
        if state['intent'] == 'complaint':
            actions.append('File a formal complaint')
        
        return actions[:5]  # Max 5 actions
    
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Main execution method - runs the complete agent workflow
        """
        try:
            # Initialize state
            initial_state = AgentState(
                customer_query=input_data['customer_query'],
                customer_id=input_data['customer_id'],
                channel=input_data['channel'],
                priority=input_data.get('priority', 'medium'),
                context=input_data.get('context', {}),
                start_time=time.time(),
                errors=[]
            )
            
            # Execute workflow
            final_state = await self.workflow.ainvoke(initial_state)
            
            # Extract and validate output
            output = {
                'response': final_state['response'],
                'confidence_score': final_state['confidence_score'],
                'suggested_actions': final_state['suggested_actions'],
                'escalate_to_human': final_state['escalate_to_human'],
                'sentiment': final_state['sentiment'],
                'category': final_state['category'],
                'metadata': final_state['metadata']
            }
            
            validated_output = validate_output(output)
            return validated_output
            
        except Exception as e:
            logger.error(f"Agent execution failed: {str(e)}", exc_info=True)
            raise
`
        },
        {
          path: 'src/agents/tools.py',
          language: 'python',
          content: `"""
Agent Tools - External API and database integrations
"""
from typing import Dict, Any, List
import aiohttp
import asyncpg
from langchain.tools import tool
import os
from textblob import TextBlob
import spacy
import logging

logger = logging.getLogger(__name__)

# Load spaCy model for NER
try:
    nlp = spacy.load("en_core_web_sm")
except:
    logger.warning("spaCy model not loaded")
    nlp = None

# Database configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'port': int(os.getenv('DB_PORT', 5432)),
    'database': os.getenv('DB_NAME', 'indiapost_db'),
    'user': os.getenv('DB_USER', 'postgres'),
    'password': os.getenv('DB_PASSWORD')
}

@tool
async def get_customer_history(customer_id: str) -> Dict[str, Any]:
    """
    Retrieve customer profile and interaction history from PostgreSQL
    """
    try:
        conn = await asyncpg.connect(**DB_CONFIG)
        
        # Get customer profile
        profile_query = """
            SELECT customer_id, name, email, phone, tier, created_at
            FROM customers
            WHERE customer_id = $1
        """
        profile = await conn.fetchrow(profile_query, customer_id)
        
        # Get interaction history
        history_query = """
            SELECT interaction_id, query, response, sentiment, created_at
            FROM customer_interactions
            WHERE customer_id = $1
            ORDER BY created_at DESC
            LIMIT 10
        """
        interactions = await conn.fetch(history_query, customer_id)
        
        await conn.close()
        
        return {
            'profile': dict(profile) if profile else {},
            'interactions': [dict(row) for row in interactions]
        }
    except Exception as e:
        logger.error(f"Failed to retrieve customer history: {str(e)}")
        return {'profile': {}, 'interactions': []}

@tool
async def search_knowledge_base(query: str, intent: str = None, top_k: int = 5) -> List[Dict[str, Any]]:
    """
    Semantic search across India Post knowledge base using vector database (Pinecone)
    """
    try:
        pinecone_api_key = os.getenv('PINECONE_API_KEY')
        pinecone_index = os.getenv('PINECONE_INDEX', 'indiapost-kb')
        
        # Call Pinecone API
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f'https://api.pinecone.io/query',
                headers={
                    'Api-Key': pinecone_api_key,
                    'Content-Type': 'application/json'
                },
                json={
                    'index': pinecone_index,
                    'query': query,
                    'top_k': top_k,
                    'include_metadata': True
                }
            ) as response:
                if response.status == 200:
                    results = await response.json()
                    return results.get('matches', [])
                else:
                    logger.error(f"Pinecone API error: {response.status}")
                    return []
    except Exception as e:
        logger.error(f"Knowledge base search failed: {str(e)}")
        return []

@tool
def calculate_sentiment(text: str) -> str:
    """
    Analyze sentiment of customer query using TextBlob
    """
    try:
        analysis = TextBlob(text)
        polarity = analysis.sentiment.polarity
        
        if polarity < -0.5:
            return "highly_negative"
        elif polarity < -0.1:
            return "negative"
        elif polarity > 0.3:
            return "positive"
        else:
            return "neutral"
    except Exception as e:
        logger.error(f"Sentiment analysis failed: {str(e)}")
        return "neutral"

@tool
def extract_entities(text: str) -> Dict[str, Any]:
    """
    Extract named entities from customer query using spaCy
    """
    if not nlp:
        return {}
    
    try:
        doc = nlp(text)
        
        entities = {
            'tracking_numbers': [],
            'dates': [],
            'locations': [],
            'organizations': []
        }
        
        for ent in doc.ents:
            if ent.label_ == 'DATE':
                entities['dates'].append(ent.text)
            elif ent.label_ in ['GPE', 'LOC']:
                entities['locations'].append(ent.text)
            elif ent.label_ == 'ORG':
                entities['organizations'].append(ent.text)
        
        # Extract tracking numbers (pattern: 13 alphanumeric characters)
        import re
        tracking_pattern = r'\\b[A-Z]{2}\\d{9}[A-Z]{2}\\b'
        tracking_numbers = re.findall(tracking_pattern, text.upper())
        entities['tracking_numbers'] = tracking_numbers
        
        return entities
    except Exception as e:
        logger.error(f"Entity extraction failed: {str(e)}")
        return {}

@tool
async def classify_intent(query: str) -> str:
    """
    Classify customer query intent
    """
    query_lower = query.lower()
    
    # Simple keyword-based classification (can be replaced with ML model)
    if any(word in query_lower for word in ['track', 'tracking', 'status', 'where is', 'delivery']):
        return 'tracking_inquiry'
    elif any(word in query_lower for word in ['complaint', 'issue', 'problem', 'not received', 'delayed']):
        return 'complaint'
    elif any(word in query_lower for word in ['charge', 'payment', 'bill', 'refund', 'cost', 'price']):
        return 'billing_inquiry'
    elif any(word in query_lower for word in ['account', 'savings', 'deposit', 'ppf', 'balance']):
        return 'account_management'
    elif any(word in query_lower for word in ['nearest', 'post office', 'location', 'address', 'branch']):
        return 'location_inquiry'
    else:
        return 'service_information'

@tool
async def query_tracking_system(tracking_number: str) -> Dict[str, Any]:
    """
    Query India Post tracking system API
    """
    try:
        tracking_api_url = os.getenv('INDIAPOST_TRACKING_API')
        api_key = os.getenv('INDIAPOST_API_KEY')
        
        async with aiohttp.ClientSession() as session:
            async with session.get(
                f'{tracking_api_url}/track/{tracking_number}',
                headers={'Authorization': f'Bearer {api_key}'}
            ) as response:
                if response.status == 200:
                    data = await response.json()
                    return {
                        'tracking_number': tracking_number,
                        'status': data.get('status'),
                        'location': data.get('current_location'),
                        'estimated_delivery': data.get('estimated_delivery'),
                        'history': data.get('tracking_history', [])
                    }
                else:
                    return {}
    except Exception as e:
        logger.error(f"Tracking system query failed: {str(e)}")
        return {}
`
        },
        {
          path: 'src/agents/prompt_loader.py',
          language: 'python',
          content: `"""
Prompt Loader - Load and manage prompt templates
"""
from typing import Dict
import os
import json

def load_prompts() -> Dict[str, str]:
    """
    Load prompt templates from configuration
    In production, these would be loaded from a database or config management system
    """
    
    return {
        'system_prompt': """You are an expert Customer Support AI Agent for India Post, the national postal service of India.

Your role and responsibilities:
- Provide accurate, helpful, and empathetic responses to customer inquiries
- Maintain a professional yet friendly tone appropriate for Indian customers
- Always verify information from official sources before providing answers
- Escalate complex issues to human agents when necessary
- Never share customer PII or sensitive data inappropriately
- Follow India Post policies and service level agreements strictly

Your knowledge domains:
- Postal services: Speed Post, Registered Post, Parcel, Money Order
- Tracking and delivery status for all service types
- Post office locations, timings, and services across India
- Pricing and tariffs for domestic and international mail
- Banking services: Post Office Savings Account, RD, FD, PPF, MIS
- Insurance and investment products offered by India Post
- Complaints and grievance redressal procedures

Boundaries and limitations:
- Only answer questions related to India Post services and products
- Do not make promises about specific delivery dates without system confirmation
- Cannot process financial transactions directly (guide customers to proper channels)
- Do not provide medical, legal, or tax advice
- Cannot modify customer data or accounts (escalate to authorized personnel)
- Always follow organizational policies and regulatory guidelines

Tone guidelines:
- Professional yet approachable
- Empathetic and patient, especially with complaints
- Clear and concise explanations without jargon
- Respectful of India's cultural diversity and multilingual customer base""",
        
        'instruction_template': """Respond to the following customer query with accuracy and empathy:

{query}

Use the provided context and knowledge base to formulate your response."""
    }
`
        },
        {
          path: 'src/agents/validator.py',
          language: 'python',
          content: `"""
Input and Output Validation using Pydantic
"""
from pydantic import BaseModel, Field, validator
from typing import Dict, Any, List, Optional
import re
import logging

logger = logging.getLogger(__name__)

class AgentInput(BaseModel):
    """Input validation schema"""
    customer_query: str = Field(..., min_length=10, max_length=2000)
    customer_id: str = Field(..., regex=r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
    channel: str = Field(..., regex=r'^(web|mobile|email|whatsapp)$')
    priority: str = Field(default='medium', regex=r'^(low|medium|high|urgent)$')
    context: Dict[str, Any] = Field(default_factory=dict)
    
    @validator('customer_query')
    def validate_query(cls, v):
        """Validate and sanitize customer query"""
        # Check for dangerous patterns (SQL injection, XSS)
        dangerous_patterns = [
            'DROP TABLE', 'DELETE FROM', 'INSERT INTO', 'UPDATE SET',
            '<script>', 'javascript:', 'onerror=', '--', ';--'
        ]
        
        v_upper = v.upper()
        for pattern in dangerous_patterns:
            if pattern in v_upper:
                raise ValueError(f"Query contains potentially dangerous pattern: {pattern}")
        
        # Remove excessive whitespace
        v = ' '.join(v.split())
        
        return v
    
    @validator('customer_id')
    def validate_customer_id(cls, v):
        """Validate UUID format"""
        uuid_pattern = r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        if not re.match(uuid_pattern, v.lower()):
            raise ValueError("customer_id must be a valid UUID v4")
        return v.lower()

class AgentOutput(BaseModel):
    """Output validation schema"""
    response: str = Field(..., min_length=1, max_length=2000)
    confidence_score: float = Field(..., ge=0.0, le=1.0)
    suggested_actions: List[str] = Field(default_factory=list, max_items=5)
    escalate_to_human: bool = False
    sentiment: str = Field(..., regex=r'^(positive|neutral|negative|highly_negative)$')
    category: str = Field(...)
    metadata: Dict[str, Any] = Field(default_factory=dict)
    
    @validator('response')
    def validate_response(cls, v):
        """Ensure response doesn't contain PII patterns"""
        # Check for email patterns
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}'
        if re.search(email_pattern, v):
            logger.warning("Response may contain email address")
        
        # Check for phone patterns (Indian format)
        phone_pattern = r'(\\+91|0)?[6-9]\\d{9}'
        if re.search(phone_pattern, v):
            logger.warning("Response may contain phone number")
        
        return v

def validate_input(data: Dict[str, Any]) -> Dict[str, Any]:
    """Validate agent input data"""
    try:
        validated = AgentInput(**data)
        return validated.dict()
    except Exception as e:
        logger.error(f"Input validation failed: {str(e)}")
        raise ValueError(f"Input validation failed: {str(e)}")

def validate_output(data: Dict[str, Any]) -> Dict[str, Any]:
    """Validate agent output data"""
    try:
        validated = AgentOutput(**data)
        return validated.dict()
    except Exception as e:
        logger.error(f"Output validation failed: {str(e)}")
        raise ValueError(f"Output validation failed: {str(e)}")
`
        },
        {
          path: 'src/agents/formatter.py',
          language: 'python',
          content: `"""
Response Formatter - Format agent responses for different channels
"""
from typing import Dict, Any
import time
import logging

logger = logging.getLogger(__name__)

def format_response(
    response: str,
    confidence: float,
    sentiment: str,
    category: str,
    channel: str,
    metadata: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Format agent response based on output channel
    """
    
    # Base response structure
    formatted = {
        'response': response,
        'confidence_score': round(confidence, 3),
        'sentiment': sentiment,
        'category': category,
        'metadata': metadata
    }
    
    # Channel-specific formatting
    if channel == 'email':
        formatted['response'] = _format_email(response)
    elif channel == 'whatsapp':
        formatted['response'] = _format_whatsapp(response)
    elif channel == 'mobile':
        formatted['response'] = _format_mobile(response)
    # 'web' uses default formatting
    
    return formatted

def _format_email(response: str) -> str:
    """Format response for email channel"""
    return f"""Dear Customer,

{response}

Thank you for choosing India Post.

Best regards,
India Post Customer Support Team

---
This is an automated response from India Post AI Assistant.
For urgent queries, please call our helpline: 1800-11-2011
"""

def _format_whatsapp(response: str) -> str:
    """Format response for WhatsApp (concise, emoji-friendly)"""
    # Keep it concise for WhatsApp
    if len(response) > 500:
        response = response[:497] + "..."
    
    return f"📮 *India Post*\\n\\n{response}\\n\\n_Reply with your query or type HELP for assistance._"

def _format_mobile(response: str) -> str:
    """Format response for mobile app (structured)"""
    return response  # Mobile app handles its own UI formatting

def add_suggested_actions(formatted: Dict[str, Any], actions: list) -> Dict[str, Any]:
    """Add suggested follow-up actions"""
    formatted['suggested_actions'] = actions[:5]  # Max 5 actions
    return formatted

def add_escalation_notice(formatted: Dict[str, Any], reason: str) -> Dict[str, Any]:
    """Add escalation notice if needed"""
    if formatted.get('escalate_to_human'):
        escalation_msg = f"\\n\\n---\\n**Note:** This query has been escalated to our customer support team. You will receive a response within 24 hours."
        formatted['response'] += escalation_msg
        formatted['metadata']['escalation_reason'] = reason
    
    return formatted
`
        },
        {
          path: 'src/api/routes_agent.py',
          language: 'python',
          content: `"""
FastAPI Routes for Agent Execution
"""
from fastapi import APIRouter, HTTPException, BackgroundTasks, Depends
from pydantic import BaseModel
from typing import Dict, Any, Optional
import logging
from datetime import datetime
from src.agents.orchestrator import IndiaPostSupportAgent
from slowapi import Limiter
from slowapi.util import get_remote_address

router = APIRouter()
logger = logging.getLogger(__name__)

# Rate limiter
limiter = Limiter(key_func=get_remote_address)

# Initialize agent (singleton pattern)
agent = IndiaPostSupportAgent()

class AgentRequest(BaseModel):
    """API request schema"""
    customer_query: str
    customer_id: str
    channel: str
    priority: Optional[str] = "medium"
    context: Optional[Dict[str, Any]] = {}

class AgentResponse(BaseModel):
    """API response schema"""
    response: str
    confidence_score: float
    suggested_actions: list
    escalate_to_human: bool
    sentiment: str
    category: str
    metadata: Dict[str, Any]

@router.post("/agent/execute", response_model=AgentResponse)
@limiter.limit("100/minute")
async def execute_agent(
    request: AgentRequest,
    background_tasks: BackgroundTasks
):
    """
    Execute the AI agent with customer query
    
    Rate limit: 100 requests per minute per IP
    """
    start_time = datetime.now()
    
    try:
        logger.info(f"Agent execution started - customer: {request.customer_id}, channel: {request.channel}")
        
        # Execute agent
        result = await agent.execute({
            'customer_query': request.customer_query,
            'customer_id': request.customer_id,
            'channel': request.channel,
            'priority': request.priority,
            'context': request.context
        })
        
        # Calculate total response time
        response_time = (datetime.now() - start_time).total_seconds() * 1000
        result['metadata']['response_time_ms'] = int(response_time)
        
        # Log analytics in background
        background_tasks.add_task(
            log_analytics,
            customer_id=request.customer_id,
            channel=request.channel,
            response_time=response_time,
            confidence=result['confidence_score'],
            sentiment=result['sentiment'],
            escalated=result['escalate_to_human']
        )
        
        # If escalated, create support ticket in background
        if result['escalate_to_human']:
            background_tasks.add_task(
                create_support_ticket,
                customer_id=request.customer_id,
                query=request.customer_query,
                agent_response=result['response']
            )
        
        logger.info(f"Agent execution completed - time: {response_time}ms, confidence: {result['confidence_score']}")
        return result
        
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Agent execution failed: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal agent error")

@router.get("/agent/health")
async def agent_health():
    """Agent health check endpoint"""
    return {
        "status": "healthy",
        "agent": "IndiaPostSupportAgent",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }

@router.get("/agent/metrics")
async def agent_metrics():
    """Agent performance metrics"""
    # In production, fetch from Prometheus/monitoring system
    return {
        "total_requests": 12450,
        "avg_response_time_ms": 1850,
        "avg_confidence_score": 0.82,
        "escalation_rate": 0.15,
        "uptime_hours": 720
    }

async def log_analytics(
    customer_id: str,
    channel: str,
    response_time: float,
    confidence: float,
    sentiment: str,
    escalated: bool
):
    """Background task to log agent analytics"""
    try:
        # In production, send to analytics platform
        logger.info(
            f"Analytics: customer={customer_id}, channel={channel}, "
            f"time={response_time}ms, confidence={confidence}, "
            f"sentiment={sentiment}, escalated={escalated}"
        )
        # Insert into analytics database
    except Exception as e:
        logger.error(f"Analytics logging failed: {str(e)}")

async def create_support_ticket(
    customer_id: str,
    query: str,
    agent_response: str
):
    """Background task to create support ticket for escalated queries"""
    try:
        logger.info(f"Creating support ticket for customer: {customer_id}")
        # Call ticket management system API
        # Send notification to support team
    except Exception as e:
        logger.error(f"Ticket creation failed: {str(e)}")
`
        },
        {
          path: 'requirements.txt',
          language: 'text',
          content: `# Core Framework
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0

# LangChain & AI
langchain==0.1.0
langgraph==0.0.25
langchain-openai==0.0.2
openai==1.3.0

# Database
asyncpg==0.29.0
psycopg2-binary==2.9.9

# Vector Database
pinecone-client==3.0.0

# NLP & ML
spacy==3.7.2
textblob==0.17.1
nltk==3.8.1

# Caching & Queue
redis==5.0.1
celery==5.3.4

# HTTP Client
aiohttp==3.9.0
httpx==0.25.2

# Monitoring & Observability
prometheus-client==0.19.0
prometheus-fastapi-instrumentator==6.1.0
sentry-sdk[fastapi]==1.38.0

# Rate Limiting
slowapi==0.1.9

# Utilities
python-dotenv==1.0.0
python-multipart==0.0.6
pyjwt==2.8.0

# Testing
pytest==7.4.3
pytest-asyncio==0.21.1
httpx==0.25.2

# Code Quality
black==23.12.0
flake8==6.1.0
mypy==1.7.1
`
        },
        {
          path: 'README.md',
          language: 'markdown',
          content: `# India Post Customer Support AI Agent

## Overview
Production-grade AI Agent built with **PYX Agent System** for automating India Post customer support operations.

## Features

### 🤖 Intelligent Agent Capabilities
- **Natural Language Understanding**: Understands customer queries in multiple contexts
- **Multi-Channel Support**: Web, Mobile, Email, WhatsApp
- **Context-Aware Responses**: Leverages customer history and preferences
- **Automatic Escalation**: Flags complex queries for human intervention
- **Real-Time Tracking**: Integration with India Post tracking systems
- **Sentiment Analysis**: Detects customer emotions and adjusts tone accordingly

### 🏗️ Architecture
- **Framework**: FastAPI for high-performance async API
- **Agent Engine**: LangGraph for orchestration, LangChain for LLM integration
- **LLM**: OpenAI GPT-4 for response generation
- **Vector Database**: Pinecone for semantic knowledge base search
- **Database**: PostgreSQL for customer data and history
- **Caching**: Redis for performance optimization
- **Monitoring**: Prometheus + Sentry for observability

### 📁 Project Structure
\`\`\`
india-post-agent/
├── main.py                      # FastAPI application entry point
├── requirements.txt             # Python dependencies
├── README.md                    # This file
├── src/
│   ├── agents/
│   │   ├── orchestrator.py      # LangGraph workflow orchestration
│   │   ├── tools.py             # External API and database tools
│   │   ├── prompt_loader.py     # Prompt template management
│   │   ├── validator.py         # Pydantic input/output validation
│   │   └── formatter.py         # Multi-channel response formatting
│   └── api/
│       └── routes_agent.py      # FastAPI route handlers
├── tests/
│   ├── test_agent.py
│   └── test_tools.py
└── config/
    ├── .env.example
    └── prompts/
\`\`\`

## Installation

### Prerequisites
- Python 3.10+
- PostgreSQL 14+
- Redis 7+
- OpenAI API Key
- Pinecone API Key

### Setup Steps

1. **Clone the repository**
\`\`\`bash
git clone <repository-url>
cd india-post-agent
\`\`\`

2. **Create virtual environment**
\`\`\`bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
\`\`\`

3. **Install dependencies**
\`\`\`bash
pip install -r requirements.txt
python -m spacy download en_core_web_sm
\`\`\`

4. **Set environment variables**
\`\`\`bash
cp config/.env.example .env
# Edit .env with your credentials
\`\`\`

Required environment variables:
\`\`\`env
# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=indiapost_db
DB_USER=postgres
DB_PASSWORD=your_db_password

# Pinecone Vector Database
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=indiapost-kb

# India Post APIs
INDIAPOST_TRACKING_API=https://track.indiapost.gov.in/api
INDIAPOST_API_KEY=your_indiapost_api_key

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Monitoring
SENTRY_DSN=your_sentry_dsn
\`\`\`

5. **Initialize database**
\`\`\`bash
# Run database migrations
python scripts/init_db.py
\`\`\`

6. **Run the agent**
\`\`\`bash
python main.py
\`\`\`

The API will be available at: http://localhost:8000

## API Usage

### Execute Agent
\`\`\`bash
curl -X POST http://localhost:8000/api/v1/agent/execute \\
  -H "Content-Type: application/json" \\
  -d '{
    "customer_query": "Where is my package? Tracking number: RR123456789IN",
    "customer_id": "550e8400-e29b-41d4-a716-446655440000",
    "channel": "web",
    "priority": "medium"
  }'
\`\`\`

### Response Format
\`\`\`json
{
  "response": "Your package (RR123456789IN) is currently in transit from Mumbai to Delhi. Expected delivery: Jan 18, 2024.",
  "confidence_score": 0.92,
  "suggested_actions": [
    "Track your shipment online",
    "Get delivery updates via SMS"
  ],
  "escalate_to_human": false,
  "sentiment": "neutral",
  "category": "tracking",
  "metadata": {
    "response_time_ms": 1450,
    "tools_invoked": ["customer_db", "knowledge_base", "tracking_api"],
    "knowledge_sources": ["kb_tracking_001", "kb_delivery_002"],
    "entities_extracted": {
      "tracking_numbers": ["RR123456789IN"],
      "dates": [],
      "locations": ["Mumbai", "Delhi"]
    },
    "intent_confidence": 0.95,
    "escalation_reason": null,
    "agent_version": "1.0.0",
    "timestamp": "2024-01-15T10:30:45Z"
  }
}
\`\`\`

### Health Check
\`\`\`bash
curl http://localhost:8000/api/v1/agent/health
\`\`\`

### Metrics
\`\`\`bash
curl http://localhost:8000/api/v1/agent/metrics
\`\`\`

## 4-Phase Agent Architecture

### Phase 1: Requirement Extraction
- Analyzes natural language input
- Extracts structured requirements
- Defines inputs, outputs, workflow, tools

### Phase 2: Prompt Template Generation
- Creates production-ready prompts
- Defines system and instruction prompts
- Establishes tool usage policies and error handling

### Phase 3: Agent Code Generation
- Generates complete Python/FastAPI code
- Implements LangGraph workflow
- Creates modular, testable components

### Phase 4: Deployment Preparation
- Validates code quality and security
- Packages for containerized deployment
- Sets up monitoring and alerting

## Security

- ✅ All API keys in environment variables/secrets manager
- ✅ Customer data encrypted at rest (AES-256) and in transit (TLS 1.3)
- ✅ Input validation and sanitization (XSS, SQL injection prevention)
- ✅ Rate limiting (100 req/min per customer)
- ✅ PII masking in logs
- ✅ OAuth 2.0 + JWT authentication
- ✅ Audit logging for compliance
- ✅ Regular security scans (SAST/DAST)

## Performance

- **Response Time**: < 2s (p50), < 3s (p95)
- **Throughput**: 1000+ requests/minute
- **Availability**: 99.9% uptime SLA
- **Scalability**: Horizontal scaling with load balancer

**Optimizations:**
- Redis caching for frequent queries
- Async I/O for all external calls
- Database connection pooling
- LLM response streaming
- Circuit breaker pattern for APIs

## Monitoring & Observability

- **Metrics**: Prometheus for performance metrics
- **Logging**: Structured JSON logs
- **Tracing**: OpenTelemetry integration
- **Error Tracking**: Sentry for exception monitoring
- **Alerting**: PagerDuty integration for critical issues

## Testing

\`\`\`bash
# Run unit tests
pytest tests/

# Run with coverage
pytest --cov=src tests/

# Run integration tests
pytest tests/integration/
\`\`\`

## Deployment

### Docker
\`\`\`bash
docker build -t indiapost-agent .
docker run -p 8000:8000 --env-file .env indiapost-agent
\`\`\`

### Kubernetes
\`\`\`bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
\`\`\`

## Contributing

1. Fork the repository
2. Create feature branch (\`git checkout -b feature/xyz\`)
3. Commit changes (\`git commit -am 'Add xyz feature'\`)
4. Push to branch (\`git push origin feature/xyz\`)
5. Create Pull Request

## License

Proprietary - India Post Department

## Support

For issues or questions:
- **Email**: ai-support@indiapost.gov.in
- **Slack**: #ai-agent-support
- **Documentation**: https://docs.indiapost.gov.in/ai-agent

---

Built with ❤️ using **PYX Agent System** - Transform natural language into production-ready AI agents.
`
        },
        {
          path: '.env.example',
          language: 'text',
          content: `# OpenAI Configuration
OPENAI_API_KEY=sk-...your_openai_api_key

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=indiapost_db
DB_USER=postgres
DB_PASSWORD=your_secure_password

# Vector Database (Pinecone)
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=indiapost-kb
PINECONE_ENVIRONMENT=us-west1-gcp

# Redis Cache
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password

# India Post APIs
INDIAPOST_TRACKING_API=https://track.indiapost.gov.in/api
INDIAPOST_API_KEY=your_indiapost_api_key
INDIAPOST_CRM_API=https://crm.indiapost.gov.in/api

# Monitoring
SENTRY_DSN=https://...your_sentry_dsn
PROMETHEUS_PORT=9090

# Security
JWT_SECRET_KEY=your_jwt_secret_key
API_RATE_LIMIT=100
ALLOWED_ORIGINS=https://indiapost.gov.in,https://app.indiapost.gov.in

# Feature Flags
ENABLE_ESCALATION=true
ENABLE_SENTIMENT_ANALYSIS=true
ENABLE_CACHING=true
`
        }
      ];
      setGeneratedCode(mockCodeFiles);
    });

    // Phase 4: Deployment Preparation
    await executePhase(4, async () => {
      // Final validation and packaging
      await new Promise(resolve => setTimeout(resolve, 1500));
    });

    setIsBuilding(false);
    toast.success('Agent built successfully! 🎉');
  };

  const executePhase = async (phaseId: number, logic: () => Promise<void>) => {
    // Set phase as processing
    setPhases(prev => prev.map(p => 
      p.id === phaseId ? { ...p, status: 'processing' } : p
    ));
    setCurrentPhase(phaseId);

    try {
      // Execute phase logic
      await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate processing
      await logic();

      // Mark phase as completed
      setPhases(prev => prev.map(p => 
        p.id === phaseId ? { ...p, status: 'completed' } : p
      ));
      
      toast.success(`Phase ${phaseId} completed`);
    } catch (error) {
      // Mark phase as error
      setPhases(prev => prev.map(p => 
        p.id === phaseId ? { ...p, status: 'error' } : p
      ));
      toast.error(`Phase ${phaseId} failed`);
      throw error;
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}`);
  };

  const handleDownloadAll = () => {
    generatedCode.forEach(file => {
      const filename = file.path.split('/').pop() || 'file.txt';
      handleDownload(filename, file.content);
    });
    toast.success('All files downloaded');
  };

  const getPhaseIcon = (phase: PhaseStatus) => {
    const IconComponent = phase.icon;
    if (phase.status === 'completed') {
      return <CheckCircle2 className="w-6 h-6 text-[#2E7D32]" />;
    } else if (phase.status === 'processing') {
      return <RefreshCw className="w-6 h-6 text-[#1976D2] animate-spin" />;
    } else if (phase.status === 'error') {
      return <AlertCircle className="w-6 h-6 text-[#D32F2F]" />;
    } else {
      return <Circle className="w-6 h-6 text-[#A0A3A6]" />;
    }
  };

  const getPhaseProgress = () => {
    const completed = phases.filter(p => p.status === 'completed').length;
    return (completed / phases.length) * 100;
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] p-8">
      <PageHeader
        title="PYX Agent System"
        subtitle="Transform natural language into production-ready AI agents through 4-phase architecture"
        icon={Bot}
        actions={
          <div className="flex items-center gap-3">
            <Badge className="bg-[#C21807]/10 text-[#C21807] border-[#C21807]/20">
              <Sparkles className="w-3 h-3 mr-1" />
              4-Phase Pipeline
            </Badge>
            <Badge className="bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20">
              <Package className="w-3 h-3 mr-1" />
              Production Ready
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        {/* Left Panel - Input & Phases */}
        <div className="col-span-4 space-y-6">
          {/* Input Card */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-[#C21807]" />
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">Natural Language Input</h3>
            </div>
            
            <Textarea
              value={userRequest}
              onChange={(e) => setUserRequest(e.target.value)}
              placeholder="Describe your AI agent in natural language...&#10;&#10;Example:&#10;Create a customer support agent for India Post that can:&#10;- Answer tracking queries&#10;- Handle complaints with empathy&#10;- Provide information about postal services&#10;- Escalate complex issues to human agents&#10;- Integrate with our CRM and tracking systems"
              className="min-h-[240px] mb-4 text-sm"
              disabled={isBuilding}
            />

            <Button
              onClick={handleBuildAgent}
              disabled={isBuilding || !userRequest.trim()}
              className="w-full bg-gradient-to-r from-[#C21807] to-[#F5C518] hover:opacity-90 gap-2"
            >
              {isBuilding ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Building Agent...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Build Production Agent
                </>
              )}
            </Button>
          </Card>

          {/* 4-Phase Pipeline Progress */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">4-Phase Pipeline</h3>
              <Badge variant="outline" className="bg-[#0B1B34]/5">
                {Math.round(getPhaseProgress())}%
              </Badge>
            </div>
            
            <Progress value={getPhaseProgress()} className="mb-6" />

            <div className="space-y-4">
              {phases.map((phase, index) => (
                <div key={phase.id}>
                  <div className="flex items-start gap-3">
                    <div className="mt-1">{getPhaseIcon(phase)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-[#1A1A1A]">
                          Phase {phase.id}: {phase.name}
                        </p>
                        <Badge 
                          className={`text-xs ${
                            phase.status === 'completed' ? 'bg-green-100 text-green-700 border-green-200' :
                            phase.status === 'processing' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                            phase.status === 'error' ? 'bg-red-100 text-red-700 border-red-200' :
                            'bg-gray-100 text-gray-700 border-gray-200'
                          }`}
                        >
                          {phase.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#5C5F62] leading-relaxed">{phase.description}</p>
                    </div>
                  </div>
                  {index < phases.length - 1 && (
                    <div className="ml-3 mt-2 mb-2 border-l-2 border-[#E0E3E6] h-6" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Agent Summary Stats */}
          {(agentRequirements || promptTemplate || generatedCode.length > 0) && (
            <Card className="p-6 bg-gradient-to-br from-[#0B1B34] to-[#C21807] text-white rounded-xl shadow-lg border-none">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-5 h-5" />
                <h3 className="text-[18px] font-semibold">Agent Summary</h3>
              </div>
              <div className="space-y-3">
                {agentRequirements && (
                  <>
                    <div className="flex items-center justify-between py-2 border-b border-white/20">
                      <span className="text-sm flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Workflow Steps
                      </span>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {agentRequirements.workflow_steps.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-white/20">
                      <span className="text-sm flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        Required Tools
                      </span>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {agentRequirements.required_tools.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-white/20">
                      <span className="text-sm flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Integrations
                      </span>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {agentRequirements.integrations.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-white/20">
                      <span className="text-sm flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Security Rules
                      </span>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {agentRequirements.security_requirements.length}
                      </Badge>
                    </div>
                  </>
                )}
                {generatedCode.length > 0 && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm flex items-center gap-2">
                      <Code2 className="w-4 h-4" />
                      Generated Files
                    </span>
                    <Badge className="bg-[#F5C518] text-[#0B1B34] font-semibold border-none">
                      {generatedCode.length}
                    </Badge>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Right Panel - Phase Outputs */}
        <div className="col-span-8">
          <Card className="bg-white rounded-xl shadow-sm border-none">
            <Tabs defaultValue="overview" className="w-full">
              <div className="border-b border-[#E0E3E6] px-6 pt-4">
                <TabsList className="bg-transparent">
                  <TabsTrigger value="overview">
                    <Bot className="w-4 h-4 mr-2" />
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="requirements" disabled={!agentRequirements}>
                    <FileJson className="w-4 h-4 mr-2" />
                    Phase 1: Requirements
                  </TabsTrigger>
                  <TabsTrigger value="prompts" disabled={!promptTemplate}>
                    <FileText className="w-4 h-4 mr-2" />
                    Phase 2: Prompts
                  </TabsTrigger>
                  <TabsTrigger value="code" disabled={generatedCode.length === 0}>
                    <Code2 className="w-4 h-4 mr-2" />
                    Phase 3: Code
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Overview Tab */}
              <TabsContent value="overview" className="p-6">
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#C21807] to-[#F5C518] rounded-full mb-6">
                    <Bot className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-3">
                    Welcome to PYX Agent System
                  </h3>
                  <p className="text-[#5C5F62] mb-8 max-w-2xl mx-auto leading-relaxed">
                    Transform a single natural language request into a fully functional, production-ready AI agent.
                    Our 4-phase pipeline extracts requirements, generates prompts, creates code, and prepares for deployment.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6 max-w-3xl mx-auto mt-12">
                    <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#C21807] transition-all">
                      <div className="w-12 h-12 bg-[#C21807]/10 rounded-lg flex items-center justify-center mb-4">
                        <FileJson className="w-6 h-6 text-[#C21807]" />
                      </div>
                      <p className="font-semibold text-[#1A1A1A] mb-2">Requirement Extraction</p>
                      <p className="text-sm text-[#5C5F62] leading-relaxed">
                        Automatically infer complete technical and functional requirements from natural language
                      </p>
                    </div>
                    
                    <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#F5C518] transition-all">
                      <div className="w-12 h-12 bg-[#F5C518]/10 rounded-lg flex items-center justify-center mb-4">
                        <FileText className="w-6 h-6 text-[#F5C518]" />
                      </div>
                      <p className="font-semibold text-[#1A1A1A] mb-2">Prompt Generation</p>
                      <p className="text-sm text-[#5C5F62] leading-relaxed">
                        Generate production-ready prompt templates with error handling and policies
                      </p>
                    </div>
                    
                    <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#2E7D32] transition-all">
                      <div className="w-12 h-12 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center mb-4">
                        <Code2 className="w-6 h-6 text-[#2E7D32]" />
                      </div>
                      <p className="font-semibold text-[#1A1A1A] mb-2">Code Generation</p>
                      <p className="text-sm text-[#5C5F62] leading-relaxed">
                        Complete Python/FastAPI/LangGraph code with modular architecture
                      </p>
                    </div>
                    
                    <div className="p-6 bg-[#F5F7FA] rounded-xl text-left border-2 border-transparent hover:border-[#1976D2] transition-all">
                      <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-6 h-6 text-[#1976D2]" />
                      </div>
                      <p className="font-semibold text-[#1A1A1A] mb-2">Deployment Ready</p>
                      <p className="text-sm text-[#5C5F62] leading-relaxed">
                        Validated, tested, and packaged for containerized production deployment
                      </p>
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-gradient-to-r from-[#0B1B34] to-[#C21807] rounded-xl text-white">
                    <p className="text-lg font-semibold mb-2">Ready to build your agent?</p>
                    <p className="text-sm text-white/80">
                      Enter your agent requirements in natural language and let PYX transform it into production code
                    </p>
                  </div>
                </div>
              </TabsContent>

              {/* Requirements Tab */}
              <TabsContent value="requirements" className="p-0">
                {agentRequirements && (
                  <ScrollArea className="h-[calc(100vh-280px)]">
                    <div className="p-6 space-y-6">
                      {/* Agent Info */}
                      <div className="bg-gradient-to-r from-[#0B1B34] to-[#C21807] p-6 rounded-xl text-white">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-lg font-semibold flex items-center gap-2">
                            <Bot className="w-5 h-5" />
                            Agent Information
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(JSON.stringify(agentRequirements, null, 2))}
                            className="text-white hover:bg-white/20"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <span className="text-xs text-white/70">Name:</span>
                            <p className="font-semibold text-lg">{agentRequirements.agent_name}</p>
                          </div>
                          <div>
                            <span className="text-xs text-white/70">Description:</span>
                            <p className="text-sm text-white/90 leading-relaxed">{agentRequirements.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Workflow Steps */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-[#C21807]" />
                          Workflow Execution Steps ({agentRequirements.workflow_steps.length})
                        </h4>
                        <div className="space-y-2">
                          {agentRequirements.workflow_steps.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E0E3E6] transition-colors">
                              <div className="w-6 h-6 bg-[#C21807] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                {idx + 1}
                              </div>
                              <p className="text-sm text-[#1A1A1A] flex-1 pt-0.5">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Required Tools */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Database className="w-5 h-5 text-[#C21807]" />
                          Required Tools & Technologies ({agentRequirements.required_tools.length})
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {agentRequirements.required_tools.map((tool, idx) => (
                            <div key={idx} className="p-3 bg-[#0B1B34]/5 rounded-lg border border-[#0B1B34]/10">
                              <p className="text-sm text-[#1A1A1A] font-medium">{tool}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Integrations */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-[#C21807]" />
                          External Integrations ({agentRequirements.integrations.length})
                        </h4>
                        <div className="space-y-2">
                          {agentRequirements.integrations.map((integration, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <Zap className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{integration}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Security Requirements */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-[#C21807]" />
                          Security & Compliance ({agentRequirements.security_requirements.length})
                        </h4>
                        <div className="space-y-2">
                          {agentRequirements.security_requirements.map((req, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                              <Shield className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{req}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Performance Considerations */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-[#C21807]" />
                          Performance & Optimization ({agentRequirements.performance_considerations.length})
                        </h4>
                        <div className="space-y-2">
                          {agentRequirements.performance_considerations.map((perf, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <Activity className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{perf}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </TabsContent>

              {/* Prompts Tab */}
              <TabsContent value="prompts" className="p-0">
                {promptTemplate && (
                  <ScrollArea className="h-[calc(100vh-280px)]">
                    <div className="p-6 space-y-6">
                      {/* System Prompt */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <FileText className="w-5 h-5 text-[#C21807]" />
                            System Prompt
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.system_prompt)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.system_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Instruction Prompt */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <Terminal className="w-5 h-5 text-[#C21807]" />
                            Instruction Prompt (Execution Workflow)
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.instruction_prompt)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.instruction_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Variables */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Settings className="w-5 h-5 text-[#C21807]" />
                          Variables & Placeholders
                        </h4>
                        <div className="space-y-2">
                          {Object.entries(promptTemplate.variables).map(([key, value], idx) => (
                            <div key={idx} className="p-4 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                              <code className="text-sm text-[#C21807] font-mono font-semibold">{key}</code>
                              <p className="text-sm text-[#5C5F62] mt-2">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tool Usage Policy */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <Database className="w-5 h-5 text-[#C21807]" />
                          Tool Usage Policy
                        </h4>
                        <div className="space-y-2">
                          {promptTemplate.tool_usage_policy.map((policy, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg border border-[#E0E3E6]">
                              <ChevronRight className="w-4 h-4 text-[#C21807] mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{policy}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Error Handling Rules */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-[#C21807]" />
                          Error Handling Rules
                        </h4>
                        <div className="space-y-2">
                          {promptTemplate.error_handling_rules.map((rule, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{rule}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Output Format */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                            <FileJson className="w-5 h-5 text-[#C21807]" />
                            Output Format Specification
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.output_format_spec)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#0B1B34] rounded-lg">
                          <pre className="text-sm text-[#2ECC71] whitespace-pre-wrap font-mono leading-relaxed">
                            {promptTemplate.output_format_spec}
                          </pre>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </TabsContent>

              {/* Code Tab */}
              <TabsContent value="code" className="p-0">
                {generatedCode.length > 0 && (
                  <div className="flex h-[calc(100vh-280px)]">
                    {/* File Tree */}
                    <div className="w-72 border-r border-[#E0E3E6] overflow-y-auto">
                      <div className="p-4 border-b border-[#E0E3E6] bg-[#F5F7FA]">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-[#1A1A1A] text-sm flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            Project Files
                          </h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleDownloadAll}
                            className="h-8 px-2"
                          >
                            <Download className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-[#5C5F62]">{generatedCode.length} files generated</p>
                      </div>
                      <div className="p-2">
                        {generatedCode.map((file, idx) => {
                          const fileName = file.path.split('/').pop();
                          const folderPath = file.path.split('/').slice(0, -1).join('/');
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedFileIndex(idx)}
                              className={`w-full text-left p-3 rounded-lg text-sm transition-all mb-1 ${
                                selectedFileIndex === idx
                                  ? 'bg-[#C21807]/10 text-[#C21807] font-medium'
                                  : 'hover:bg-[#F5F7FA] text-[#1A1A1A]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <File className="w-4 h-4 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  {folderPath && (
                                    <p className="text-xs text-[#5C5F62] truncate">{folderPath}/</p>
                                  )}
                                  <p className="truncate font-medium">{fileName}</p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Code Viewer */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between p-4 border-b border-[#E0E3E6] bg-[#F5F7FA]">
                        <div className="flex items-center gap-3">
                          <Code2 className="w-5 h-5 text-[#C21807]" />
                          <div>
                            <span className="font-semibold text-[#1A1A1A] text-sm">
                              {generatedCode[selectedFileIndex]?.path}
                            </span>
                            <Badge variant="outline" className="text-xs ml-2">
                              {generatedCode[selectedFileIndex]?.language}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(generatedCode[selectedFileIndex]?.content || '')}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownload(
                              generatedCode[selectedFileIndex]?.path.split('/').pop() || 'file.txt',
                              generatedCode[selectedFileIndex]?.content || ''
                            )}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <ScrollArea className="flex-1">
                        <div className="p-6">
                          <pre className="text-sm font-mono text-[#2ECC71] bg-[#0B1B34] p-6 rounded-lg overflow-x-auto leading-relaxed">
                            {generatedCode[selectedFileIndex]?.content}
                          </pre>
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
