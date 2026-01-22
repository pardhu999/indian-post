import React, { useState, useEffect } from 'react';
import { Search, Plus, Key, Shield, Database, Cloud, Zap, Mail, MessageSquare, CreditCard, Users, BarChart3, Code, Lock, Package, Settings, Filter, Edit2, Trash2, RefreshCw, Download, Upload, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { toast } from 'sonner';
import { credentialDefinitions, credentialCategories, CredentialDefinition } from '../../utils/credentialDefinitions';
import { integrationApi, OAuthScope, CredentialRequest } from '../../api/services/credential/integrationapi';
// Integration API connections removed
// Placeholder types for compatibility
interface IntegrationUrl {
  id: number;
  name: string;
  url: string;
  is_active: boolean;
  created_at: string;
}

interface IntegrationRedirect {
  id: string;
  integration_name: string;
  redirect_uri: string;
  created_at: string;
}

interface BackendCredential {
  id: string | number;
  credential_name: string;
  integration_name?: string;
  provider?: string;
  auth_type?: string;
  is_active?: boolean;
  is_valid?: boolean;
  created_at?: string;
  updated_at?: string;
  status?: 'active' | 'expired' | 'error';
  last_used?: string;
  [key: string]: any;
}

interface SavedCredential {
  id: string;
  name: string;
  type: string;
  definition: CredentialDefinition;
  createdAt: string;
  lastUsed?: string;
  status: 'active' | 'expired' | 'error';
  data?: Record<string, any>;
}

export default function Integrations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedCredentialType, setSelectedCredentialType] = useState<CredentialDefinition | null>(null);
  const [editingCredential, setEditingCredential] = useState<SavedCredential | null>(null);
  const [testingCredentialId, setTestingCredentialId] = useState<string | null>(null);
  const [integrationUrls, setIntegrationUrls] = useState<IntegrationUrl[]>([]);
  const [integrationRedirects, setIntegrationRedirects] = useState<IntegrationRedirect[]>([]);
  const [isLoadingCredentials, setIsLoadingCredentials] = useState(true);
  
  // Saved credentials with state management
  const [savedCredentials, setSavedCredentials] = useState<SavedCredential[]>([]);

  // Handle OAuth callback from Google
  useEffect(() => {
    const handleOAuthCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const state = urlParams.get('state');
      
      // Check if this is an OAuth callback
      if (code && state) {
        try {
          // Store the authorization code in localStorage for reference
          localStorage.setItem('oauthAuthorizationCode', code);
          localStorage.setItem('oauthState', state);
          
          // Remove callback parameters from URL to clean it up - this prevents page refresh
          window.history.replaceState({}, document.title, window.location.pathname);
          
          // Close the credential form (if it's open)
          setCreateDialogOpen(false);
          setSelectedCredentialType(null);
          
          // Show success message after a brief delay
          setTimeout(() => {
            toast.success('OAuth authorization successful', {
              description: 'Your credential has been saved and is ready to use.'
            });
          }, 300);
        } catch (error) {
          toast.error('OAuth callback processing failed', {
            description: 'There was an error processing the OAuth callback.'
          });
        }
      }
    };

    handleOAuthCallback();
  }, []);

  // Reset modal states when dialog closes
  useEffect(() => {
    if (!createDialogOpen) {
      setSelectedCredentialType(null);
      setEditingCredential(null);
    }
  }, [createDialogOpen]);

  // Fetch integration URLs, redirects, and credentials from backend
  useEffect(() => {
    const fetchIntegrationData = async () => {
      setIsLoadingCredentials(true);
      try {
        // Fetch integration redirects from the API
        const redirects = await integrationApi.getIntegrationRedirects();
        setIntegrationRedirects(redirects);
        
        // Fetch credentials from the API
        const credentialsResponse = await integrationApi.getCredentials();
        
        // Extract credentials array from response
        const credentials = credentialsResponse.credentials || [];
        
        // API calls removed - integration service unavailable for other endpoints
        const [urls, googleCredentials] = await Promise.all([
          Promise.resolve([]), // getIntegrationUrls removed
          Promise.resolve([]) // getAllGoogleCredentials removed
        ]);
        setIntegrationUrls(urls);
        
        // Map backend credentials to SavedCredential format
        const mappedCredentials: SavedCredential[] = credentials.map((cred: any, index: number) => {
          // Try to find matching credential definition by integration_name or credential name
          const credNameLower = (cred.credential_name || '').toLowerCase();
          const providerLower = (cred.integration_name || cred.provider || '').toLowerCase();
          
          // Map provider names to credential IDs
          const providerToCredentialId: Record<string, string> = {
            'oauth': 'oauth2-generic',
            'oauth2': 'oauth2-generic',
            'gmail': 'gmail-oauth2',
            'slack': 'slack-oauth2',
            'discord': 'discord-oauth2',
            'whatsapp': 'whatsapp-oauth',
            'notion': 'notion-oauth2',
            'airtable': 'airtable-oauth2',
            'monday': 'monday-oauth2',
            'google': 'google-oauth2',
            'google-drive': 'google-drive-oauth2',
            'google-sheets': 'google-sheets-oauth2',
            'google-calendar': 'google-calendar-oauth2',
            'google-docs': 'google-docs-oauth2',
            'google-slides': 'google-slides-oauth2',
            'pipedrive': 'pipedrive-oauth2',
            'linkedin': 'linkedin-oauth2',
            'github': 'github-oauth2',
            'gitlab': 'gitlab-oauth2',
            'microsoft': 'microsoft-oauth2',
            'outlook-mail': 'outlook-mail-oauth2',
            'outlook-calendar': 'outlook-calendar-oauth2',
            'onedrive': 'onedrive-oauth2',
            'microsoft-word': 'microsoft-word-oauth2',
            'microsoft-excel': 'microsoft-excel-oauth2',
            'microsoft-teams': 'microsoft-teams-oauth2',
            'microsoft-tasks': 'microsoft-tasks-oauth2',
            'sharepoint': 'sharepoint-oauth2',
            'zoho': 'zoho-oauth2',
            'zendesk': 'zendesk-oauth2',
            'helpscout': 'helpscout-oauth2',
            'highlevel': 'highlevel-oauth2',
            'trello': 'trello-api',
            'anthropic': 'anthropic',
            'openai': 'openai',
            'groq': 'groq',
            'deepseek': 'deepseek',
            'huggingface': 'huggingface',
            'twilio': 'twilio-api',
            'smtp': 'smtp',
            'telegram': 'telegram-api',
            'airtable-api': 'airtable-api',
            'jwt': 'jwt-auth',
            'paypal': 'paypal-api',
            'facebook': 'facebook-graph',
            'asana': 'asana-api',
            'ollama': 'ollama',
            'figma': 'figma-api',
            'github-api': 'github-api',
            'gitlab-api': 'gitlab-api',
          };
          
          // Try to find definition by provider mapping first
          let definition = providerLower && providerToCredentialId[providerLower]
            ? credentialDefinitions.find(c => c.id === providerToCredentialId[providerLower])
            : null;
          
          // If not found, try matching by name/ID
          if (!definition) {
            definition = credentialDefinitions.find(c => {
              const defNameLower = c.name.toLowerCase();
              const defIdLower = c.id.toLowerCase();
              
              return defNameLower.includes(providerLower) || 
                     providerLower.includes(defNameLower) ||
                     credNameLower.includes(defIdLower) ||
                     defIdLower.includes(providerLower) ||
                     defIdLower.includes(credNameLower);
            });
          }
          
          // Fallback to oauth2-generic if it's an oauth credential but no match found
          if (!definition && (providerLower.includes('oauth') || credNameLower.includes('oauth'))) {
            definition = credentialDefinitions.find(c => c.id === 'oauth2-generic');
          }
          
          // Final fallback
          if (!definition) {
            definition = credentialDefinitions[0];
          }
          
          // Extract ALL actual data from API response - store everything except metadata fields
          const credentialData: Record<string, any> = {};
          
          // Extract all fields that exist in the API response
          Object.keys(cred).forEach(key => {
            // Skip metadata fields (but keep auth_type for form display)
            if (['id', 'credential_name', 'integration_name', 'is_active', 'is_valid', 'created_at', 'updated_at', 'last_used', 'status', 'provider'].includes(key)) {
              return;
            }
            
            // Map backend field names to form field names
            let formKey = key;
            
            // Handle field name mappings
            if (key === 'auth_type') formKey = 'auth_type'; // Keep auth_type as is
            else if (key === 'secret_key') formKey = 'secretKey';
            else if (key === 'bot_token') formKey = 'botToken';
            else if (key === 'api_key') formKey = 'apiKey';
            else if (key === 'api_token') formKey = 'apiToken';
            else if (key === 'account_sid') formKey = 'accountSid';
            else if (key === 'auth_token') formKey = 'bearerToken';
            else if (key === 'bearer_token') formKey = 'bearerToken';
            else if (key === 'client_id') formKey = 'clientId';
            else if (key === 'client_secret') formKey = 'clientSecret';
            else if (key === 'oauth_scopes' || key === 'scopes') formKey = 'scope';
            else if (key === 'access_token') formKey = 'accessToken';
            else if (key === 'refresh_token') formKey = 'refreshToken';
            else if (key === 'personal_access_token') formKey = 'accessToken';
            else if (key === 'redirect_uri') formKey = 'redirectUri';
            else if (key === 'user') formKey = 'user';
            else if (key === 'username') formKey = 'user'; // SMTP uses 'user' field
            else if (key === 'server') formKey = 'server';
            else if (key === 'serverUrl') formKey = 'server';
            else if (key === 'base_url') formKey = 'baseUrl';
            else if (key === 'model_name') formKey = 'modelName';
            else if (key === 'organizationId') formKey = 'organizationId';
            
            // Store the value
            const value = cred[key];
            if (value !== null && value !== undefined && value !== '') {
              // Handle payload - convert object to JSON string if needed
              if (key === 'payload' && typeof value === 'object') {
                credentialData[formKey] = JSON.stringify(value, null, 2);
              } else {
                credentialData[formKey] = value;
              }
            }
          });
          
          // Build a unique ID per credential using integration_name + backend ID
          const uniqueIdParts = [
            (cred.integration_name || cred.provider || 'credential').toString().toLowerCase(),
            cred.id?.toString() || `${Date.now()}-${index}`,
          ];

          // Determine status based on is_active and is_valid flags
          let status: 'active' | 'expired' | 'error' = 'active';
          if (!cred.is_active) {
            status = 'error';
          } else if (cred.is_valid === false) {
            status = 'expired';
          }

          return {
            id: uniqueIdParts.join(':'),
            name: cred.credential_name || 'Unnamed Credential',
            type: definition.id,
            definition: definition,
            createdAt: cred.created_at ? (cred.created_at.split('T')[0] || cred.created_at) : new Date().toISOString().split('T')[0],
            lastUsed: cred.updated_at ? (cred.updated_at.split('T')[0] || cred.updated_at) : undefined,
            status: status,
            data: Object.keys(credentialData).length > 0 ? credentialData : undefined
          };
        });

        // Map Google credentials to SavedCredential format
        const mappedGoogleCredentials: SavedCredential[] = googleCredentials.map((cred: BackendCredential, index: number) => {
          const credNameLower = (cred.credential_name || '').toLowerCase();
          const providerLower = (cred.provider || cred.service_key || '').toLowerCase();
          
          // Map Google service keys to credential IDs
          const googleServiceToCredentialId: Record<string, string> = {
            'gmail': 'gmail-oauth2',
            'oauth2': 'google-oauth2',
            'drive': 'google-drive-oauth2',
            'sheets': 'google-sheets-oauth2',
            'calendar': 'google-calendar-oauth2',
            'docs': 'google-docs-oauth2',
            'slides': 'google-slides-oauth2',
            'bigquery': 'google-bigquery-oauth2',
            'nlp': 'google-nlp-oauth2',
            'firestore': 'google-firestore-oauth2',
            'admin': 'google-admin-oauth2',
            'business': 'google-business-oauth2',
            'perspective': 'google-perspective-oauth2',
            'ads': 'google-ads-oauth2',
            'analytics': 'google-analytics-oauth2',
            'contacts': 'google-contacts-oauth2',
            'tasks': 'google-tasks-oauth2',
          };
          
          // Try to find definition by provider/service_key mapping
          let definition = providerLower && googleServiceToCredentialId[providerLower]
            ? credentialDefinitions.find(c => c.id === googleServiceToCredentialId[providerLower])
            : null;
          
          // If not found, try matching by name/ID
          if (!definition) {
            definition = credentialDefinitions.find(c => {
              const defNameLower = c.name.toLowerCase();
              const defIdLower = c.id.toLowerCase();
              
              return defNameLower.includes(providerLower) || 
                     providerLower.includes(defNameLower) ||
                     credNameLower.includes(defIdLower) ||
                     defIdLower.includes(providerLower) ||
                     defIdLower.includes(credNameLower);
            });
          }
          
          // Fallback to google-oauth2 if it's a Google credential but no match found
          if (!definition && (providerLower.includes('google') || credNameLower.includes('google'))) {
            definition = credentialDefinitions.find(c => c.id === 'google-oauth2');
          }
          
          // Final fallback
          if (!definition) {
            definition = credentialDefinitions.find(c => c.id === 'google-oauth2') || credentialDefinitions[0];
          }
          
          // Extract ALL actual data from API response
          const credentialData: Record<string, any> = {};
          
          Object.keys(cred).forEach(key => {
            // Skip metadata fields (but keep auth_type for form display)
            if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider', 'service_key'].includes(key)) {
              return;
            }
            
            // Map backend field names to form field names
            let formKey = key;
            
            if (key === 'auth_type') formKey = 'auth_type'; // Keep auth_type as is
            else if (key === 'client_id') formKey = 'clientId';
            else if (key === 'client_secret') formKey = 'clientSecret';
            else if (key === 'oauth_scopes' || key === 'scopes') formKey = 'scope';
            
            const value = cred[key];
            if (value !== null && value !== undefined && value !== '') {
              credentialData[formKey] = value;
            }
          });
          
          // Build a unique ID per credential using provider + backend ID
          const uniqueIdParts = [
            'google',
            (cred.provider || cred.service_key || 'credential').toString().toLowerCase(),
            cred.id?.toString() || `${Date.now()}-${index}`,
          ];

          return {
            id: uniqueIdParts.join(':'),
            name: cred.credential_name || 'Unnamed Google Credential',
            type: definition.id,
            definition: definition,
            createdAt: cred.created_at ? (cred.created_at.split('T')[0] || cred.created_at) : new Date().toISOString().split('T')[0],
            lastUsed: cred.last_used ? (cred.last_used.split('T')[0] || cred.last_used) : undefined,
            status: (cred.status as 'active' | 'expired' | 'error') || 'active',
            data: Object.keys(credentialData).length > 0 ? credentialData : undefined
          };
        });
        
        // Merge all credentials together
        const allCredentials = [...mappedCredentials, ...mappedGoogleCredentials];
        
        setSavedCredentials(allCredentials);
      } catch (error) {
        toast.error('Failed to load credentials', {
          description: error instanceof Error ? error.message : 'Some integration data may not be available'
        });
      } finally {
        setIsLoadingCredentials(false);
      }
    };

    fetchIntegrationData();
  }, []);

  // Helper function to match integration URLs with credential definitions by name
  const getUrlForCredential = (credential: CredentialDefinition): string | null => {
    if (!integrationUrls.length) return null;
    
    const credentialNameLower = credential.name.toLowerCase();
    
    // Try exact match first
    let matchedUrl = integrationUrls.find(url => 
      url.is_active && url.name.toLowerCase() === credentialNameLower
    );
    
    // Try matching by removing common suffixes/prefixes
    if (!matchedUrl) {
      const normalizedCredential = credentialNameLower
        .replace(/\s+(oauth2?|api|token|key|auth|bearer)\s*/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      
      matchedUrl = integrationUrls.find(url => {
        if (!url.is_active) return false;
        const normalizedUrl = url.name.toLowerCase()
          .replace(/\s+(apps?|dashboard|console|management|developer|admin|center|signup|library|tokens?|keys?|settings?)\s*/gi, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        
        return normalizedUrl === normalizedCredential || 
               normalizedUrl.includes(normalizedCredential) ||
               normalizedCredential.includes(normalizedUrl);
      });
    }
    
    // Try keyword-based matching
    if (!matchedUrl) {
      const credentialKeywords = credentialNameLower
        .split(/\s+/)
        .filter(k => k.length > 2 && !['api', 'oauth', 'oauth2', 'token', 'key', 'auth', 'bearer', 'basic'].includes(k));
      
      matchedUrl = integrationUrls.find(url => {
        if (!url.is_active) return false;
        const urlNameLower = url.name.toLowerCase();
        
        // Check if any significant keyword from credential matches URL name
        return credentialKeywords.some(keyword => {
          if (keyword.length < 3) return false;
          return urlNameLower.includes(keyword);
        });
      });
    }
    
    // Special case mappings for common services
    if (!matchedUrl) {
      const specialMappings: Record<string, string[]> = {
        'slack': ['slack apps', 'slack api'],
        'gmail': ['google cloud', 'google'],
        'google': ['google cloud', 'google'],
        'telegram': ['telegram app', 'telegram'],
        'discord': ['discord'],
        'facebook': ['facebook developer', 'facebook'],
        'linkedin': ['linkedin developer', 'linkedin'],
        'github': ['github developer', 'github'],
        'gitlab': ['gitlab'],
        'openai': ['openai api'],
        'anthropic': ['anthropic console'],
        'notion': ['notion integrations'],
        'airtable': ['airtable api'],
        'monday': ['monday.com developer'],
        'twilio': ['twilio console'],
        'intercom': ['intercom developer'],
        'zoho': ['zoho api'],
        'salesforce': ['salesforce developer'],
        'atlassian': ['atlassian developer'],
        'calendly': ['calendly developer'],
        'helpscout': ['helpscout developer'],
        'gohighlevel': ['gohighlevel developers'],
        'salesmate': ['salesmate developer'],
        'groq': ['groq api'],
        'huggingface': ['hugging face'],
        'circleci': ['circleci user'],
        'microsoft': ['microsoft azure', 'azure portal', 'microsoft 365'],
        'outlook': ['outlook', 'microsoft 365', 'office 365'],
        'onedrive': ['onedrive', 'microsoft 365'],
        'teams': ['microsoft teams', 'teams'],
        'sharepoint': ['sharepoint', 'microsoft 365'],
      };
      
      for (const [key, patterns] of Object.entries(specialMappings)) {
        if (credentialNameLower.includes(key)) {
          matchedUrl = integrationUrls.find(url => 
            url.is_active && patterns.some(pattern => url.name.toLowerCase().includes(pattern))
          );
          if (matchedUrl) break;
        }
      }
    }
    
    return matchedUrl?.url || null;
  };

  // Helper function to match integration redirect URIs with credential definitions by name
  const getRedirectUriForCredential = (credential: CredentialDefinition): string | null => {
    if (!integrationRedirects.length) return null;
    
    const credentialNameLower = credential.name.toLowerCase();
    
    // Try exact match first
    let matchedRedirect = integrationRedirects.find(redirect => 
      redirect.integration_name.toLowerCase() === credentialNameLower
    );
    
    // Try matching by removing common suffixes/prefixes
    if (!matchedRedirect) {
      const normalizedCredential = credentialNameLower
        .replace(/\s+(oauth2?|api|token|key|auth|bearer)\s*/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      
      matchedRedirect = integrationRedirects.find(redirect => {
        const normalizedRedirect = redirect.integration_name.toLowerCase()
          .replace(/\s+(oauth2?|api|token|key|auth|bearer)\s*/gi, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        
        return normalizedRedirect === normalizedCredential || 
               normalizedRedirect.includes(normalizedCredential) ||
               normalizedCredential.includes(normalizedRedirect);
      });
    }
    
    // Try keyword-based matching
    if (!matchedRedirect) {
      const credentialKeywords = credentialNameLower
        .split(/\s+/)
        .filter(k => k.length > 2 && !['api', 'oauth', 'oauth2', 'token', 'key', 'auth', 'bearer', 'basic'].includes(k));
      
      matchedRedirect = integrationRedirects.find(redirect => {
        const redirectNameLower = redirect.integration_name.toLowerCase();
        
        // Check if any significant keyword from credential matches redirect name
        return credentialKeywords.some(keyword => {
          if (keyword.length < 3) return false;
          return redirectNameLower.includes(keyword);
        });
      });
    }
    
    // Special case mappings for common services
    if (!matchedRedirect) {
      const specialMappings: Record<string, string[]> = {
        'google': ['google oauth2'],
        'gmail': ['google oauth2'],
        'slack': ['slack oauth2'],
        'slack-api': ['slack oauth2'],
        'microsoft': ['microsoft oauth2'],
        'outlook': ['microsoft oauth2', 'outlook oauth2'],
        'outlook-mail': ['microsoft oauth2', 'outlook oauth2'],
        'outlook-calendar': ['microsoft oauth2', 'outlook oauth2'],
        'onedrive': ['microsoft oauth2', 'onedrive oauth2'],
        'microsoft-word': ['microsoft oauth2', 'office oauth2'],
        'microsoft-excel': ['microsoft oauth2', 'office oauth2'],
        'microsoft-teams': ['microsoft oauth2', 'teams oauth2'],
        'microsoft-tasks': ['microsoft oauth2', 'tasks oauth2'],
        'sharepoint': ['microsoft oauth2', 'sharepoint oauth2'],
        'linkedin': ['linkedin oauth2'],
        'calendly': ['calendly oauth2'],
        'monday': ['monday.com oauth2'],
        'trello': ['trello'],
        'notion': ['notion'],
        'airtable': ['airtable oauth2'],
        'zoho': ['zoho oauth2'],
        'salesforce': ['salesforce oauth2'],
        'zendesk': ['zendesk oauth2'],
        'intercom': ['intercom'],
        'helpscout': ['helpscout oauth2'],
        'gohighlevel': ['highlevel oauth2'],
        'highlevel': ['highlevel oauth2'],
        'salesmate': ['salesmate'],
        'facebook': ['facebook graph', 'facebook lead'],
        'github': ['github oauth2'],
        'gitlab': ['gitlab oauth2'],
        'circleci': ['circleci'],
      };
      
      for (const [key, patterns] of Object.entries(specialMappings)) {
        if (credentialNameLower.includes(key)) {
          matchedRedirect = integrationRedirects.find(redirect => 
            patterns.some(pattern => redirect.integration_name.toLowerCase().includes(pattern))
          );
          if (matchedRedirect) break;
        }
      }
    }
    
    return matchedRedirect?.redirect_uri || null;
  };

  // Add new credential
  const handleAddCredential = (credentialData: { name: string; type: string; data: Record<string, any> }) => {
    const definition = credentialDefinitions.find(c => c.id === credentialData.type);
    if (!definition) return;

    const newCredential: SavedCredential = {
      id: Date.now().toString(),
      name: credentialData.name,
      type: credentialData.type,
      definition: definition,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active',
      data: credentialData.data || {}
    };

    setSavedCredentials(prev => [...prev, newCredential]);
    toast.success('Credential created successfully', {
      description: `${credentialData.name} has been added to your credentials.`
    });
  };

  // Update existing credential
  const handleUpdateCredential = async (credentialData: { id: string; name: string; type: string; data: Record<string, any> }) => {
    try {
      // Extract the actual credential ID from the composite ID
      // Format: "provider:uuid" or "google:provider:uuid"
      const idParts = credentialData.id.split(':');
      const credentialId = idParts[idParts.length - 1]; // Get the last part (UUID)

      // Find the credential definition
      const definition = credentialDefinitions.find(c => c.id === credentialData.type);
      if (!definition) {
        throw new Error('Credential type not found');
      }

      // Map form data to API request format
      const credentialRequest: CredentialRequest = {
        credential_name: definition.name,
        integration_name: credentialData.name,
        auth_type: credentialData.data.auth_type || definition.authType.toLowerCase(),
        is_active: true,
      };

      // Map form fields to API fields
      const formData = credentialData.data;
      if (formData.clientId) credentialRequest.client_id = formData.clientId;
      if (formData.clientSecret) credentialRequest.client_secret = formData.clientSecret;
      if (formData.redirectUri || formData.redirect_uri) {
        credentialRequest.redirect_uri = formData.redirectUri || formData.redirect_uri;
      }
      if (formData.authorizationUrl) credentialRequest.authorization_url = formData.authorizationUrl;
      if (formData.tokenUrl) credentialRequest.token_url = formData.tokenUrl;
      if (formData.scope) credentialRequest.scopes = formData.scope;
      if (formData.environment) credentialRequest.environment = formData.environment;
      if (formData.data_center) credentialRequest.data_center = formData.data_center;
      if (formData.apiKey) credentialRequest.api_key = formData.apiKey;
      if (formData.apiToken) credentialRequest.api_token = formData.apiToken;
      if (formData.accessToken) credentialRequest.access_token = formData.accessToken;
      if (formData.bearerToken) credentialRequest.bearer_token = formData.bearerToken;
      if (formData.botToken) credentialRequest.bot_token = formData.botToken;
      if (formData.secretKey) credentialRequest.secret_key = formData.secretKey;
      if (formData.accountSid) credentialRequest.account_sid = formData.accountSid;
      if (formData.organizationId) credentialRequest.organization_id = formData.organizationId;
      if (formData.baseUrl) credentialRequest.base_url = formData.baseUrl;
      if (formData.companyDomain) credentialRequest.base_url = `https://${formData.companyDomain}`;
      if (formData.host) credentialRequest.smtp_host = formData.host;
      if (formData.port) credentialRequest.smtp_port = formData.port;
      if (formData.user) credentialRequest.username = formData.user;
      if (formData.password) credentialRequest.encrypted_password = formData.password;
      if (formData.refreshToken) credentialRequest.refresh_token = formData.refreshToken;
      if (formData.appToken) credentialRequest.app_token = formData.appToken;
      if (formData.personalAccessToken) credentialRequest.personal_access_token = formData.personalAccessToken;

      // Call the update API
      await integrationApi.updateCredential(credentialId, credentialRequest);
      
      toast.success('Credential updated successfully', {
        description: `${credentialData.name} has been updated.`
      });

      // Refresh credentials from backend to get latest data
      const credentialsResponse = await integrationApi.getCredentials();
      const credentials = credentialsResponse.credentials || [];
      
      // Re-map credentials (simplified version - just update the list)
      const updatedCredentials = savedCredentials.map(savedCred => {
        const backendCred = credentials.find((c: any) => {
          const backendId = c.id?.toString();
          const savedIdParts = savedCred.id.split(':');
          const savedId = savedIdParts[savedIdParts.length - 1];
          return backendId === savedId;
        });
        
        if (backendCred && savedCred.id === credentialData.id) {
          // Update with latest data from backend
          const credentialData: Record<string, any> = {};
          Object.keys(backendCred).forEach((key: string) => {
            if (['id', 'credential_name', 'integration_name', 'is_active', 'is_valid', 'created_at', 'updated_at', 'last_used', 'status', 'provider'].includes(key)) {
              return;
            }
            
            let formKey = key;
            if (key === 'auth_type') formKey = 'auth_type';
            else if (key === 'client_id') formKey = 'clientId';
            else if (key === 'client_secret') formKey = 'clientSecret';
            else if (key === 'oauth_scopes' || key === 'scopes') formKey = 'scope';
            
            const value = (backendCred as any)[key];
            if (value !== null && value !== undefined && value !== '') {
              credentialData[formKey] = value;
            }
          });
          
          return { ...savedCred, data: credentialData };
        }
        return savedCred;
      });
      
      setSavedCredentials(updatedCredentials);
    } catch (error) {
      toast.error('Failed to update credential', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred.'
      });
    }
  };

  // Delete credential
  const handleDeleteCredential = async (credential: SavedCredential) => {
    try {
      // Extract the actual credential ID from the composite ID
      // Format: "provider:uuid" or "google:provider:uuid"
      const idParts = credential.id.split(':');
      const credentialId = idParts[idParts.length - 1]; // Get the last part (UUID)

      // Call the delete API
      await integrationApi.deleteCredential(credentialId);

      // Remove from local state
      setSavedCredentials(prev => prev.filter(cred => cred.id !== credential.id));
      
      toast.success('Credential deleted', {
        description: `${credential.name} has been removed successfully.`
      });
    } catch (error) {
      toast.error('Failed to delete credential', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred.'
      });
    }
  };

  // Test connection
  const handleTestConnection = async (credential: SavedCredential) => {
    setTestingCredentialId(credential.id);
    
    try {
      // Extract the actual credential ID from the composite ID
      // Format: "provider:uuid" or "google:provider:uuid"
      const idParts = credential.id.split(':');
      const credentialId = idParts[idParts.length - 1]; // Get the last part (UUID)

      // Call the test API
      const response = await integrationApi.testCredential(credentialId);
      
      toast.success('Connection test successful', {
        description: response.message || `${credential.name} is working correctly.`
      });
    } catch (error) {
      toast.error('Connection test failed', {
        description: error instanceof Error ? error.message : 'Please check your credentials and try again.'
      });
    } finally {
      setTestingCredentialId(null);
    }
  };

  // Edit credential
  const handleEditCredential = (credential: SavedCredential) => {
    setEditingCredential(credential);
    setSelectedCredentialType(credential.definition);
    setCreateDialogOpen(true);
  };

  // Export credentials
  const handleExportCredentials = () => {
    const dataStr = JSON.stringify(savedCredentials, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `credentials-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Credentials exported', {
      description: 'Your credentials have been exported to a JSON file.'
    });
  };

  // Import credentials
  const handleImportCredentials = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setSavedCredentials(prev => [...prev, ...imported]);
        toast.success('Credentials imported', {
          description: `Imported ${imported.length} credential(s).`
        });
      } catch (error) {
        toast.error('Import failed', {
          description: 'Invalid JSON file format.'
        });
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  // Refresh all credentials
  const handleRefreshAll = async () => {
    toast.error('Integration API unavailable', {
      description: 'Credential refresh is not available. Integration API has been removed.'
    });
    // All API calls removed - integration service unavailable
    /* 
    try {
      const [credentials, googleCredentials] = await Promise.all([
        getAllCredentials(),
        getAllGoogleCredentials().catch(() => [])
      ]);
      
      // Map backend credentials to SavedCredential format
      const mappedCredentials: SavedCredential[] = credentials.map((cred: BackendCredential, index: number) => {
        const credNameLower = (cred.credential_name || '').toLowerCase();
        const providerLower = (cred.provider || '').toLowerCase();
        
        const providerToCredentialId: Record<string, string> = {
          'oauth': 'oauth2-generic',
          'oauth2': 'oauth2-generic',
          'gmail': 'gmail-oauth2',
          'slack': 'slack-oauth2',
          'discord': 'discord-oauth2',
          'whatsapp': 'whatsapp-oauth',
          'notion': 'notion-oauth2',
          'airtable': 'airtable-oauth2',
          'monday': 'monday-oauth2',
          'google': 'google-oauth2',
          'google-drive': 'google-drive-oauth2',
          'google-sheets': 'google-sheets-oauth2',
          'google-calendar': 'google-calendar-oauth2',
          'google-docs': 'google-docs-oauth2',
          'google-slides': 'google-slides-oauth2',
          'pipedrive': 'pipedrive-oauth2',
          'linkedin': 'linkedin-oauth2',
          'github': 'github-oauth2',
          'gitlab': 'gitlab-oauth2',
          'microsoft': 'microsoft-oauth2',
          'outlook-mail': 'outlook-mail-oauth2',
          'outlook-calendar': 'outlook-calendar-oauth2',
          'onedrive': 'onedrive-oauth2',
          'microsoft-word': 'microsoft-word-oauth2',
          'microsoft-excel': 'microsoft-excel-oauth2',
          'microsoft-teams': 'microsoft-teams-oauth2',
          'microsoft-tasks': 'microsoft-tasks-oauth2',
          'sharepoint': 'sharepoint-oauth2',
          'zoho': 'zoho-oauth2',
          'zendesk': 'zendesk-oauth2',
          'helpscout': 'helpscout-oauth2',
          'highlevel': 'highlevel-oauth2',
          'trello': 'trello-api',
          'anthropic': 'anthropic',
          'openai': 'openai',
          'groq': 'groq',
          'deepseek': 'deepseek',
          'huggingface': 'huggingface',
          'twilio': 'twilio-api',
          'smtp': 'smtp',
          'telegram': 'telegram-api',
          'airtable-api': 'airtable-api',
          'jwt': 'jwt-auth',
          'paypal': 'paypal-api',
          'facebook': 'facebook-graph',
          'asana': 'asana-api',
          'ollama': 'ollama',
          'figma': 'figma-api',
          'github-api': 'github-api',
          'gitlab-api': 'gitlab-api',
        };
        
        let definition = providerLower && providerToCredentialId[providerLower]
          ? credentialDefinitions.find(c => c.id === providerToCredentialId[providerLower])
          : null;
        
        if (!definition) {
          definition = credentialDefinitions.find(c => {
            const defNameLower = c.name.toLowerCase();
            const defIdLower = c.id.toLowerCase();
            
            return defNameLower.includes(providerLower) || 
                   providerLower.includes(defNameLower) ||
                   credNameLower.includes(defIdLower) ||
                   defIdLower.includes(providerLower) ||
                   defIdLower.includes(credNameLower);
          });
        }
        
        if (!definition && (providerLower.includes('oauth') || credNameLower.includes('oauth'))) {
          definition = credentialDefinitions.find(c => c.id === 'oauth2-generic');
        }
        
        if (!definition) {
          definition = credentialDefinitions[0];
        }
        
        // Extract ALL actual data from API response - store everything except metadata fields
        const credentialData: Record<string, any> = {};
        
        // Extract all fields that exist in the API response
        Object.keys(cred).forEach(key => {
          // Skip metadata fields (but keep auth_type for form display)
          if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider'].includes(key)) {
            return;
          }
          
          // Map backend field names to form field names
          let formKey = key;
          
          // Handle field name mappings
          if (key === 'auth_type') formKey = 'auth_type'; // Keep auth_type as is
          else if (key === 'secret_key') formKey = 'secretKey';
          else if (key === 'bot_token') formKey = 'botToken';
          else if (key === 'api_key') formKey = 'apiKey';
          else if (key === 'api_token') formKey = 'apiToken';
          else if (key === 'account_sid') formKey = 'accountSid';
          else if (key === 'auth_token') formKey = 'authToken';
          else if (key === 'client_id') formKey = 'clientId';
          else if (key === 'client_secret') formKey = 'clientSecret';
          else if (key === 'oauth_scopes') formKey = 'scope';
          else if (key === 'access_token') formKey = 'accessToken';
          else if (key === 'personal_access_token') formKey = 'accessToken';
          else if (key === 'user') formKey = 'user';
          else if (key === 'username') formKey = 'user'; // SMTP uses 'user' field
          else if (key === 'server') formKey = 'server';
          else if (key === 'serverUrl') formKey = 'server';
          else if (key === 'base_url') formKey = 'baseUrl';
          else if (key === 'model_name') formKey = 'modelName';
          else if (key === 'organizationId') formKey = 'organizationId';
          
          // Store the value
          const value = cred[key];
          if (value !== null && value !== undefined && value !== '') {
            // Handle payload - convert object to JSON string if needed
            if (key === 'payload' && typeof value === 'object') {
              credentialData[formKey] = JSON.stringify(value, null, 2);
            } else {
              credentialData[formKey] = value;
            }
          }
        });
        
        // Build a unique ID per credential using provider + backend ID
        const uniqueIdParts = [
          (cred.provider || 'credential').toString().toLowerCase(),
          cred.id?.toString() || `${Date.now()}-${index}`,
        ];

        return {
          id: uniqueIdParts.join(':'),
          name: cred.credential_name || 'Unnamed Credential',
          type: definition.id,
          definition: definition,
          createdAt: cred.created_at ? (cred.created_at.split('T')[0] || cred.created_at) : new Date().toISOString().split('T')[0],
          lastUsed: cred.last_used ? (cred.last_used.split('T')[0] || cred.last_used) : undefined,
          status: (cred.status as 'active' | 'expired' | 'error') || 'active',
          data: Object.keys(credentialData).length > 0 ? credentialData : undefined
        };
      });

      // Map Google credentials to SavedCredential format
      const mappedGoogleCredentials: SavedCredential[] = googleCredentials.map((cred: BackendCredential, index: number) => {
        const credNameLower = (cred.credential_name || '').toLowerCase();
        const providerLower = (cred.provider || cred.service_key || '').toLowerCase();
        
        // Map Google service keys to credential IDs
        const googleServiceToCredentialId: Record<string, string> = {
          'gmail': 'gmail-oauth2',
          'oauth2': 'google-oauth2',
          'drive': 'google-drive-oauth2',
          'sheets': 'google-sheets-oauth2',
          'calendar': 'google-calendar-oauth2',
          'docs': 'google-docs-oauth2',
          'slides': 'google-slides-oauth2',
          'bigquery': 'google-bigquery-oauth2',
          'nlp': 'google-nlp-oauth2',
          'firestore': 'google-firestore-oauth2',
          'admin': 'google-admin-oauth2',
          'business': 'google-business-oauth2',
          'perspective': 'google-perspective-oauth2',
          'ads': 'google-ads-oauth2',
          'analytics': 'google-analytics-oauth2',
          'contacts': 'google-contacts-oauth2',
          'tasks': 'google-tasks-oauth2',
        };
        
        // Try to find definition by provider/service_key mapping
        let definition = providerLower && googleServiceToCredentialId[providerLower]
          ? credentialDefinitions.find(c => c.id === googleServiceToCredentialId[providerLower])
          : null;
        
        // If not found, try matching by name/ID
        if (!definition) {
          definition = credentialDefinitions.find(c => {
            const defNameLower = c.name.toLowerCase();
            const defIdLower = c.id.toLowerCase();
            
            return defNameLower.includes(providerLower) || 
                   providerLower.includes(defNameLower) ||
                   credNameLower.includes(defIdLower) ||
                   defIdLower.includes(providerLower) ||
                   defIdLower.includes(credNameLower);
          });
        }
        
        // Fallback to google-oauth2 if it's a Google credential but no match found
        if (!definition && (providerLower.includes('google') || credNameLower.includes('google'))) {
          definition = credentialDefinitions.find(c => c.id === 'google-oauth2');
        }
        
        // Final fallback
        if (!definition) {
          definition = credentialDefinitions.find(c => c.id === 'google-oauth2') || credentialDefinitions[0];
        }
        
        // Extract ALL actual data from API response
        const credentialData: Record<string, any> = {};
        
        Object.keys(cred).forEach(key => {
          // Skip metadata fields (but keep auth_type for form display)
          if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider', 'service_key'].includes(key)) {
            return;
          }
          
          // Map backend field names to form field names
          let formKey = key;
          
          if (key === 'auth_type') formKey = 'auth_type'; // Keep auth_type as is
          else if (key === 'client_id') formKey = 'clientId';
          else if (key === 'client_secret') formKey = 'clientSecret';
          else if (key === 'oauth_scopes' || key === 'scopes') formKey = 'scope';
          
          const value = cred[key];
          if (value !== null && value !== undefined && value !== '') {
            credentialData[formKey] = value;
          }
        });
        
        // Build a unique ID per credential using provider + backend ID
        const uniqueIdParts = [
          'google',
          (cred.provider || cred.service_key || 'credential').toString().toLowerCase(),
          cred.id?.toString() || `${Date.now()}-${index}`,
        ];

        return {
          id: uniqueIdParts.join(':'),
          name: cred.credential_name || 'Unnamed Google Credential',
          type: definition.id,
          definition: definition,
          createdAt: cred.created_at ? (cred.created_at.split('T')[0] || cred.created_at) : new Date().toISOString().split('T')[0],
          lastUsed: cred.last_used ? (cred.last_used.split('T')[0] || cred.last_used) : undefined,
          status: (cred.status as 'active' | 'expired' | 'error') || 'active',
          data: Object.keys(credentialData).length > 0 ? credentialData : undefined
        };
      });
      
      // Merge all credentials together
      const allCredentials = [...mappedCredentials, ...mappedGoogleCredentials];
      
      setSavedCredentials(allCredentials);
      toast.success('Refresh complete', {
        description: 'Credentials refreshed from backend.'
      });
    } catch (error) {
      toast.error('Refresh failed', {
        description: 'Could not refresh credentials from backend.'
      });
    }
    */
  };

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      'AI & ML': <Zap className="w-4 h-4" />,
      'Authentication': <Lock className="w-4 h-4" />,
      'Cloud Services': <Cloud className="w-4 h-4" />,
      'Cloud Storage': <Database className="w-4 h-4" />,
      'Communication': <Mail className="w-4 h-4" />,
      'CRM': <Users className="w-4 h-4" />,
      'Customer Support': <MessageSquare className="w-4 h-4" />,
      'Database': <Database className="w-4 h-4" />,
      'Development': <Code className="w-4 h-4" />,
      'E-commerce': <CreditCard className="w-4 h-4" />,
      'Marketing': <BarChart3 className="w-4 h-4" />,
      'Payment': <CreditCard className="w-4 h-4" />,
      'Productivity': <Package className="w-4 h-4" />,
    };
    return iconMap[category] || <Settings className="w-4 h-4" />;
  };

  const getAuthTypeBadgeColor = (authType: string) => {
    const colorMap: Record<string, string> = {
      'OAuth2': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      'API Key': 'bg-green-500/10 text-green-600 border-green-500/20',
      'Basic Auth': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
      'Bearer Token': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      'JWT': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
      'Database': 'bg-cyan-500/10 text-cyan-600 border-cyan-500/20',
      'SSH': 'bg-pink-500/10 text-pink-600 border-pink-500/20',
      'Custom': 'bg-gray-500/10 text-gray-600 border-gray-500/20',
    };
    return colorMap[authType] || colorMap['Custom'];
  };

  const filteredCredentials = credentialDefinitions.filter(cred => {
    const matchesSearch = cred.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cred.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || cred.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C21807] to-[#8B1505] flex items-center justify-center shadow-lg">
                  <Key className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-gray-900">Integrations & Credentials</h1>
                  <p className="text-gray-600 mt-1">Manage API credentials and external service connections</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleRefreshAll}
                disabled={savedCredentials.length === 0}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh All
              </Button>
              <Button
                variant="outline"
                onClick={handleExportCredentials}
                disabled={savedCredentials.length === 0}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                onClick={() => document.getElementById('import-file')?.click()}
                className="border-gray-300 hover:border-[#C21807] hover:text-[#C21807]">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <input
                id="import-file"
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportCredentials}
              />
              <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-[#C21807] to-[#8B1505] hover:from-[#A01406] hover:to-[#6B1004] text-white shadow-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    New Credential
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingCredential ? 'Edit Credential' : 'Create New Credential'}</DialogTitle>
                    <DialogDescription>
                      {editingCredential ? 'Update your credential configuration' : 'Select a service to configure its credentials'}
                    </DialogDescription>
                  </DialogHeader>
                  
                  {!selectedCredentialType ? (
                    <div className="space-y-4 py-4">
                      {/* Search within dialog */}
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          placeholder="Search credentials..."
                          className="pl-9"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>

                      {/* Credential type selection */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
                        {filteredCredentials.map((cred) => (
                          <button
                            key={cred.id}
                            onClick={() => setSelectedCredentialType(cred)}
                            className="p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all text-left group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors">
                                {getCategoryIcon(cred.category)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-gray-900 group-hover:text-[#C21807] transition-colors truncate">
                                  {cred.name}
                                </h4>
                                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                                  {cred.description}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="outline" className={getAuthTypeBadgeColor(cred.authType)}>
                                    {cred.authType}
                                  </Badge>
                                  <span className="text-xs text-gray-500">{cred.category}</span>
                                </div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <CredentialForm
                      credential={selectedCredentialType}
                      editingCredential={editingCredential}
                      integrationUrl={getUrlForCredential(selectedCredentialType)}
                      redirectUri={getRedirectUriForCredential(selectedCredentialType)}
                      onBack={() => {
                        setSelectedCredentialType(null);
                        setEditingCredential(null);
                      }}
                      onClose={() => {
                        setCreateDialogOpen(false);
                        setSelectedCredentialType(null);
                        setEditingCredential(null);
                      }}
                      onSave={(data) => {
                        if (editingCredential) {
                          handleUpdateCredential({ ...data, id: editingCredential.id });
                        } else {
                          handleAddCredential(data);
                        }
                        setSelectedCredentialType(null);
                        setEditingCredential(null);
                        setCreateDialogOpen(false);
                      }}
                    />
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm">Total Credentials</p>
                  <p className="text-blue-900 mt-1">{savedCredentials.length}</p>
                </div>
                <Key className="w-8 h-8 text-blue-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm">Active</p>
                  <p className="text-green-900 mt-1">{savedCredentials.filter(c => c.status === 'active').length}</p>
                </div>
                <Shield className="w-8 h-8 text-green-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-600 text-sm">Available Services</p>
                  <p className="text-purple-900 mt-1">{credentialDefinitions.length}</p>
                </div>
                <Cloud className="w-8 h-8 text-purple-500/30" />
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-600 text-sm">Categories</p>
                  <p className="text-orange-900 mt-1">{credentialCategories.length - 1}</p>
                </div>
                <Package className="w-8 h-8 text-orange-500/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="space-y-6">
            {/* Saved Credentials Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-gray-900 mb-4">My Credentials ({savedCredentials.length})</h2>
              
              {isLoadingCredentials ? (
                <div className="text-center py-12">
                  <RefreshCw className="w-12 h-12 text-gray-300 mx-auto mb-3 animate-spin" />
                  <p className="text-gray-500">Loading credentials...</p>
                </div>
              ) : savedCredentials.length === 0 ? (
                <div className="text-center py-12">
                  <Key className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No credentials yet. Click "New Credential" to add one.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedCredentials.map((cred) => (
                    <div
                      key={cred.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors">
                          {getCategoryIcon(cred.definition.category)}
                        </div>
                        <div>
                          <h4 className="text-gray-900">{cred.name}</h4>
                          <p className="text-gray-600 text-sm mt-1">{cred.definition.name}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <Badge variant="outline" className={getAuthTypeBadgeColor(cred.definition.authType)}>
                              {cred.definition.authType}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              Last used: {cred.lastUsed || 'Never'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleTestConnection(cred)}
                          disabled={testingCredentialId === cred.id}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          {testingCredentialId === cred.id ? (
                            <><RefreshCw className="w-3 h-3 mr-1 animate-spin" /> Testing</>
                          ) : (
                            <><CheckCircle className="w-3 h-3 mr-1" /> Test</>
                          )}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditCredential(cred)}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          <Edit2 className="w-3 h-3 mr-1" /> Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDeleteCredential(cred)}
                          className="text-red-600 hover:text-red-700 hover:border-red-600">
                          <Trash2 className="w-3 h-3 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Browse All Credentials */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-gray-900">Available Integrations ({filteredCredentials.length})</h2>
                
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search integrations..."
                      className="pl-9 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {credentialCategories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCredentials.map((cred) => {
                  const redirectUri = getRedirectUriForCredential(cred);
                  return (
                    <div
                      key={cred.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-[#C21807] hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:from-[#C21807]/10 group-hover:to-[#8B1505]/10 transition-colors flex-shrink-0">
                          {getCategoryIcon(cred.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-gray-900 group-hover:text-[#C21807] transition-colors truncate">
                            {cred.name}
                          </h4>
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {cred.description}
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <Badge variant="outline" className={getAuthTypeBadgeColor(cred.authType)}>
                              {cred.authType}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full mt-4 group-hover:bg-[#C21807] group-hover:text-white group-hover:border-[#C21807] transition-colors"
                        onClick={() => {
                          setSelectedCredentialType(cred);
                          setCreateDialogOpen(true);
                        }}
                      >
                        Configure
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

    </div>
  );
}

// Credential Form Component
function CredentialForm({ 
  credential, 
  editingCredential,
  integrationUrl,
  redirectUri,
  onBack, 
  onClose,
  onSave 
}: { 
  credential: CredentialDefinition;
  editingCredential?: SavedCredential | null;
  integrationUrl?: string | null;
  redirectUri?: string | null;
  onBack: () => void;
  onClose: () => void;
  onSave: (data: { name: string; type: string; data: Record<string, any> }) => void; 
}) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [credentialName, setCredentialName] = useState(editingCredential?.name || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [oauthScopes, setOauthScopes] = useState<OAuthScope[]>([]);
  const [loadingScopes, setLoadingScopes] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);

  // Initialize form data from editingCredential when editing (use API data, not defaults)
  useEffect(() => {
    if (editingCredential?.data) {
      // Use actual API data when editing
      setFormData(editingCredential.data);
    } else {
      // Reset form data when creating new credential
      setFormData({});
    }
  }, [editingCredential]);

  // Initialize redirect URI if available and field exists
  useEffect(() => {
    if (credential.fields && redirectUri) {
      const redirectField = credential.fields.find(f => 
        f.key === 'redirectUri' || f.key === 'redirect_uri' || f.label.toLowerCase().includes('redirect')
      );
      if (redirectField) {
        setFormData(prev => ({
          ...prev,
          [redirectField.key]: redirectUri
        }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redirectUri, credential.id]);

  // Map credential ID to provider name for OAuth scope fetching
  const getProviderNameFromCredentialId = (credentialId: string): string | null => {
    const providerMap: Record<string, string | null> = {
      // Google services
      'gmail-oauth2': 'google',
      'google-oauth2': 'google',
      'google-drive-oauth2': 'google',
      'google-sheets-oauth2': 'google',
      'google-calendar-oauth2': 'google',
      'google-docs-oauth2': 'google',
      'google-slides-oauth2': 'google',
      'google-bigquery-oauth2': 'google',
      'google-nlp-oauth2': 'google',
      'google-firestore-oauth2': 'google',
      'google-admin-oauth2': 'google',
      'google-business-oauth2': 'google',
      'google-perspective-oauth2': 'google',
      'google-analytics-oauth2': 'google',
      'google-contacts-oauth2': 'google',
      'google-tasks-oauth2': 'google',
      // Microsoft services
      'microsoft-oauth2': 'microsoft',
      'outlook-mail-oauth2': 'microsoft',
      'outlook-calendar-oauth2': 'microsoft',
      'onedrive-oauth2': 'microsoft',
      'microsoft-word-oauth2': 'microsoft',
      'microsoft-excel-oauth2': 'microsoft',
      'microsoft-teams-oauth2': 'microsoft',
      'microsoft-tasks-oauth2': 'microsoft',
      'sharepoint-oauth2': 'microsoft',
      // Other OAuth2 services
      'slack-oauth2': 'slack',
      'discord-oauth2': 'discord',
      'notion-oauth2': 'notion',
      'airtable-oauth2': 'airtable',
      'monday-oauth2': 'monday',
      'pipedrive-oauth2': 'pipedrive',
      'linkedin-oauth2': 'linkedin',
      'github-oauth2': 'github',
      'gitlab-oauth2': 'gitlab',
      'zoho-oauth2': 'zoho',
      'zendesk-oauth2': 'zendesk',
      'helpscout-oauth2': 'helpscout',
      'highlevel-oauth2': 'highlevel',
      'oauth2-generic': null, // Generic OAuth2 doesn't have a specific provider
    };
    return providerMap[credentialId] || null;
  };

  // Helper: filter scopes for a specific Google service card
  const filterScopesForCredential = (credentialId: string, scopes: OAuthScope[]): OAuthScope[] => {
    // Map each Google credential to relevant keywords to match scopes
    const credentialScopeKeywords: Record<string, string[]> = {
      // === Google services ===
      'gmail-oauth2': ['gmail', 'mail'],
      'google-drive-oauth2': ['drive', 'storage'],
      'google-sheets-oauth2': ['sheets', 'sheet'],
      'google-calendar-oauth2': ['calendar'],
      'google-docs-oauth2': ['docs', 'document'],
      'google-slides-oauth2': ['slides', 'presentation'],
      'google-bigquery-oauth2': ['bigquery'],
      'google-nlp-oauth2': ['language', 'nlp'],
      'google-firestore-oauth2': ['firestore'],
      'google-admin-oauth2': ['admin', 'directory'],
      'google-business-oauth2': ['business', 'mybusiness'],
      'google-perspective-oauth2': ['perspective'],
      'google-analytics-oauth2': ['analytics'],
      'google-contacts-oauth2': ['contacts', 'people'],
      'google-tasks-oauth2': ['tasks'],
      // Generic Google OAuth2 – show all Google scopes
      'google-oauth2': [],

      // === Microsoft services ===
      'microsoft-oauth2': [],
      'outlook-mail-oauth2': ['outlook', 'mail'],
      'outlook-calendar-oauth2': ['outlook', 'calendar'],
      'onedrive-oauth2': ['onedrive', 'drive', 'files', 'storage'],
      'microsoft-word-oauth2': ['word'],
      'microsoft-excel-oauth2': ['excel'],
      'microsoft-teams-oauth2': ['teams'],
      'microsoft-tasks-oauth2': ['tasks', 'planner', 'todo'],
      'sharepoint-oauth2': ['sharepoint', 'sites'],
    };

    const keywords = credentialScopeKeywords[credentialId];
    if (!keywords || keywords.length === 0) {
      return scopes;
    }

    return scopes.filter(scope => {
      const text =
        `${scope.provider_name || ''} ` +
        `${scope.service || ''} ` +
        `${scope.display_name || ''} ` +
        `${scope.description || ''} ` +
        `${scope.scope || ''}`.toLowerCase();

      return keywords.some(kw => text.includes(kw));
    });
  };

  // Fetch OAuth scopes when credential changes
  useEffect(() => {
    const fetchScopes = async () => {
      const providerName = getProviderNameFromCredentialId(credential.id);
      const scopeField = credential.fields.find(f => f.key === 'scope');
      
      // Only fetch if this credential has a scope field and a valid provider
      if (scopeField && providerName) {
        setLoadingScopes(true);
        try {
          const scopes = await integrationApi.getOAuthScopes(providerName);
          const filteredScopes = filterScopesForCredential(credential.id, scopes);
          setOauthScopes(filteredScopes);

          // If no scope is selected yet, default to the first scope from API
          if (filteredScopes && filteredScopes.length > 0) {
            setFormData(prev => {
              if (prev[scopeField.key]) {
                return prev;
              }
              return {
                ...prev,
                [scopeField.key]: filteredScopes[0].scope,
              };
            });
          }
        } catch (error) {
          setOauthScopes([]);
        } finally {
          setLoadingScopes(false);
        }
      } else {
        setOauthScopes([]);
      }
    };

    fetchScopes();
  }, [credential.id, credential.fields]);

  const handleFieldChange = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    // Clear error when user starts typing
    if (errors[key]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!credentialName.trim()) {
      newErrors.name = 'Credential name is required';
    }

    credential.fields.forEach(field => {
      if (field.required && !formData[field.key]) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Helper function to map credential authType to backend enum values
  const getAuthTypeValue = (): string => {
    // Use formData.auth_type if available (from the form field)
    if (formData.auth_type) {
      return formData.auth_type;
    }
    
    // Otherwise map credential.authType to correct enum value
    const authTypeMap: Record<string, string> = {
      'OAuth2': 'oauth',
      'OAuth': 'oauth',
      'API Key': 'api_key',
      'Basic Auth': 'basic_auth',
      'Bearer Token': 'api_key',
      'JWT': 'jwt',
      'SMTP': 'smtp',
      'Bot': 'bot',
      'Custom': 'api_key',
    };
    
    const mappedValue = authTypeMap[credential.authType] || 'api_key';
    return mappedValue;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Map form data to API request format
      const credentialRequest: CredentialRequest = {
        credential_name: credential.name,
        integration_name: credentialName,
        auth_type: getAuthTypeValue(),
        is_active: true,
      };

      // Map form fields to API fields
      if (formData.clientId) credentialRequest.client_id = formData.clientId;
      if (formData.clientSecret) credentialRequest.client_secret = formData.clientSecret;
      if (formData.redirectUri || formData.redirect_uri) {
        credentialRequest.redirect_uri = formData.redirectUri || formData.redirect_uri;
      }
      if (formData.scope) credentialRequest.scopes = formData.scope;
      if (formData.apiKey) credentialRequest.api_key = formData.apiKey;
      if (formData.apiToken) credentialRequest.api_token = formData.apiToken;
      if (formData.accessToken) credentialRequest.access_token = formData.accessToken;
      if (formData.bearerToken) credentialRequest.auth_token = formData.bearerToken;
      if (formData.botToken) credentialRequest.bot_token = formData.botToken;
      if (formData.secretKey) credentialRequest.secret_key = formData.secretKey;
      if (formData.accountSid) credentialRequest.account_sid = formData.accountSid;
      if (formData.organizationId) credentialRequest.organization_id = formData.organizationId;
      if (formData.baseUrl) credentialRequest.base_url = formData.baseUrl;
      if (formData.companyDomain) credentialRequest.base_url = `https://${formData.companyDomain}`;
      if (formData.host) credentialRequest.smtp_host = formData.host;
      if (formData.port) credentialRequest.smtp_port = formData.port;
      if (formData.user) credentialRequest.username = formData.user;
      if (formData.password) credentialRequest.encrypted_password = formData.password;
      if (formData.refreshToken) credentialRequest.refresh_token = formData.refreshToken;
      if (formData.appToken) credentialRequest.app_token = formData.appToken;
      if (formData.personalAccessToken) credentialRequest.personal_access_token = formData.personalAccessToken;

      const response = await integrationApi.createCredential(credentialRequest);
      
      if (response.authorization_url && response.authorization_url.length > 0) {
        // OAuth flow - open authorization URL in popup
        toast.success('Opening OAuth authorization', {
          description: 'Complete the authorization in the popup window.'
        });
        
        // Use exact authorization URL from response
        const popup = window.open(
          response.authorization_url,
          'oauth_popup',
          'width=600,height=700,scrollbars=yes,resizable=yes'
        );
        
        if (popup) {
          // Monitor popup for completion
          const checkClosed = setInterval(() => {
            if (popup.closed) {
              clearInterval(checkClosed);
              // Popup closed - assume OAuth completed
              toast.success('OAuth completed', {
                description: 'Authorization completed successfully.'
              });
              
              // Call onSave callback to update state and close form
              onSave({
                name: credentialName,
                type: credential.id,
                data: formData
              });
            }
          }, 1000);
          
          // Listen for message from popup (if OAuth callback sends postMessage)
          const messageListener = (event: MessageEvent) => {
            if (event.origin !== window.location.origin) return;
            
            if (event.data.type === 'OAUTH_SUCCESS') {
              clearInterval(checkClosed);
              popup.close();
              window.removeEventListener('message', messageListener);
              
              toast.success('OAuth completed successfully', {
                description: 'Your credential has been saved.'
              });
              
              onSave({
                name: credentialName,
                type: credential.id,
                data: formData
              });
            } else if (event.data.type === 'OAUTH_ERROR') {
              clearInterval(checkClosed);
              popup.close();
              window.removeEventListener('message', messageListener);
              
              toast.error('OAuth failed', {
                description: event.data.error || 'Authorization was not completed.'
              });
            }
          };
          
          window.addEventListener('message', messageListener);
        } else {
          toast.error('Popup blocked', {
            description: 'Please allow popups for this site and try again.'
          });
        }
      } else {
        // Direct credential save - NO refresh needed
        toast.success('Credential saved successfully', {
          description: response.message || 'Your credential has been saved.'
        });
        // Call onSave callback to update state and close form
        onSave({
          name: credentialName,
          type: credential.id,
          data: formData
        });
      }
    } catch (error) {
      toast.error('Failed to save credential', {
        description: error instanceof Error ? error.message : 'An unexpected error occurred.'
      });
    }
  };

  const handleTestConnection = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setTestingConnection(true);
    try {
      // If editing an existing credential, test it directly
      if (editingCredential) {
        // Extract the actual credential ID from the composite ID
        const idParts = editingCredential.id.split(':');
        const credentialId = idParts[idParts.length - 1]; // Get the last part (UUID)

        // Call the test API
        const response = await integrationApi.testCredential(credentialId);
        
        toast.success('Connection test successful', {
          description: response.message || 'Your credentials are valid and working.'
        });
      } else {
        // For new credentials, create a temporary test credential first
        const credentialRequest: CredentialRequest = {
          credential_name: credential.name,
          integration_name: credentialName + '_test',
          auth_type: getAuthTypeValue(),
          is_active: false, // Test credentials are not active
        };

        // Map form fields to API fields
        if (formData.clientId) credentialRequest.client_id = formData.clientId;
        if (formData.clientSecret) credentialRequest.client_secret = formData.clientSecret;
        if (formData.redirectUri || formData.redirect_uri) {
          credentialRequest.redirect_uri = formData.redirectUri || formData.redirect_uri;
        }
        if (formData.scope) credentialRequest.scopes = formData.scope;
        if (formData.apiKey) credentialRequest.api_key = formData.apiKey;
        if (formData.apiToken) credentialRequest.api_token = formData.apiToken;
        if (formData.accessToken) credentialRequest.access_token = formData.accessToken;
        if (formData.bearerToken) credentialRequest.auth_token = formData.bearerToken;
        if (formData.botToken) credentialRequest.bot_token = formData.botToken;
        if (formData.secretKey) credentialRequest.secret_key = formData.secretKey;
        if (formData.accountSid) credentialRequest.account_sid = formData.accountSid;
        if (formData.organizationId) credentialRequest.organization_id = formData.organizationId;
        if (formData.baseUrl) credentialRequest.base_url = formData.baseUrl;
        if (formData.companyDomain) credentialRequest.base_url = `https://${formData.companyDomain}`;
        if (formData.host) credentialRequest.smtp_host = formData.host;
        if (formData.port) credentialRequest.smtp_port = formData.port;
        if (formData.user) credentialRequest.username = formData.user;
        if (formData.password) credentialRequest.encrypted_password = formData.password;
        if (formData.refreshToken) credentialRequest.refresh_token = formData.refreshToken;
        if (formData.appToken) credentialRequest.app_token = formData.appToken;
        if (formData.personalAccessToken) credentialRequest.personal_access_token = formData.personalAccessToken;

        // Create temporary test credential
        const createResponse = await integrationApi.createCredential(credentialRequest);
        
        // Test the newly created credential
        const testResponse = await integrationApi.testCredential(createResponse.credential_id);
        
        // Delete the test credential after testing
        await integrationApi.deleteCredential(createResponse.credential_id);
        
        toast.success('Connection test successful', {
          description: testResponse.message || 'Your credentials are valid and working.'
        });
      }
    } catch (error) {
      toast.error('Connection test failed', {
        description: error instanceof Error ? error.message : 'Please check your credentials and try again.'
      });
    } finally {
      setTestingConnection(false);
    }
  };

  return (
    <div className="space-y-6 py-4">
      <Button variant="ghost" onClick={onBack} className="mb-4">
        ← Back to integrations
      </Button>

      {/* Credential Info */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm">
            <Key className="w-6 h-6 text-[#C21807]" />
          </div>
          <div className="flex-1">
            <h3 className="text-gray-900">{credential.name}</h3>
            <p className="text-gray-600 text-sm mt-1">{credential.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {credential.authType}
              </Badge>
              <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/20">
                {credential.category}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Credential Name */}
      <div className="space-y-2">
        <label className="text-sm text-gray-700">
          Credential Name <span className="text-red-500">*</span>
        </label>
        <Input
          placeholder="e.g., Production Gmail Account"
          value={credentialName}
          onChange={(e) => {
            setCredentialName(e.target.value);
            if (errors.name) {
              setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors.name;
                return newErrors;
              });
            }
          }}
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
        <p className="text-xs text-gray-500">Give this credential a memorable name</p>
      </div>

      {/* Dynamic Form Fields */}
      <div className="space-y-4 border-t border-gray-200 pt-6">
        <h4 className="text-gray-900">Configuration</h4>
        
        {credential.fields.map((field) => {
          // Check if this is a scope field with available OAuth scopes
          const isScopeField = field.key === 'scope' && oauthScopes.length > 0;
          
          return (
            <div key={field.key} className="space-y-2">
              <label className="text-sm text-gray-700">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>
              
              {field.type === 'textarea' ? (
                <textarea
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#C21807] focus:border-transparent resize-none ${errors[field.key] ? 'border-red-500' : 'border-gray-300'}`}
                  rows={4}
                  placeholder={field.placeholder}
                  value={formData[field.key] !== undefined && formData[field.key] !== null
                    ? formData[field.key] 
                    : (editingCredential ? '' : (field.default || ''))}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  disabled={field.readonly}
                />
              ) : field.type === 'boolean' ? (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData[field.key] !== undefined 
                      ? formData[field.key] 
                      : (editingCredential ? false : (field.default ?? false))}
                    onChange={(e) => handleFieldChange(field.key, e.target.checked)}
                    className="w-4 h-4 text-[#C21807] border-gray-300 rounded focus:ring-[#C21807]"
                  />
                  <span className="text-sm text-gray-600">{field.description || 'Enable this option'}</span>
                </div>
              ) : isScopeField ? (
                // Render scope field as dropdown with OAuth scopes
                <Select
                  value={formData[field.key] !== undefined && formData[field.key] !== null
                    ? String(formData[field.key])
                    : ''}
                  onValueChange={(value) => handleFieldChange(field.key, value)}
                  disabled={loadingScopes}
                >
                  <SelectTrigger className={errors[field.key] ? 'border-red-500' : ''}>
                    <SelectValue placeholder={loadingScopes ? 'Loading scopes...' : field.placeholder || 'Select a scope'} />
                  </SelectTrigger>
                  <SelectContent>
                    {oauthScopes.map((scope, index) => (
                      <SelectItem key={`${scope.provider_name}-${scope.scope}-${index}`} value={scope.scope}>
                        {scope.scope}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === 'select' && field.options ? (
                <Select
                  value={formData[field.key] !== undefined && formData[field.key] !== null
                    ? String(formData[field.key])
                    : (editingCredential ? '' : (field.default !== undefined && field.default !== null ? String(field.default) : ''))}
                  onValueChange={(value) => handleFieldChange(field.key, value)}
                >
                  <SelectTrigger className={errors[field.key] ? 'border-red-500' : ''}>
                    <SelectValue placeholder={field.placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  type={field.type === 'password' ? 'password' : field.type === 'number' ? 'number' : 'text'}
                  placeholder={field.placeholder}
                  value={formData[field.key] !== undefined && formData[field.key] !== null
                    ? formData[field.key]
                    : (editingCredential ? '' : (field.default || ''))}
                  onChange={(e) => handleFieldChange(field.key, field.type === 'number' ? Number(e.target.value) : e.target.value)}
                  disabled={field.readonly}
                  className={errors[field.key] ? 'border-red-500' : ''}
                />
              )}
            
            {errors[field.key] && <p className="text-xs text-red-500">{errors[field.key]}</p>}
            {field.description && !field.type.includes('boolean') && !errors[field.key] && (
              <p className="text-xs text-gray-500">{field.description}</p>
            )}
          </div>
          );
        })}
      </div>

      {/* Integration URL */}
      {integrationUrl && (
        <div className="space-y-2">
          <label className="text-sm text-gray-700">
            Integration URL
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="url"
              value={integrationUrl}
              readOnly
              className="flex-1 bg-gray-50"
            />
            <a
              href={integrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline text-sm whitespace-nowrap"
            >
              Open in new tab
            </a>
          </div>
          <p className="text-xs text-gray-500">Click to open the integration setup page in a new tab</p>
        </div>
      )}

    

      {/* Documentation Link */}
      {credential.docsUrl && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-900 text-sm">
            📚 Need help? Check the{' '}
            <a
              href={credential.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              official documentation
            </a>
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          variant="outline"
          onClick={handleTestConnection}
          disabled={testingConnection}
          className="flex-1 border-blue-500 text-blue-600 hover:bg-blue-50"
        >
          {testingConnection ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Testing...
            </>
          ) : (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Test Connection
            </>
          )}
        </Button>
        <Button
          onClick={handleSave}
          disabled={!credentialName.trim()}
          className="flex-1 bg-gradient-to-r from-[#C21807] to-[#8B1505] hover:from-[#A01406] hover:to-[#6B1004] text-white"
        >
          {editingCredential ? 'Update Credential' : 'Save Credential'}
        </Button>
      </div>
    </div>
  );
}
