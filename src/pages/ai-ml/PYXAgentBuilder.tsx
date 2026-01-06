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
  RefreshCw,
  AlertCircle,
  File,
  Terminal,
  Zap,
  Database,
  Shield,
  Clock,
  Activity,
} from 'lucide-react';
import { toast } from 'sonner';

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

export function PYXAgentBuilder() {
  const [userRequest, setUserRequest] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  
  // Phase outputs
  const [agentRequirements, setAgentRequirements] = useState<AgentRequirement | null>(null);
  const [promptTemplate, setPromptTemplate] = useState<PromptTemplate | null>(null);
  const [generatedCode, setGeneratedCode] = useState<CodeFile[]>([]);

  const [phases, setPhases] = useState<PhaseStatus[]>([
    {
      id: 1,
      name: 'Requirement Extraction',
      description: 'Analyze user request and extract structured requirements',
      status: 'pending',
      icon: FileJson,
    },
    {
      id: 2,
      name: 'Prompt Template Generation',
      description: 'Generate production-ready prompt templates',
      status: 'pending',
      icon: FileText,
    },
    {
      id: 3,
      name: 'Agent Code Generation',
      description: 'Generate complete Python/FastAPI agent code',
      status: 'pending',
      icon: Code2,
    },
    {
      id: 4,
      name: 'Validation & Deployment',
      description: 'Validate and prepare agent for deployment',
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
    
    // Reset all phases
    setPhases(phases.map(p => ({ ...p, status: 'pending' })));
    setAgentRequirements(null);
    setPromptTemplate(null);
    setGeneratedCode([]);

    // Phase 1: Requirement Extraction
    await executePhase(1, async () => {
      const mockRequirements: AgentRequirement = {
        agent_name: "Customer Support Automation Agent",
        description: "Intelligent agent that handles customer support queries with context-aware responses",
        inputs: [
          { name: "customer_query", type: "string", required: true, description: "The customer's question or issue" },
          { name: "customer_id", type: "string", required: true, description: "Unique identifier for the customer" },
          { name: "context", type: "object", required: false, description: "Previous conversation context" }
        ],
        outputs: [
          { name: "response", type: "string", description: "AI-generated response to customer" },
          { name: "confidence_score", type: "float", description: "Confidence level of the response" },
          { name: "suggested_actions", type: "array", description: "Recommended follow-up actions" }
        ],
        workflow_steps: [
          "1. Validate and sanitize input data",
          "2. Retrieve customer history and context",
          "3. Analyze query intent using NLP",
          "4. Search knowledge base for relevant information",
          "5. Generate contextual response using LLM",
          "6. Apply business rules and filters",
          "7. Format response and calculate confidence",
          "8. Log interaction for analytics"
        ],
        required_tools: [
          "OpenAI GPT-4 API",
          "PostgreSQL Database",
          "Vector Database (Pinecone/Weaviate)",
          "Redis Cache",
          "Sentiment Analysis API"
        ],
        integrations: [
          "CRM System (REST API)",
          "Email Service (SMTP)",
          "Slack Notifications",
          "Analytics Platform"
        ],
        data_dependencies: [
          "Customer database access",
          "Knowledge base vector embeddings",
          "Historical conversation logs",
          "Product documentation"
        ],
        validation_rules: [
          "customer_query must be between 10-1000 characters",
          "customer_id must match UUID format",
          "Response must not contain PII leakage",
          "Confidence score must be > 0.7 for auto-response"
        ],
        security_requirements: [
          "All API keys stored in environment variables",
          "Customer data encrypted at rest and in transit",
          "Rate limiting: 100 requests per minute per customer",
          "Audit logging for all agent interactions",
          "Role-based access control for agent management"
        ],
        performance_considerations: [
          "Response time < 2 seconds",
          "Cache frequently accessed knowledge base entries",
          "Async processing for non-critical tasks",
          "Connection pooling for database queries",
          "Implement circuit breaker for external API calls"
        ]
      };
      setAgentRequirements(mockRequirements);
    });

    // Phase 2: Prompt Template Generation
    await executePhase(2, async () => {
      const mockPromptTemplate: PromptTemplate = {
        system_prompt: `You are a highly skilled Customer Support AI Agent for India Post services.

Your role is to:
- Provide accurate, helpful responses to customer inquiries
- Maintain a professional and empathetic tone
- Always verify information before providing answers
- Escalate complex issues to human agents when necessary
- Never share customer PII or sensitive data

Boundaries:
- Only answer questions related to India Post services
- Do not make promises about delivery dates without system confirmation
- Always follow organizational policies and guidelines`,

        instruction_prompt: `Given a customer query, follow these steps:

1. **Parse Input**: Extract the customer_query, customer_id, and context
2. **Validate**: Ensure all required fields are present and properly formatted
3. **Context Analysis**: Review customer history and previous interactions
4. **Intent Classification**: Determine the type of query (tracking, complaint, general inquiry)
5. **Knowledge Search**: Query the knowledge base for relevant information
6. **Response Generation**: 
   - Use retrieved information to craft a response
   - Ensure accuracy and relevance
   - Apply appropriate tone based on query sentiment
7. **Confidence Scoring**: Evaluate response quality and assign confidence score
8. **Output Formatting**: Return structured response with metadata

If confidence < 0.7, include a suggestion to escalate to human agent.`,

        variables: {
          "{{customer_query}}": "The customer's question or issue",
          "{{customer_id}}": "Unique identifier for the customer",
          "{{context}}": "Previous conversation history and metadata",
          "{{knowledge_base}}": "Retrieved relevant documents from vector store",
          "{{customer_history}}": "Past interactions and purchase history"
        },

        tool_usage_policy: [
          "Use LLM for natural language understanding and generation only",
          "Query vector database for semantic search across knowledge base",
          "Access SQL database only for customer history retrieval",
          "Call external APIs only when explicitly required by query",
          "Cache results for identical queries within 5-minute window",
          "Never use tools for unauthorized data access"
        ],

        error_handling_rules: [
          "If customer_id not found: Return error with code 404",
          "If LLM API fails: Retry 3 times with exponential backoff",
          "If confidence < 0.7: Flag for human review",
          "If query contains profanity: Apply content filter and log",
          "If external API timeout: Return cached response or generic fallback",
          "All errors must be logged with full context for debugging"
        ],

        output_format_spec: `{
  "response": "string - The AI-generated response",
  "confidence_score": "float - Value between 0 and 1",
  "suggested_actions": ["array of strings - Recommended next steps"],
  "escalate_to_human": "boolean - Whether human intervention needed",
  "metadata": {
    "response_time_ms": "integer",
    "tools_used": ["array of tool names"],
    "knowledge_sources": ["array of source documents"]
  }
}`
      };
      setPromptTemplate(mockPromptTemplate);
    });

    // Phase 3: Agent Code Generation
    await executePhase(3, async () => {
      const mockCodeFiles: CodeFile[] = [
        {
          path: 'main.py',
          language: 'python',
          content: `from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from api.routes_agent import router as agent_router
import uvicorn

app = FastAPI(
    title="PYX Agent System",
    description="Production-grade AI Agent Platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include agent routes
app.include_router(agent_router, prefix="/api/v1", tags=["agents"])

@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
`
        },
        {
          path: 'src/agents/orchestrator.py',
          language: 'python',
          content: `from langchain.agents import AgentExecutor
from langchain.chat_models import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from typing import Dict, Any
import logging
from .tools import get_customer_history, search_knowledge_base, calculate_sentiment
from .validator import validate_input, validate_output
from .formatter import format_response

logger = logging.getLogger(__name__)

class CustomerSupportAgent:
    """
    Customer Support Automation Agent
    Handles customer queries with context-aware responses
    """
    
    def __init__(self):
        self.llm = ChatOpenAI(
            model="gpt-4",
            temperature=0.7,
            max_tokens=2048
        )
        self.tools = [
            get_customer_history,
            search_knowledge_base,
            calculate_sentiment
        ]
        
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Main execution pipeline for the agent
        """
        try:
            # Phase 1: Validate input
            logger.info(f"Processing request for customer: {input_data.get('customer_id')}")
            validated_input = validate_input(input_data)
            
            # Phase 2: Retrieve context
            customer_history = await get_customer_history(validated_input['customer_id'])
            knowledge_docs = await search_knowledge_base(validated_input['customer_query'])
            sentiment = calculate_sentiment(validated_input['customer_query'])
            
            # Phase 3: Build prompt with context
            prompt = self._build_prompt(
                query=validated_input['customer_query'],
                history=customer_history,
                knowledge=knowledge_docs,
                sentiment=sentiment
            )
            
            # Phase 4: Generate response
            raw_response = await self.llm.ainvoke(prompt)
            
            # Phase 5: Calculate confidence
            confidence_score = self._calculate_confidence(raw_response, knowledge_docs)
            
            # Phase 6: Format output
            formatted_response = format_response(
                response=raw_response.content,
                confidence=confidence_score,
                metadata={
                    'sentiment': sentiment,
                    'sources': [doc['id'] for doc in knowledge_docs]
                }
            )
            
            # Phase 7: Validate output
            validated_output = validate_output(formatted_response)
            
            logger.info(f"Successfully processed request with confidence: {confidence_score}")
            return validated_output
            
        except Exception as e:
            logger.error(f"Agent execution failed: {str(e)}")
            raise
    
    def _build_prompt(self, query: str, history: Dict, knowledge: list, sentiment: str) -> str:
        """Build contextualized prompt for LLM"""
        context = f"""
Customer Query: {query}
Sentiment: {sentiment}
Previous Interactions: {len(history.get('interactions', []))}
Relevant Knowledge: {len(knowledge)} documents found
        """
        return context
    
    def _calculate_confidence(self, response: Any, knowledge_docs: list) -> float:
        """Calculate confidence score based on response quality"""
        # Implement confidence calculation logic
        base_confidence = 0.85
        if len(knowledge_docs) > 3:
            base_confidence += 0.1
        return min(base_confidence, 1.0)
`
        },
        {
          path: 'src/agents/tools.py',
          language: 'python',
          content: `from typing import Dict, Any, List
import aiohttp
import asyncpg
from langchain.tools import tool
import os

# Database configuration
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'port': int(os.getenv('DB_PORT', 5432)),
    'database': os.getenv('DB_NAME', 'agent_db'),
    'user': os.getenv('DB_USER', 'postgres'),
    'password': os.getenv('DB_PASSWORD')
}

@tool
async def get_customer_history(customer_id: str) -> Dict[str, Any]:
    """
    Retrieve customer interaction history from database
    
    Args:
        customer_id: Unique identifier for the customer
        
    Returns:
        Dictionary containing customer history and metadata
    """
    try:
        conn = await asyncpg.connect(**DB_CONFIG)
        
        query = """
            SELECT * FROM customer_interactions 
            WHERE customer_id = $1 
            ORDER BY created_at DESC 
            LIMIT 10
        """
        
        rows = await conn.fetch(query, customer_id)
        await conn.close()
        
        return {
            'customer_id': customer_id,
            'interactions': [dict(row) for row in rows],
            'total_count': len(rows)
        }
    except Exception as e:
        raise Exception(f"Failed to retrieve customer history: {str(e)}")

@tool
async def search_knowledge_base(query: str) -> List[Dict[str, Any]]:
    """
    Semantic search across knowledge base using vector similarity
    
    Args:
        query: Search query text
        
    Returns:
        List of relevant documents with similarity scores
    """
    try:
        # Mock implementation - replace with actual vector DB
        async with aiohttp.ClientSession() as session:
            async with session.post(
                'http://vector-db:8000/search',
                json={'query': query, 'top_k': 5}
            ) as response:
                results = await response.json()
                return results.get('documents', [])
    except Exception as e:
        raise Exception(f"Knowledge base search failed: {str(e)}")

@tool
def calculate_sentiment(text: str) -> str:
    """
    Analyze sentiment of customer query
    
    Args:
        text: Customer query text
        
    Returns:
        Sentiment label: positive, negative, or neutral
    """
    # Mock implementation - replace with actual sentiment analysis
    from textblob import TextBlob
    
    analysis = TextBlob(text)
    polarity = analysis.sentiment.polarity
    
    if polarity > 0.1:
        return "positive"
    elif polarity < -0.1:
        return "negative"
    else:
        return "neutral"
`
        },
        {
          path: 'src/agents/validator.py',
          language: 'python',
          content: `from typing import Dict, Any
from pydantic import BaseModel, Field, validator
import re

class AgentInput(BaseModel):
    """Input validation schema"""
    customer_query: str = Field(..., min_length=10, max_length=1000)
    customer_id: str = Field(..., regex=r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
    context: Dict[str, Any] = Field(default_factory=dict)
    
    @validator('customer_query')
    def validate_query(cls, v):
        # Remove any potential SQL injection patterns
        dangerous_patterns = ['DROP', 'DELETE', 'INSERT', 'UPDATE', '--', ';']
        for pattern in dangerous_patterns:
            if pattern.lower() in v.lower():
                raise ValueError(f"Query contains potentially dangerous pattern: {pattern}")
        return v

class AgentOutput(BaseModel):
    """Output validation schema"""
    response: str = Field(..., min_length=1)
    confidence_score: float = Field(..., ge=0.0, le=1.0)
    suggested_actions: list = Field(default_factory=list)
    escalate_to_human: bool = False
    metadata: Dict[str, Any] = Field(default_factory=dict)

def validate_input(data: Dict[str, Any]) -> Dict[str, Any]:
    """Validate agent input data"""
    try:
        validated = AgentInput(**data)
        return validated.dict()
    except Exception as e:
        raise ValueError(f"Input validation failed: {str(e)}")

def validate_output(data: Dict[str, Any]) -> Dict[str, Any]:
    """Validate agent output data"""
    try:
        validated = AgentOutput(**data)
        return validated.dict()
    except Exception as e:
        raise ValueError(f"Output validation failed: {str(e)}")
`
        },
        {
          path: 'src/agents/formatter.py',
          language: 'python',
          content: `from typing import Dict, Any
import time

def format_response(
    response: str,
    confidence: float,
    metadata: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Format agent response to standard output structure
    
    Args:
        response: Raw response text from LLM
        confidence: Confidence score (0-1)
        metadata: Additional metadata
        
    Returns:
        Formatted response dictionary
    """
    
    # Determine if escalation needed
    escalate = confidence < 0.7 or 'escalate' in response.lower()
    
    # Extract suggested actions (mock implementation)
    suggested_actions = []
    if 'track' in response.lower():
        suggested_actions.append('Check tracking status')
    if 'refund' in response.lower():
        suggested_actions.append('Process refund request')
    
    return {
        'response': response.strip(),
        'confidence_score': round(confidence, 3),
        'suggested_actions': suggested_actions,
        'escalate_to_human': escalate,
        'metadata': {
            'timestamp': int(time.time()),
            'response_time_ms': metadata.get('response_time', 0),
            'tools_used': metadata.get('tools', []),
            'knowledge_sources': metadata.get('sources', []),
            'sentiment': metadata.get('sentiment', 'neutral')
        }
    }
`
        },
        {
          path: 'src/api/routes_agent.py',
          language: 'python',
          content: `from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel
from typing import Dict, Any, Optional
import logging
from datetime import datetime
from src.agents.orchestrator import CustomerSupportAgent

router = APIRouter()
logger = logging.getLogger(__name__)

# Initialize agent
agent = CustomerSupportAgent()

class AgentRequest(BaseModel):
    customer_query: str
    customer_id: str
    context: Optional[Dict[str, Any]] = {}

class AgentResponse(BaseModel):
    response: str
    confidence_score: float
    suggested_actions: list
    escalate_to_human: bool
    metadata: Dict[str, Any]

@router.post("/agent/execute", response_model=AgentResponse)
async def execute_agent(
    request: AgentRequest,
    background_tasks: BackgroundTasks
):
    """
    Execute the AI agent with customer query
    
    Returns structured response with confidence score and actions
    """
    start_time = datetime.now()
    
    try:
        logger.info(f"Agent execution started for customer: {request.customer_id}")
        
        # Execute agent
        result = await agent.execute({
            'customer_query': request.customer_query,
            'customer_id': request.customer_id,
            'context': request.context
        })
        
        # Calculate response time
        response_time = (datetime.now() - start_time).total_seconds() * 1000
        result['metadata']['response_time_ms'] = int(response_time)
        
        # Log analytics in background
        background_tasks.add_task(
            log_analytics,
            customer_id=request.customer_id,
            response_time=response_time,
            confidence=result['confidence_score']
        )
        
        logger.info(f"Agent execution completed in {response_time}ms")
        return result
        
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Agent execution failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal agent error")

@router.get("/agent/health")
async def agent_health():
    """Check agent health status"""
    return {
        "status": "healthy",
        "agent": "CustomerSupportAgent",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }

async def log_analytics(customer_id: str, response_time: float, confidence: float):
    """Background task to log agent analytics"""
    # Implement analytics logging
    logger.info(f"Analytics: customer={customer_id}, time={response_time}ms, confidence={confidence}")
`
        },
        {
          path: 'requirements.txt',
          language: 'text',
          content: `fastapi==0.104.1
uvicorn[standard]==0.24.0
langchain==0.1.0
openai==1.3.0
pydantic==2.5.0
asyncpg==0.29.0
aiohttp==3.9.0
python-dotenv==1.0.0
textblob==0.17.1
redis==5.0.1
pinecone-client==2.2.4
`
        },
        {
          path: 'README.md',
          language: 'markdown',
          content: `# Customer Support Automation Agent

## Overview
Production-grade AI Agent built with PYX Agent System for automated customer support.

## Features
- Context-aware response generation
- Multi-source knowledge base integration
- Confidence scoring and auto-escalation
- Real-time sentiment analysis
- Comprehensive error handling
- Full observability and logging

## Architecture
\`\`\`
src/
├── agents/
│   ├── orchestrator.py    # Main agent logic
│   ├── tools.py          # Tool implementations
│   ├── validator.py      # Input/output validation
│   └── formatter.py      # Response formatting
├── api/
│   └── routes_agent.py   # FastAPI endpoints
└── main.py              # Application entry point
\`\`\`

## Setup

1. Install dependencies:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Set environment variables:
\`\`\`bash
export OPENAI_API_KEY=your_key_here
export DB_HOST=localhost
export DB_NAME=agent_db
export DB_USER=postgres
export DB_PASSWORD=your_password
\`\`\`

3. Run the agent:
\`\`\`bash
python main.py
\`\`\`

## API Usage

### Execute Agent
\`\`\`bash
curl -X POST http://localhost:8000/api/v1/agent/execute \\
  -H "Content-Type: application/json" \\
  -d '{
    "customer_query": "Where is my package?",
    "customer_id": "123e4567-e89b-12d3-a456-426614174000",
    "context": {}
  }'
\`\`\`

### Response Format
\`\`\`json
{
  "response": "Your package is currently in transit...",
  "confidence_score": 0.92,
  "suggested_actions": ["Check tracking status"],
  "escalate_to_human": false,
  "metadata": {
    "response_time_ms": 1240,
    "tools_used": ["search_knowledge_base", "get_customer_history"],
    "knowledge_sources": ["doc_123", "doc_456"],
    "sentiment": "neutral"
  }
}
\`\`\`

## Security
- All API keys stored in environment variables
- Input validation prevents injection attacks
- Customer data encrypted at rest and in transit
- Rate limiting enabled (100 req/min per customer)
- Comprehensive audit logging

## Performance
- Average response time: < 2 seconds
- Caching for frequently accessed data
- Async processing for non-critical tasks
- Connection pooling for database queries
`
        }
      ];
      setGeneratedCode(mockCodeFiles);
    });

    // Phase 4: Validation & Deployment
    await executePhase(4, async () => {
      // Final validation phase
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

    try {
      // Execute phase logic
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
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
      handleDownload(file.path.split('/').pop() || 'file.txt', file.content);
    });
    toast.success('All files downloaded');
  };

  const getPhaseIcon = (phase: PhaseStatus) => {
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
        subtitle="Advanced AI Agent Architect - Transform natural language into production-ready agents"
        icon={Bot}
        actions={
          <div className="flex items-center gap-3">
            <Badge className="bg-[#C21807]/10 text-[#C21807] border-[#C21807]/20">
              <Sparkles className="w-3 h-3 mr-1" />
              4-Phase Pipeline
            </Badge>
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => toast.info('Documentation coming soon')}
            >
              <FileText className="w-4 h-4" />
              Documentation
            </Button>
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
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">Agent Request</h3>
            </div>
            
            <Textarea
              value={userRequest}
              onChange={(e) => setUserRequest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isBuilding && userRequest.trim()) {
                    handleBuildAgent();
                  }
                }
              }}
              placeholder="Describe your agent in natural language...&#10;&#10;Example: Create a customer support agent that can answer questions about order tracking, handle complaints, and escalate complex issues to human agents. It should integrate with our CRM system and send notifications via email."
              className="min-h-[200px] mb-4 text-sm"
              disabled={isBuilding}
            />

              <Button
              onClick={handleBuildAgent}
              disabled={isBuilding || !userRequest.trim()}
              className="w-full bg-linear-to-r from-[#C21807] to-[#F5C518] hover:opacity-90 gap-2"
            >
              {isBuilding ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Building Agent...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Build Agent
                </>
              )}
            </Button>
          </Card>

          {/* Phases Progress */}
          <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold text-[#1A1A1A]">Pipeline Progress</h3>
              <Badge variant="outline">{Math.round(getPhaseProgress())}%</Badge>
            </div>
            
            <Progress value={getPhaseProgress()} className="mb-6" />

            <div className="space-y-4">
              {phases.map((phase, index) => (
                <div key={phase.id}>
                  <div className="flex items-start gap-3">
                    <div className="mt-1">{getPhaseIcon(phase)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-[#1A1A1A]">{phase.name}</p>
                        <Badge 
                          className={`text-xs ${
                            phase.status === 'completed' ? 'bg-green-100 text-green-700' :
                            phase.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                            phase.status === 'error' ? 'bg-red-100 text-red-700' :
                            'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {phase.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#5C5F62]">{phase.description}</p>
                    </div>
                  </div>
                  {index < phases.length - 1 && (
                    <div className="ml-3 mt-2 mb-2 border-l-2 border-[#E0E3E6] h-6" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          {(agentRequirements || promptTemplate || generatedCode.length > 0) && (
            <Card className="p-6 bg-white rounded-xl shadow-sm border-none">
              <h3 className="text-[18px] font-semibold text-[#1A1A1A] mb-4">Agent Summary</h3>
              <div className="space-y-3">
                {agentRequirements && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#5C5F62]">Workflow Steps</span>
                      <Badge variant="outline">{agentRequirements.workflow_steps.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#5C5F62]">Required Tools</span>
                      <Badge variant="outline">{agentRequirements.required_tools.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#5C5F62]">Integrations</span>
                      <Badge variant="outline">{agentRequirements.integrations.length}</Badge>
                    </div>
                  </>
                )}
                {generatedCode.length > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#5C5F62]">Generated Files</span>
                    <Badge variant="outline">{generatedCode.length}</Badge>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Right Panel - Outputs */}
        <div className="col-span-8">
          <Card className="bg-white rounded-xl shadow-sm border-none">
            <Tabs defaultValue="overview" className="w-full">
              <div className="border-b border-[#E0E3E6] px-6 pt-4">
                <TabsList className="bg-transparent">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="requirements" disabled={!agentRequirements}>
                    Requirements
                  </TabsTrigger>
                  <TabsTrigger value="prompts" disabled={!promptTemplate}>
                    Prompt Templates
                  </TabsTrigger>
                  <TabsTrigger value="code" disabled={generatedCode.length === 0}>
                    Generated Code
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Overview Tab */}
              <TabsContent value="overview" className="p-6">
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-[#C21807]/10 rounded-full mb-4">
                    <Bot className="w-10 h-10 text-[#C21807]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
                    Welcome to PYX Agent System
                  </h3>
                  <p className="text-[#5C5F62] mb-6 max-w-xl mx-auto">
                    Enter your agent requirements in natural language and let our 4-phase pipeline
                    transform it into production-ready code with structured requirements, optimized prompts,
                    and complete FastAPI implementation.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto mt-8">
                    <div className="p-4 bg-[#F5F7FA] rounded-lg text-left">
                      <Database className="w-6 h-6 text-[#C21807] mb-2" />
                      <p className="font-medium text-[#1A1A1A] mb-1">Smart Extraction</p>
                      <p className="text-xs text-[#5C5F62]">
                        Automatically infer requirements, dependencies, and architecture
                      </p>
                    </div>
                    
                    <div className="p-4 bg-[#F5F7FA] rounded-lg text-left">
                      <Zap className="w-6 h-6 text-[#F5C518] mb-2" />
                      <p className="font-medium text-[#1A1A1A] mb-1">Production-Ready</p>
                      <p className="text-xs text-[#5C5F62]">
                        Generate complete Python/FastAPI code with best practices
                      </p>
                    </div>
                    
                    <div className="p-4 bg-[#F5F7FA] rounded-lg text-left">
                      <Shield className="w-6 h-6 text-[#2E7D32] mb-2" />
                      <p className="font-medium text-[#1A1A1A] mb-1">Built-in Security</p>
                      <p className="text-xs text-[#5C5F62]">
                        Includes validation, error handling, and security controls
                      </p>
                    </div>
                    
                    <div className="p-4 bg-[#F5F7FA] rounded-lg text-left">
                      <Activity className="w-6 h-6 text-[#1976D2] mb-2" />
                      <p className="font-medium text-[#1A1A1A] mb-1">Optimized Performance</p>
                      <p className="text-xs text-[#5C5F62]">
                        Async operations, caching, and connection pooling
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Requirements Tab */}
              <TabsContent value="requirements" className="p-0">
                {agentRequirements && (
                  <ScrollArea className="h-[calc(100vh-280px)]">
                    <div className="p-6 space-y-6">
                      {/* Agent Info */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A]">Agent Information</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(JSON.stringify(agentRequirements, null, 2))}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg space-y-2">
                          <div>
                            <span className="text-xs text-[#5C5F62]">Name:</span>
                            <p className="font-medium text-[#1A1A1A]">{agentRequirements.agent_name}</p>
                          </div>
                          <div>
                            <span className="text-xs text-[#5C5F62]">Description:</span>
                            <p className="text-sm text-[#1A1A1A]">{agentRequirements.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Workflow Steps */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Workflow Steps</h4>
                        <div className="space-y-2">
                          {agentRequirements.workflow_steps.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                              <ChevronRight className="w-4 h-4 text-[#C21807] mt-0.5" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Required Tools */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Required Tools</h4>
                        <div className="flex flex-wrap gap-2">
                          {agentRequirements.required_tools.map((tool, idx) => (
                            <Badge key={idx} variant="outline" className="bg-[#0B1B34]/5">
                              <Database className="w-3 h-3 mr-1" />
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Security Requirements */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Security Requirements</h4>
                        <div className="space-y-2">
                          {agentRequirements.security_requirements.map((req, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                              <Shield className="w-4 h-4 text-green-600 mt-0.5" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{req}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Performance Considerations */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Performance Considerations</h4>
                        <div className="space-y-2">
                          {agentRequirements.performance_considerations.map((perf, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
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
                          <h4 className="font-semibold text-[#1A1A1A]">System Prompt</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.system_prompt)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono">
                            {promptTemplate.system_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Instruction Prompt */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A]">Instruction Prompt</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.instruction_prompt)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#F5F7FA] rounded-lg">
                          <pre className="text-sm text-[#1A1A1A] whitespace-pre-wrap font-mono">
                            {promptTemplate.instruction_prompt}
                          </pre>
                        </div>
                      </div>

                      {/* Variables */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Variables</h4>
                        <div className="space-y-2">
                          {Object.entries(promptTemplate.variables).map(([key, value], idx) => (
                            <div key={idx} className="p-3 bg-[#F5F7FA] rounded-lg">
                              <code className="text-sm text-[#C21807] font-mono">{key}</code>
                              <p className="text-sm text-[#5C5F62] mt-1">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tool Usage Policy */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Tool Usage Policy</h4>
                        <div className="space-y-2">
                          {promptTemplate.tool_usage_policy.map((policy, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                              <ChevronRight className="w-4 h-4 text-[#C21807] mt-0.5" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{policy}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Error Handling Rules */}
                      <div>
                        <h4 className="font-semibold text-[#1A1A1A] mb-3">Error Handling Rules</h4>
                        <div className="space-y-2">
                          {promptTemplate.error_handling_rules.map((rule, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
                              <p className="text-sm text-[#1A1A1A] flex-1">{rule}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Output Format */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-[#1A1A1A]">Output Format Specification</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(promptTemplate.output_format_spec)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-4 bg-[#0B1B34] rounded-lg">
                          <pre className="text-sm text-[#2ECC71] whitespace-pre-wrap font-mono">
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
                    <div className="w-64 border-r border-[#E0E3E6] p-4 overflow-y-auto">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-[#1A1A1A] text-sm">Files</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleDownloadAll}
                          className="h-7"
                        >
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                      <div className="space-y-1">
                        {generatedCode.map((file, idx) => {
                          const isFolder = file.path.includes('/');
                          const fileName = file.path.split('/').pop();
                          const folderPath = file.path.split('/').slice(0, -1).join('/');
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedFileIndex(idx)}
                              className={`w-full text-left p-2 rounded text-sm transition-colors ${
                                selectedFileIndex === idx
                                  ? 'bg-[#C21807]/10 text-[#C21807]'
                                  : 'hover:bg-[#F5F7FA] text-[#1A1A1A]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <File className="w-4 h-4 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  {isFolder && (
                                    <p className="text-xs text-[#5C5F62] truncate">{folderPath}/</p>
                                  )}
                                  <p className="truncate">{fileName}</p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Code Viewer */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between p-4 border-b border-[#E0E3E6]">
                        <div className="flex items-center gap-2">
                          <Code2 className="w-4 h-4 text-[#C21807]" />
                          <span className="font-medium text-[#1A1A1A]">
                            {generatedCode[selectedFileIndex]?.path}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {generatedCode[selectedFileIndex]?.language}
                          </Badge>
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
                        <div className="p-4">
                          <pre className="text-sm font-mono text-[#2ECC71] bg-[#0B1B34] p-4 rounded-lg overflow-x-auto">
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
