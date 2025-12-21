// Comprehensive credential definitions for all integration services
export interface CredentialField {
  label: string;
  key: string;
  type: 'text' | 'password' | 'number' | 'boolean' | 'select' | 'textarea' | 'url';
  required: boolean;
  placeholder?: string;
  default?: string | number | boolean;
  readonly?: boolean;
  hidden?: boolean;
  description?: string;
  options?: { label: string; value: string }[];
}

export interface CredentialDefinition {
  id: string;
  name: string;
  category: string;
  authType: 'OAuth2' | 'API Key' | 'Basic Auth' | 'Bearer Token' | 'JWT' | 'Database' | 'SSH' | 'Custom';
  icon?: string;
  description: string;
  fields: CredentialField[];
  docsUrl?: string;
}

export const credentialDefinitions: CredentialDefinition[] = [
  // === Communication & Messaging ===
  {
    id: 'gmail-oauth2',
    name: 'Gmail OAuth2 API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'Connect to Gmail for sending and reading emails',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'OAuth Scope', key: 'scope', type: 'text', required: true, default: 'https://mail.google.com/' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'text', required: false, readonly: true },
    ],
    docsUrl: 'https://developers.google.com/gmail/api'
  },
  {
    id: 'slack-oauth2',
    name: 'Slack OAuth2 API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'Connect to Slack for messaging and workspace management',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'OAuth Scopes', key: 'scope', type: 'text', required: true, description: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'slack-api',
    name: 'Slack API',
    category: 'Communication',
    authType: 'Bearer Token',
    description: 'Connect to Slack using Bot/User tokens',
    fields: [
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'discord-bot',
    name: 'Discord Bot API',
    category: 'Communication',
    authType: 'Bearer Token',
    description: 'Connect Discord bot for server management',
    fields: [
      { label: 'Bot Token', key: 'botToken', type: 'password', required: true },
      { label: 'Application ID', key: 'applicationId', type: 'text', required: false },
    ]
  },
  {
    id: 'discord-oauth2',
    name: 'Discord OAuth2 API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'OAuth2 authentication for Discord',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URI', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'discord-webhook',
    name: 'Discord Webhook',
    category: 'Communication',
    authType: 'Custom',
    description: 'Send messages to Discord via webhook',
    fields: [
      { label: 'Webhook URL', key: 'webhookUrl', type: 'url', required: true },
    ]
  },
  {
    id: 'telegram-api',
    name: 'Telegram API',
    category: 'Communication',
    authType: 'Bearer Token',
    description: 'Connect to Telegram Bot API',
    fields: [
      { label: 'Bot Token', key: 'botToken', type: 'password', required: true },
    ]
  },
  {
    id: 'whatsapp-api',
    name: 'WhatsApp API',
    category: 'Communication',
    authType: 'Bearer Token',
    description: 'WhatsApp Business API integration',
    fields: [
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
      { label: 'Phone Number ID', key: 'phoneNumberId', type: 'text', required: true },
      { label: 'Business Account ID', key: 'businessAccountId', type: 'text', required: false },
    ]
  },
  {
    id: 'whatsapp-oauth',
    name: 'WhatsApp OAuth API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'WhatsApp OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'twilio-api',
    name: 'Twilio API',
    category: 'Communication',
    authType: 'Basic Auth',
    description: 'SMS, Voice, and Video communications',
    fields: [
      { label: 'Account SID', key: 'accountSid', type: 'text', required: true },
      { label: 'Auth Token', key: 'authToken', type: 'password', required: true },
    ]
  },
  {
    id: 'smtp',
    name: 'SMTP',
    category: 'Communication',
    authType: 'Basic Auth',
    description: 'Send emails via SMTP protocol',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 587 },
      { label: 'Username', key: 'user', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
      { label: 'Use TLS', key: 'secure', type: 'boolean', required: false, default: true },
    ]
  },
  {
    id: 'imap',
    name: 'IMAP',
    category: 'Communication',
    authType: 'Basic Auth',
    description: 'Read emails via IMAP protocol',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 993 },
      { label: 'Username', key: 'user', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
      { label: 'Use TLS', key: 'tls', type: 'boolean', required: false, default: true },
    ]
  },

  // === Productivity & Collaboration ===
  {
    id: 'notion-api',
    name: 'Notion API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Access Notion databases, pages, and blocks',
    fields: [
      { label: 'Integration Token', key: 'accessToken', type: 'password', required: true },
      { label: 'Notion API Version', key: 'notionVersion', type: 'text', required: true, default: '2022-06-28' },
    ],
    docsUrl: 'https://developers.notion.com'
  },
  {
    id: 'notion-oauth2',
    name: 'Notion OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 authentication for Notion',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URI', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'airtable-api',
    name: 'Airtable API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Connect to Airtable bases and tables',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'airtable-oauth2',
    name: 'Airtable OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 for Airtable',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'airtable-pat',
    name: 'Airtable Personal Access Token API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Airtable Personal Access Token authentication',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'asana-api',
    name: 'Asana API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Project management with Asana',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'asana-oauth2',
    name: 'Asana OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 for Asana',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'trello-api',
    name: 'Trello API',
    category: 'Productivity',
    authType: 'API Key',
    description: 'Manage Trello boards and cards',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'monday-api',
    name: 'Monday.com API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Connect to Monday.com workspaces',
    fields: [
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'monday-oauth2',
    name: 'Monday.com OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 for Monday.com',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'clickup-api',
    name: 'ClickUp API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'ClickUp task management',
    fields: [
      { label: 'API Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'clickup-oauth2',
    name: 'ClickUp OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 for ClickUp',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'todoist-api',
    name: 'Todoist API',
    category: 'Productivity',
    authType: 'Bearer Token',
    description: 'Todoist task management',
    fields: [
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'todoist-oauth2',
    name: 'Todoist OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 for Todoist',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },

  // === Google Services ===
  {
    id: 'google-oauth2',
    name: 'Google OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'General Google OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'textarea', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-service-account',
    name: 'Google Service Account API',
    category: 'Google Services',
    authType: 'JWT',
    description: 'Server-to-server Google authentication',
    fields: [
      { label: 'Service Account Email', key: 'email', type: 'text', required: true },
      { label: 'Private Key', key: 'privateKey', type: 'textarea', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-drive-oauth2',
    name: 'Google Drive OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Access Google Drive files and folders',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-sheets-oauth2',
    name: 'Google Sheets OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Read and write Google Sheets',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-calendar-oauth2',
    name: 'Google Calendar OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Manage Google Calendar events',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-docs-oauth2',
    name: 'Google Docs OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Create and edit Google Docs',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-slides-oauth2',
    name: 'Google Slides OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Create and edit Google Slides',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },

  // === Databases ===
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'Database',
    authType: 'Database',
    description: 'Connect to PostgreSQL database',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 5432 },
      { label: 'Database', key: 'database', type: 'text', required: true },
      { label: 'Username', key: 'user', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
      { label: 'Use SSL/TLS', key: 'ssl', type: 'boolean',required: false, default: false },
      { label: 'Schema', key: 'schema', type: 'text', required: false, default: 'public' },
    ],
    docsUrl: 'https://www.postgresql.org/docs/'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    authType: 'Database',
    description: 'Connect to MySQL database',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 3306 },
      { label: 'Database', key: 'database', type: 'text', required: true },
      { label: 'Username', key: 'user', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
      { label: 'Use SSL', key: 'ssl', type: 'boolean',required: false, default: false },
    ]
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    authType: 'Database',
    description: 'Connect to MongoDB database',
    fields: [
      { label: 'Connection String', key: 'connectionString', type: 'text', required: true },
      { label: 'Database Name', key: 'database', type: 'text', required: false },
    ]
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Database',
    authType: 'Database',
    description: 'Connect to Redis in-memory database',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 6379 },
      { label: 'Password', key: 'password', type: 'password', required: false },
      { label: 'Database Index', key: 'database', type: 'number', required: false, default: 0 },
    ]
  },
  {
    id: 'mssql',
    name: 'Microsoft SQL',
    category: 'Database',
    authType: 'Database',
    description: 'Connect to Microsoft SQL Server',
    fields: [
      { label: 'Server', key: 'server', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 1433 },
      { label: 'Database', key: 'database', type: 'text', required: true },
      { label: 'Username', key: 'user', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'elasticsearch',
    name: 'Elasticsearch API',
    category: 'Database',
    authType: 'Basic Auth',
    description: 'Search and analytics engine',
    fields: [
      { label: 'Base URL', key: 'baseUrl', type: 'url', required: true },
      { label: 'Username', key: 'username', type: 'text', required: false },
      { label: 'Password', key: 'password', type: 'password', required: false },
    ]
  },

  // === AI & ML Services ===
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'GPT models and AI services',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
      { label: 'Organization ID', key: 'organizationId', type: 'text', required: false },
    ],
    docsUrl: 'https://platform.openai.com/docs'
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Claude AI models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini (PaLM) API',
    category: 'AI & ML',
    authType: 'API Key',
    description: 'Google Gemini AI models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'azure-openai',
    name: 'Azure OpenAI',
    category: 'AI & ML',
    authType: 'API Key',
    description: 'Azure-hosted OpenAI services',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
      { label: 'Resource Name', key: 'resourceName', type: 'text', required: true },
      { label: 'Deployment Name', key: 'deploymentName', type: 'text', required: true },
    ]
  },
  {
    id: 'huggingface',
    name: 'HuggingFace API',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Access HuggingFace models',
    fields: [
      { label: 'API Token', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'cohere',
    name: 'Cohere API',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Cohere language models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'groq',
    name: 'Groq',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Groq AI inference',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'AI & ML',
    authType: 'API Key',
    description: 'DeepSeek AI models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'mistral',
    name: 'Mistral Cloud API',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Mistral AI models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'perplexity',
    name: 'Perplexity API',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Perplexity AI search',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'xai',
    name: 'xAI',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'xAI Grok models',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'ollama',
    name: 'Ollama',
    category: 'AI & ML',
    authType: 'Custom',
    description: 'Local AI model hosting',
    fields: [
      { label: 'Base URL', key: 'baseUrl', type: 'url', required: true },
    ]
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Unified AI model API',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },

  // === CRM & Marketing ===
  {
    id: 'hubspot-api',
    name: 'HubSpot API',
    category: 'CRM',
    authType: 'API Key',
    description: 'HubSpot CRM and marketing',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'hubspot-oauth2',
    name: 'HubSpot OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'OAuth2 for HubSpot',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'salesforce-oauth2',
    name: 'Salesforce OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'Salesforce CRM OAuth',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Environment', key: 'environment', type: 'select', required: true, options: [
        { label: 'Production', value: 'production' },
        { label: 'Sandbox', value: 'sandbox' }
      ]},
    ]
  },
  {
    id: 'salesforce-jwt',
    name: 'Salesforce JWT API',
    category: 'CRM',
    authType: 'JWT',
    description: 'Salesforce server-to-server auth',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Private Key', key: 'privateKey', type: 'textarea', required: true },
    ]
  },
  {
    id: 'pipedrive-api',
    name: 'Pipedrive API',
    category: 'CRM',
    authType: 'API Key',
    description: 'Pipedrive sales CRM',
    fields: [
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
      { label: 'Company Domain', key: 'domain', type: 'text', required: true },
    ]
  },
  {
    id: 'pipedrive-oauth2',
    name: 'Pipedrive OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'OAuth2 for Pipedrive',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'activecampaign',
    name: 'ActiveCampaign API',
    category: 'Marketing',
    authType: 'API Key',
    description: 'Marketing automation platform',
    fields: [
      { label: 'API URL', key: 'apiUrl', type: 'url', required: true },
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'mailchimp-api',
    name: 'Mailchimp API',
    category: 'Marketing',
    authType: 'API Key',
    description: 'Email marketing platform',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'mailchimp-oauth2',
    name: 'Mailchimp OAuth2 API',
    category: 'Marketing',
    authType: 'OAuth2',
    description: 'OAuth2 for Mailchimp',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'sendgrid',
    name: 'SendGrid API',
    category: 'Marketing',
    authType: 'Bearer Token',
    description: 'Email delivery service',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },
  {
    id: 'brevo',
    name: 'Brevo',
    category: 'Marketing',
    authType: 'API Key',
    description: 'Email and SMS marketing',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },

  // === Cloud Storage ===
  {
    id: 's3',
    name: 'S3',
    category: 'Cloud Storage',
    authType: 'API Key',
    description: 'Amazon S3 object storage',
    fields: [
      { label: 'Access Key ID', key: 'accessKeyId', type: 'text', required: true },
      { label: 'Secret Access Key', key: 'secretAccessKey', type: 'password', required: true },
      { label: 'Region', key: 'region', type: 'text', required: true },
      { label: 'Bucket Name', key: 'bucket', type: 'text', required: false },
    ]
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud Services',
    authType: 'API Key',
    description: 'Amazon Web Services',
    fields: [
      { label: 'Access Key ID', key: 'accessKeyId', type: 'text', required: true },
      { label: 'Secret Access Key', key: 'secretAccessKey', type: 'password', required: true },
      { label: 'Region', key: 'region', type: 'text', required: true },
    ]
  },
  {
    id: 'dropbox-oauth2',
    name: 'Dropbox OAuth2 API',
    category: 'Cloud Storage',
    authType: 'OAuth2',
    description: 'Dropbox file storage',
    fields: [
      { label: 'App Key', key: 'clientId', type: 'text', required: true },
      { label: 'App Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'dropbox-api',
    name: 'Dropbox API',
    category: 'Cloud Storage',
    authType: 'Bearer Token',
    description: 'Dropbox access token',
    fields: [
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'box-oauth2',
    name: 'Box OAuth2 API',
    category: 'Cloud Storage',
    authType: 'OAuth2',
    description: 'Box cloud storage',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },

  // === Development Tools ===
  {
    id: 'github-api',
    name: 'GitHub API',
    category: 'Development',
    authType: 'Bearer Token',
    description: 'GitHub repository management',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'github-oauth2',
    name: 'GitHub OAuth2 API',
    category: 'Development',
    authType: 'OAuth2',
    description: 'OAuth2 for GitHub',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'gitlab-api',
    name: 'GitLab API',
    category: 'Development',
    authType: 'Bearer Token',
    description: 'GitLab repository management',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
      { label: 'GitLab Server URL', key: 'server', type: 'url', required: false },
    ]
  },
  {
    id: 'gitlab-oauth2',
    name: 'GitLab OAuth2 API',
    category: 'Development',
    authType: 'OAuth2',
    description: 'OAuth2 for GitLab',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'bitbucket-api',
    name: 'Bitbucket API',
    category: 'Development',
    authType: 'Basic Auth',
    description: 'Bitbucket repository access',
    fields: [
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'App Password', key: 'appPassword', type: 'password', required: true },
    ]
  },
  {
    id: 'jenkins-api',
    name: 'Jenkins API',
    category: 'Development',
    authType: 'Basic Auth',
    description: 'Jenkins CI/CD automation',
    fields: [
      { label: 'Jenkins URL', key: 'baseUrl', type: 'url', required: true },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'vercel-ai-gateway',
    name: 'Vercel AI Gateway',
    category: 'Development',
    authType: 'Bearer Token',
    description: 'Vercel AI Gateway service',
    fields: [
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'netlify-api',
    name: 'Netlify API',
    category: 'Development',
    authType: 'Bearer Token',
    description: 'Netlify hosting platform',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },

  // === Payment & E-commerce ===
  {
    id: 'stripe-api',
    name: 'Stripe API',
    category: 'Payment',
    authType: 'Bearer Token',
    description: 'Payment processing',
    fields: [
      { label: 'Secret Key', key: 'secretKey', type: 'password', required: true },
    ]
  },
  {
    id: 'paypal-api',
    name: 'PayPal API',
    category: 'Payment',
    authType: 'OAuth2',
    description: 'PayPal payment gateway',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Environment', key: 'environment', type: 'select', required: true, options: [
        { label: 'Sandbox', value: 'sandbox' },
        { label: 'Live', value: 'live' }
      ]},
    ]
  },
  {
    id: 'shopify-api',
    name: 'Shopify API',
    category: 'E-commerce',
    authType: 'API Key',
    description: 'Shopify store management',
    fields: [
      { label: 'Shop Name', key: 'shopName', type: 'text', required: true },
      { label: 'API Key', key: 'apiKey', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'shopify-oauth2',
    name: 'Shopify OAuth2 API',
    category: 'E-commerce',
    authType: 'OAuth2',
    description: 'OAuth2 for Shopify',
    fields: [
      { label: 'Shop Name', key: 'shopName', type: 'text', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'shopify-access-token',
    name: 'Shopify Access Token API',
    category: 'E-commerce',
    authType: 'Bearer Token',
    description: 'Shopify custom app access',
    fields: [
      { label: 'Shop Name', key: 'shopName', type: 'text', required: true },
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'woocommerce-api',
    name: 'WooCommerce API',
    category: 'E-commerce',
    authType: 'API Key',
    description: 'WooCommerce for WordPress',
    fields: [
      { label: 'Store URL', key: 'url', type: 'url', required: true },
      { label: 'Consumer Key', key: 'consumerKey', type: 'text', required: true },
      { label: 'Consumer Secret', key: 'consumerSecret', type: 'password', required: true },
    ]
  },

  // === Authentication Types ===
  {
    id: 'basic-auth',
    name: 'Basic Auth',
    category: 'Authentication',
    authType: 'Basic Auth',
    description: 'HTTP Basic Authentication',
    fields: [
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'bearer-auth',
    name: 'Bearer Auth',
    category: 'Authentication',
    authType: 'Bearer Token',
    description: 'Bearer Token Authentication',
    fields: [
      { label: 'Token', key: 'token', type: 'password', required: true },
    ]
  },
  {
    id: 'header-auth',
    name: 'Header Auth',
    category: 'Authentication',
    authType: 'Custom',
    description: 'Custom Header Authentication',
    fields: [
      { label: 'Header Name', key: 'name', type: 'text', required: true },
      { label: 'Header Value', key: 'value', type: 'password', required: true },
    ]
  },
  {
    id: 'digest-auth',
    name: 'Digest Auth',
    category: 'Authentication',
    authType: 'Custom',
    description: 'HTTP Digest Authentication',
    fields: [
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'oauth1-api',
    name: 'OAuth1 API',
    category: 'Authentication',
    authType: 'Custom',
    description: 'OAuth 1.0 Authentication',
    fields: [
      { label: 'Consumer Key', key: 'consumerKey', type: 'text', required: true },
      { label: 'Consumer Secret', key: 'consumerSecret', type: 'password', required: true },
      { label: 'Access Token', key: 'accessToken', type: 'text', required: true },
      { label: 'Token Secret', key: 'tokenSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'oauth2-api',
    name: 'OAuth2 API',
    category: 'Authentication',
    authType: 'OAuth2',
    description: 'Generic OAuth2 Authentication',
    fields: [
      { label: 'Authorization URL', key: 'authUrl', type: 'url', required: true },
      { label: 'Access Token URL', key: 'accessTokenUrl', type: 'url', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scope', key: 'scope', type: 'text', required: false },
    ]
  },
  {
    id: 'jwt-auth',
    name: 'JWT Auth',
    category: 'Authentication',
    authType: 'JWT',
    description: 'JSON Web Token Authentication',
    fields: [
      { label: 'Secret Key', key: 'secretKey', type: 'password', required: true },
      { label: 'Token Payload (JSON)', key: 'payload', type: 'textarea', required: true },
    ]
  },
  {
    id: 'custom-auth',
    name: 'Custom Auth',
    category: 'Authentication',
    authType: 'Custom',
    description: 'Custom authentication method',
    fields: [
      { label: 'Authentication Details (JSON)', key: 'authData', type: 'textarea', required: true },
    ]
  },

  // === SSH & FTP ===
  {
    id: 'ssh-password',
    name: 'SSH Password',
    category: 'File Transfer',
    authType: 'SSH',
    description: 'SSH connection with password',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 22 },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'ssh-private-key',
    name: 'SSH Private Key',
    category: 'File Transfer',
    authType: 'SSH',
    description: 'SSH connection with private key',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 22 },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Private Key', key: 'privateKey', type: 'textarea', required: true },
      { label: 'Passphrase', key: 'passphrase', type: 'password', required: false },
    ]
  },
  {
    id: 'ftp',
    name: 'FTP',
    category: 'File Transfer',
    authType: 'Basic Auth',
    description: 'File Transfer Protocol',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 21 },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
    ]
  },
  {
    id: 'sftp',
    name: 'SFTP',
    category: 'File Transfer',
    authType: 'SSH',
    description: 'SSH File Transfer Protocol',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 22 },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: false },
      { label: 'Private Key', key: 'privateKey', type: 'textarea', required: false },
    ]
  },

  // === Messaging & Queue ===
  {
    id: 'amqp',
    name: 'AMQP',
    category: 'Messaging',
    authType: 'Custom',
    description: 'Advanced Message Queuing Protocol',
    fields: [
      { label: 'Hostname', key: 'hostname', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 5672 },
      { label: 'Username', key: 'username', type: 'text', required: false },
      { label: 'Password', key: 'password', type: 'password', required: false },
      { label: 'Virtual Host', key: 'vhost', type: 'text', required: false, default: '/' },
    ]
  },
  {
    id: 'rabbitmq',
    name: 'RabbitMQ',
    category: 'Messaging',
    authType: 'Basic Auth',
    description: 'RabbitMQ message broker',
    fields: [
      { label: 'Host', key: 'host', type: 'text', required: true },
      { label: 'Port', key: 'port', type: 'number', required: true, default: 5672 },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Password', key: 'password', type: 'password', required: true },
      { label: 'Virtual Host', key: 'vhost', type: 'text', required: false, default: '/' },
    ]
  },
  {
    id: 'kafka',
    name: 'Kafka',
    category: 'Messaging',
    authType: 'Custom',
    description: 'Apache Kafka event streaming',
    fields: [
      { label: 'Brokers', key: 'brokers', type: 'text', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: false },
      { label: 'SASL Username', key: 'username', type: 'text', required: false },
      { label: 'SASL Password', key: 'password', type: 'password', required: false },
    ]
  },
  {
    id: 'mqtt',
    name: 'MQTT',
    category: 'Messaging',
    authType: 'Custom',
    description: 'MQTT messaging protocol',
    fields: [
      { label: 'Broker URL', key: 'brokerUrl', type: 'text', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: false },
      { label: 'Username', key: 'username', type: 'text', required: false },
      { label: 'Password', key: 'password', type: 'password', required: false },
    ]
  },

  // === Additional Services (Sample - there are 300+ more) ===
  {
    id: 'jira-cloud',
    name: 'Jira SW Cloud API',
    category: 'Productivity',
    authType: 'Basic Auth',
    description: 'Atlassian Jira Cloud',
    fields: [
      { label: 'Email', key: 'email', type: 'text', required: true },
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
      { label: 'Domain', key: 'domain', type: 'text', required: true },
    ]
  },
  {
    id: 'zendesk-api',
    name: 'Zendesk API',
    category: 'Customer Support',
    authType: 'Bearer Token',
    description: 'Zendesk customer support',
    fields: [
      { label: 'Subdomain', key: 'subdomain', type: 'text', required: true },
      { label: 'Email', key: 'email', type: 'text', required: true },
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
    ]
  },
  {
    id: 'intercom-api',
    name: 'Intercom API',
    category: 'Customer Support',
    authType: 'Bearer Token',
    description: 'Intercom customer messaging',
    fields: [
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'figma-api',
    name: 'Figma API',
    category: 'Design',
    authType: 'Bearer Token',
    description: 'Figma design tool API',
    fields: [
      { label: 'Personal Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'linkedin-oauth2',
    name: 'LinkedIn OAuth2 API',
    category: 'Social Media',
    authType: 'OAuth2',
    description: 'LinkedIn professional network',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'x-oauth2',
    name: 'X OAuth2 API',
    category: 'Social Media',
    authType: 'OAuth2',
    description: 'X (Twitter) OAuth2',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'facebook-graph',
    name: 'Facebook Graph API',
    category: 'Social Media',
    authType: 'Bearer Token',
    description: 'Facebook Graph API',
    fields: [
      { label: 'Access Token', key: 'accessToken', type: 'password', required: true },
    ]
  },
  {
    id: 'zoom-oauth2',
    name: 'Zoom OAuth2 API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'Zoom video conferencing',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
    ]
  },
  {
    id: 'supabase-api',
    name: 'Supabase API',
    category: 'Database',
    authType: 'Bearer Token',
    description: 'Supabase backend platform',
    fields: [
      { label: 'Project URL', key: 'url', type: 'url', required: true },
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
    ]
  },

  // === Microsoft Services ===
  {
    id: 'microsoft-oauth2',
    name: 'Microsoft OAuth2 API',
    category: 'Cloud Services',
    authType: 'OAuth2',
    description: 'Microsoft OAuth2 authentication for Azure, Office 365, and Microsoft services',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: false, description: 'Azure AD tenant ID (optional)' },
      { label: 'OAuth Scopes', key: 'scope', type: 'textarea', required: true, description: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },

  // === CRM Services ===
  {
    id: 'zoho-oauth2',
    name: 'Zoho OAuth2',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'Zoho CRM OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'highlevel-oauth2',
    name: 'HighLevel OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'GoHighLevel CRM OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'salesmate-api',
    name: 'Salesmate API',
    category: 'CRM',
    authType: 'Bearer Token',
    description: 'Salesmate CRM API access',
    fields: [
      { label: 'API Token', key: 'accessToken', type: 'password', required: true },
      { label: 'Domain', key: 'domain', type: 'text', required: true, description: 'Your Salesmate domain (e.g., yourcompany.salesmate.io)' },
    ]
  },

  // === Customer Support ===
  {
    id: 'zendesk-oauth2',
    name: 'Zendesk OAuth2 API',
    category: 'Customer Support',
    authType: 'OAuth2',
    description: 'Zendesk OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Subdomain', key: 'subdomain', type: 'text', required: true, description: 'Your Zendesk subdomain' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'helpscout-oauth2',
    name: 'HelpScout OAuth2 API',
    category: 'Customer Support',
    authType: 'OAuth2',
    description: 'HelpScout customer support OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },

  // === Google Services ===
  {
    id: 'google-ads-oauth2',
    name: 'Google Ads OAuth2 API',
    category: 'Marketing',
    authType: 'OAuth2',
    description: 'Google Ads API OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Developer Token', key: 'developerToken', type: 'text', required: true, description: 'Google Ads developer token' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-analytics-oauth2',
    name: 'Google Analytics OAuth2 API',
    category: 'Marketing',
    authType: 'OAuth2',
    description: 'Google Analytics API OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-contacts-oauth2',
    name: 'Google Contacts API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Access Google Contacts via OAuth2',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-tasks-oauth2',
    name: 'Google Tasks API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Access Google Tasks via OAuth2',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },

  // === Generic Connectors ===
  {
    id: 'oauth2-generic',
    name: 'OAuth2 Generic Connector',
    category: 'Authentication',
    authType: 'OAuth2',
    description: 'Generic OAuth2 connector for any service',
    fields: [
      { label: 'Authorization URL', key: 'authUrl', type: 'url', required: true },
      { label: 'Access Token URL', key: 'accessTokenUrl', type: 'url', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scope', key: 'scope', type: 'text', required: false, description: 'OAuth2 scopes (space or comma separated)' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'api-key-auth',
    name: 'API Key Auth',
    category: 'Authentication',
    authType: 'API Key',
    description: 'Generic API Key authentication',
    fields: [
      { label: 'API Key', key: 'apiKey', type: 'password', required: true },
      { label: 'Header Name', key: 'headerName', type: 'text', required: false, default: 'X-API-Key', description: 'Custom header name for API key (optional)' },
    ]
  },
  {
    id: 'webhook-custom',
    name: 'Webhook (Custom Trigger)',
    category: 'Communication',
    authType: 'Custom',
    description: 'Custom webhook trigger for receiving HTTP requests',
    fields: [
      { label: 'Webhook URL', key: 'webhookUrl', type: 'url', required: true, readonly: true, description: 'Generated webhook URL' },
      { label: 'Secret', key: 'secret', type: 'password', required: false, description: 'Optional webhook secret for verification' },
    ]
  },
  {
    id: 'http-request',
    name: 'HTTP Request (REST Client)',
    category: 'Development',
    authType: 'Custom',
    description: 'Generic HTTP/REST client for making API requests',
    fields: [
      { label: 'Base URL', key: 'baseUrl', type: 'url', required: false, description: 'Base URL for API requests (optional)' },
      { label: 'Authentication Type', key: 'authType', type: 'select', required: false, options: [
        { label: 'None', value: 'none' },
        { label: 'Basic Auth', value: 'basic' },
        { label: 'Bearer Token', value: 'bearer' },
        { label: 'API Key', value: 'apikey' },
        { label: 'OAuth2', value: 'oauth2' }
      ], description: 'Select authentication method' },
      { label: 'Username', key: 'username', type: 'text', required: false, description: 'For Basic Auth' },
      { label: 'Password', key: 'password', type: 'password', required: false, description: 'For Basic Auth' },
      { label: 'Bearer Token', key: 'bearerToken', type: 'password', required: false, description: 'For Bearer Token' },
      { label: 'API Key', key: 'apiKey', type: 'password', required: false, description: 'For API Key' },
      { label: 'API Key Header', key: 'apiKeyHeader', type: 'text', required: false, default: 'X-API-Key', description: 'Header name for API Key' },
    ]
  },
  // Add 300+ more credentials here following the same pattern...
];

export const credentialCategories = [
  'All',
  'AI & ML',
  'Authentication',
  'Cloud Services',
  'Cloud Storage',
  'Communication',
  'CRM',
  'Customer Support',
  'Database',
  'Design',
  'Development',
  'E-commerce',
  'File Transfer',
  'Google Services',
  'Marketing',
  'Messaging',
  'Payment',
  'Productivity',
  'Social Media',
];
