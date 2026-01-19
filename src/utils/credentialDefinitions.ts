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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'https://mail.google.com/' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
    id: 'discord-oauth2',
    name: 'Discord OAuth2 API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'OAuth2 authentication for Discord',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URI', key: 'redirectUri', type: 'url', required: false },
    ]
  },
  {
    id: 'discord-bot',
    name: 'Discord Bot',
    category: 'Communication',
    authType: 'Bearer Token',
    description: 'Discord Bot API authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Bot Token', key: 'bot_token', type: 'password', required: true },
      { label: 'Application ID', key: 'application_id', type: 'text', required: true },
    ],
    docsUrl: 'https://discord.com/developers/docs/getting-started'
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
    id: 'zoom',
    name: 'Zoom API',
    category: 'Communication',
    authType: 'OAuth2',
    description: 'Zoom video conferencing and meeting management',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Account ID', key: 'account_id', type: 'text', required: false },
    ],
    docsUrl: 'https://marketplace.zoom.us/docs/api-reference/zoom-api'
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
 
  

  // === Productivity & Collaboration ===
  
  {
    id: 'notion-oauth2',
    name: 'Notion OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'OAuth2 authentication for Notion',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
    ]
  },
  {
    id: 'linear-oauth2',
    name: 'Linear OAuth2 API',
    category: 'Productivity',
    authType: 'OAuth2',
    description: 'Linear issue tracking and project management',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Redirect URI', key: 'redirect_uri', type: 'url', required: true },
    ],
    docsUrl: 'https://developers.linear.app/docs/graphql/get-started'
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-bigquery-oauth2',
    name: 'Google BigQuery OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Access and query Google BigQuery data warehouses',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-nlp-oauth2',
    name: 'Google NLP OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Google Natural Language Processing API for text analysis',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-firestore-oauth2',
    name: 'Google Firestore OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Access Google Cloud Firestore NoSQL database',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-admin-oauth2',
    name: 'Google Admin OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Google Workspace Admin API for managing users and resources',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-business-oauth2',
    name: 'Google Business OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Google My Business API for managing business listings',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },
  {
    id: 'google-perspective-oauth2',
    name: 'Google Perspective OAuth2 API',
    category: 'Google Services',
    authType: 'OAuth2',
    description: 'Google Perspective API for toxicity and content moderation',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },

  // === Databases ===
 
 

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
    id: 'mistral',
    name: 'Mistral AI',
    category: 'AI & ML',
    authType: 'Bearer Token',
    description: 'Mistral AI models and services',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'API Key', key: 'api_key', type: 'password', required: true },
    ],
    docsUrl: 'https://docs.mistral.ai/'
  },
 

  // === CRM & Marketing ===
  
 
 
  
 
  {
    id: 'pipedrive-oauth2',
    name: 'Pipedrive OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'OAuth2 for Pipedrive',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
    ]
  },
  {
    id: 'pipedrive-api',
    name: 'Pipedrive API',
    category: 'CRM',
    authType: 'Bearer Token',
    description: 'Pipedrive API with API token',
    fields: [
      { label: 'Credential Name', key: 'credentialName', type: 'text', required: true },
      { label: 'API Token', key: 'apiToken', type: 'password', required: true },
      { label: 'Company Domain', key: 'companyDomain', type: 'text', required: false, placeholder: 'yourcompany.pipedrive.com' },
    ],
    docsUrl: 'https://developers.pipedrive.com/docs/api/v1'
  },
  {
    id: 'salesforce-oauth2',
    name: 'Salesforce OAuth2',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'Salesforce OAuth2 authentication',
    fields: [
      { label: 'Credential Name', key: 'credentialName', type: 'text', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Environment', key: 'environment', type: 'select', required: true, options: [
        { label: 'Production', value: 'production' },
        { label: 'Sandbox', value: 'sandbox' }
      ]},
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
    ],
    docsUrl: 'https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/'
  },
  {
    id: 'salesforce-api',
    name: 'Salesforce API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'Salesforce API authentication with JWT',
    fields: [
      { label: 'Credential Name', key: 'credentialName', type: 'text', required: true },
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'Private Key', key: 'privateKey', type: 'textarea', required: true, placeholder: 'Paste your private key here' },
      { label: 'Scope', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
    ],
    docsUrl: 'https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/'
  },
  {
    id: 'hubspot-private-app',
    name: 'HubSpot Private App API',
    category: 'CRM',
    authType: 'Bearer Token',
    description: 'HubSpot Private App authentication',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Access Token', key: 'access_token', type: 'password', required: true },
    ],
    docsUrl: 'https://developers.hubspot.com/docs/api/working-with-oauth'
  },
  {
    id: 'hubspot-app-token',
    name: 'HubSpot App Token',
    category: 'CRM',
    authType: 'Bearer Token',
    description: 'HubSpot App Token authentication',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'App Token', key: 'app_token', type: 'password', required: true },
    ],
    docsUrl: 'https://developers.hubspot.com/docs/api/working-with-oauth'
  },
  {
    id: 'hubspot-developer-api',
    name: 'HubSpot Developer API',
    category: 'CRM',
    authType: 'Bearer Token',
    description: 'HubSpot Developer API authentication',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Access Token', key: 'access_token', type: 'password', required: true },
    ],
    docsUrl: 'https://developers.hubspot.com/docs/api/working-with-oauth'
  },
  {
    id: 'hubspot-oauth2',
    name: 'HubSpot OAuth2 API',
    category: 'CRM',
    authType: 'OAuth2',
    description: 'HubSpot OAuth2 authentication',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Redirect URI', key: 'redirect_uri', type: 'url', required: true },
    ],
    docsUrl: 'https://developers.hubspot.com/docs/api/working-with-oauth'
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

 


  // === Cloud Storage ===
  
  {
    id: 'home-assistant-api',
    name: 'Home Assistant API',
    category: 'Cloud Services',
    authType: 'Bearer Token',
    description: 'Home Assistant home automation platform',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Access Token', key: 'access_token', type: 'password', required: true },
      { label: 'Base URL', key: 'base_url', type: 'url', required: true, placeholder: 'http://homeassistant.local:8123' },
    ],
    docsUrl: 'https://developers.home-assistant.io/docs/api/rest'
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
    id: 'bitbucket-api',
    name: 'Bitbucket API',
    category: 'Development',
    authType: 'Basic Auth',
    description: 'Bitbucket repository management',
    fields: [
      { label: 'Credential Name', key: 'credentialName', type: 'text', required: true },
      { label: 'Username', key: 'username', type: 'text', required: true },
      { label: 'App Password', key: 'appPassword', type: 'password', required: true },
    ],
    docsUrl: 'https://developer.atlassian.com/cloud/bitbucket/rest/'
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
  

  // === Authentication Types ===
 
 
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
  
  // === SSH & FTP ===
 
 
  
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
    id: 'medium-oauth2',
    name: 'Medium OAuth2 API',
    category: 'Social Media',
    authType: 'OAuth2',
    description: 'Medium publishing platform OAuth2 authentication',
    fields: [
      { label: 'Credential Name', key: 'credential_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Redirect URI', key: 'redirect_uri', type: 'url', required: true },
    ],
    docsUrl: 'https://github.com/Medium/medium-api-docs'
  },
  
 

  // === Microsoft Services ===
  {
    id: 'outlook-mail-oauth2',
    name: 'Outlook Mail OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Access Outlook Mail for sending and reading emails',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
   
  },
  {
    id: 'outlook-calendar-oauth2',
    name: 'Outlook Calendar OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Manage Outlook Calendar events and meetings',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
    
  },
  {
    id: 'onedrive-oauth2',
    name: 'OneDrive OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Access OneDrive files and folders',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
   
  },
  {
    id: 'microsoft-word-oauth2',
    name: 'Microsoft Word OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Create and edit Microsoft Word documents',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
    
  },
  {
    id: 'microsoft-excel-oauth2',
    name: 'Microsoft Excel OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Read and write Microsoft Excel spreadsheets',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
   
  },
  {
    id: 'microsoft-teams-oauth2',
    name: 'Microsoft Teams OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Access Microsoft Teams for messaging and collaboration',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
 
  },
  {
    id: 'microsoft-tasks-oauth2',
    name: 'Microsoft Tasks OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Access Microsoft To Do and Planner tasks',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
   
  },
  {
    id: 'sharepoint-oauth2',
    name: 'SharePoint OAuth2 API',
    category: 'Microsoft Services',
    authType: 'OAuth2',
    description: 'Access SharePoint sites, lists, and documents',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true, default: '970fd9c2-b63e-4887-a6a9-462238255948' },
      { label: 'Tenant ID', key: 'tenantId', type: 'text', required: true, default: '12e74943-0826-473f-8fdd-1ffe6b2afdc4' },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Authorization URL', key: 'authorizationUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize' },
      { label: 'Token URL', key: 'tokenUrl', type: 'url', required: true, default: 'https://login.microsoftonline.com/common/oauth2/v2.0/token' },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, default: 'openid profile email offline_access User.Read' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: true, default: 'http://localhost:8000/auth/microsoft/callback' },
      { label: 'Response Type', key: 'responseType', type: 'text', required: true, default: 'code', readonly: true },
      { label: 'Response Mode', key: 'responseMode', type: 'text', required: true, default: 'query', readonly: true },
    ],
   
  },
 

  // === CRM Services ===

  // === Zoho Services (individual product connectors) ===
  {
    id: 'zoho-mail-oauth2',
    name: 'Zoho Mail OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho Mail OAuth2 authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/mail/help/'
  },
  {
    id: 'zoho-calendar-oauth2',
    name: 'Zoho Calendar OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho Calendar OAuth2 authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/calendar/help/'
  },
  {
    id: 'zoho-sheets-oauth2',
    name: 'Zoho Sheets OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho Sheets OAuth2 authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/sheet/help/'
  },
  {
    id: 'zoho-bookmarks-oauth2',
    name: 'Zoho Bookmarks OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho Bookmarks OAuth2 authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/bookmarks/help/'
  },
  {
    id: 'zoho-drive-oauth2',
    name: 'Zoho Drive OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho Drive OAuth2 authentication',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/drive/help/'
  },
  {
    id: 'zoho-crm-oauth2',
    name: 'Zoho CRM OAuth2',
    category: 'Zoho Services',
    authType: 'OAuth2',
    description: 'Zoho CRM OAuth2 authentication (product-specific connector)',
    fields: [
      { label: 'Credentials Name', key: 'credentials_name', type: 'text', required: true },
      { label: 'Client ID', key: 'client_id', type: 'text', required: true },
      { label: 'Client Secret', key: 'client_secret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Data Center', key: 'data_center', type: 'select', required: true, default: 'IN', options: [
        { label: 'India (IN)', value: 'IN' },
        { label: 'US (US)', value: 'US' },
        { label: 'EU (EU)', value: 'EU' },
        { label: 'AU (AU)', value: 'AU' }
      ]},
    ],
    docsUrl: 'https://www.zoho.com/crm/developer/docs/'
  },
  
 

  // === Customer Support ===
 
 

  // === Google Services ===
  
  {
    id: 'google-analytics-oauth2',
    name: 'Google Analytics OAuth2 API',
    category: 'Marketing',
    authType: 'OAuth2',
    description: 'Google Analytics API OAuth2 authentication',
    fields: [
      { label: 'Client ID', key: 'clientId', type: 'text', required: true },
      { label: 'Client Secret', key: 'clientSecret', type: 'password', required: true },
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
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
      { label: 'Scopes', key: 'scope', type: 'text', required: true, placeholder: 'Comma-separated scopes' },
      { label: 'Redirect URL', key: 'redirectUri', type: 'url', required: false, placeholder: 'http://localhost:8000/auth/google/callback' },
    ]
  },

  // === Generic Connectors ===
 
  
  
  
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
  'Zoho Services',
  'Customer Support',
  'Database',
  'Design',
  'Development',
  'E-commerce',
  'File Transfer',
  'Google Services',
  'Marketing',
  'Messaging',
  'Microsoft Services',
  'Payment',
  'Productivity',
  'Social Media',
];
