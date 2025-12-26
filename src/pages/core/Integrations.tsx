import React, { useState, useEffect } from 'react';
import { Search, Plus, Key, Shield, Database, Cloud, Zap, Mail, MessageSquare, CreditCard, Users, BarChart3, Code, Lock, Package, Settings, Filter, Edit2, Trash2, RefreshCw, Copy, Download, Upload, CheckCircle } from 'lucide-react';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../components/ui/alert-dialog';
import { toast } from 'sonner';
import { credentialDefinitions, credentialCategories, CredentialDefinition } from '../../utils/credentialDefinitions';
import { createSMTPCredential, SMTPCredentialRequest, testSMTPCredential, SMTPTestCredentialRequest, createTelegramCredential, TelegramCredentialRequest, testTelegramCredential, TelegramTestCredentialRequest, createAirtableCredential, AirtableCredentialRequest, createJWTCredential, JWTCredentialRequest, testJWTCredential, JWTTestCredentialRequest, createOAuthCredential, OAuthCredentialRequest, createApiTokenCredential, ApiTokenCredentialRequest, getIntegrationUrls, IntegrationUrl, getIntegrationRedirects, IntegrationRedirect, getAllCredentials, getAllGoogleCredentials, BackendCredential, createTwilioCredential, TwilioCredentialRequest, testTwilioCredential, TwilioTestCredentialRequest, createHuggingFaceCredential, HuggingFaceCredentialRequest, testHuggingFaceCredential, HuggingFaceTestCredentialRequest, createGroqCredential, GroqCredentialRequest, createAnthropicCredential, AnthropicCredentialRequest, testAnthropicCredential, AnthropicTestCredentialRequest, createDeepSeekCredential, DeepSeekCredentialRequest, testDeepSeekCredential, DeepSeekTestCredentialRequest, createGoogleServiceOAuthCredential, GoogleServiceOAuthCredentialRequest, testGoogleServiceOAuthCredential, GoogleOAuthTestCredentialRequest, createOpenAICredential, OpenAICredentialRequest, testOpenAICredential, OpenAITestCredentialRequest, createTrelloCredential, TrelloCredentialRequest, testTrelloCredential, TrelloTestCredentialRequest, createGitHubCredential, GitHubCredentialRequest, testGitHubCredential, GitHubTestCredentialRequest, createGitLabCredential, GitLabCredentialRequest, testGitLabCredential, GitLabTestCredentialRequest, createPayPalCredential, PayPalCredentialRequest, testPayPalCredential, PayPalTestCredentialRequest, createFacebookCredential, FacebookCredentialRequest, testFacebookCredential, FacebookTestCredentialRequest, createAsanaCredential, AsanaCredentialRequest, testAsanaCredential, AsanaTestCredentialRequest, createActiveCampaignCredential, ActiveCampaignCredentialRequest, testActiveCampaignCredential, ActiveCampaignTestCredentialRequest, createOllamaCredential, OllamaCredentialRequest, testOllamaCredential, OllamaTestCredentialRequest, createFigmaCredential, FigmaCredentialRequest, testFigmaCredential, FigmaTestCredentialRequest, initiateGoogleOAuthLogin, GoogleOAuthLoginRequest } from '../../api/services/credential/integrationapi';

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
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [credentialToDelete, setCredentialToDelete] = useState<SavedCredential | null>(null);
  const [testingCredentialId, setTestingCredentialId] = useState<string | null>(null);
  const [integrationUrls, setIntegrationUrls] = useState<IntegrationUrl[]>([]);
  const [integrationRedirects, setIntegrationRedirects] = useState<IntegrationRedirect[]>([]);
  
  // Saved credentials with state management
  const [savedCredentials, setSavedCredentials] = useState<SavedCredential[]>([]);

  // Handle OAuth callback from Google
  useEffect(() => {
    const handleOAuthCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code');
      const state = urlParams.get('state');
      
      // Check if this is a Google OAuth callback
      if (code && state) {
        // Check if we have pending credential data
        const pendingCredential = localStorage.getItem('pendingGoogleCredential');
        if (pendingCredential) {
          try {
            const credentialData = JSON.parse(pendingCredential);
            
            // Save the credential to backend using createGoogleServiceOAuthCredential
            const payload: GoogleServiceOAuthCredentialRequest = {
              credential_name: credentialData.name,
              client_id: credentialData.data.clientId,
              client_secret: credentialData.data.clientSecret,
              oauth_scopes: credentialData.data.scope || '',
            };

            try {
              await createGoogleServiceOAuthCredential(credentialData.serviceKey, payload);
              
              // Clear the pending credential
              localStorage.removeItem('pendingGoogleCredential');
              
              // Remove callback parameters from URL
              window.history.replaceState({}, document.title, window.location.pathname);
              
              // Show success message
              toast.success('OAuth authentication successful', {
                description: `Your ${credentialData.name} credential has been saved to backend.`
              });
              
              // Refresh credentials by fetching from backend
              try {
                const [credentials, googleCredentials] = await Promise.all([
                  getAllCredentials(),
                  getAllGoogleCredentials().catch(() => [])
                ]);
                
                // Map and merge credentials (same logic as in fetchIntegrationData)
                // ... credentials mapping logic would go here, but for now just trigger a refresh
                // The main fetchIntegrationData useEffect will handle the refresh
                window.location.reload(); // Simple approach: reload page to refresh credentials
              } catch (refreshError) {
                console.error('Error refreshing credentials:', refreshError);
                // Still show success, credentials will refresh on next page load
              }
            } catch (saveError: any) {
              // Clear pending credential on error
              localStorage.removeItem('pendingGoogleCredential');
              console.error('Error saving credential to backend:', saveError);
              toast.error('Failed to save credential to backend', {
                description: saveError?.message || 'There was an error saving the credential after OAuth authorization.'
              });
            }
          } catch (error) {
            console.error('Error processing OAuth callback:', error);
            localStorage.removeItem('pendingGoogleCredential');
            toast.error('OAuth callback processing failed', {
              description: 'There was an error processing the OAuth callback.'
            });
          }
        }
      }
    };

    handleOAuthCallback();
  }, []);

  // Fetch integration URLs, redirects, and credentials from backend
  useEffect(() => {
    const fetchIntegrationData = async () => {
      try {
        const [urls, redirects, credentials, googleCredentials] = await Promise.all([
          getIntegrationUrls(0, 100),
          getIntegrationRedirects(0, 100),
          getAllCredentials(),
          getAllGoogleCredentials().catch(() => []) // Handle errors gracefully
        ]);
        setIntegrationUrls(urls);
        setIntegrationRedirects(redirects);
        
        // Map backend credentials to SavedCredential format
        const mappedCredentials: SavedCredential[] = credentials.map((cred: BackendCredential, index: number) => {
          // Try to find matching credential definition by provider or credential name
          const credNameLower = (cred.credential_name || '').toLowerCase();
          const providerLower = (cred.provider || '').toLowerCase();
          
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
            // Skip metadata fields
            if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider'].includes(key)) {
              return;
            }
            
            // Map backend field names to form field names
            let formKey = key;
            
            // Handle field name mappings
            if (key === 'secret_key') formKey = 'secretKey';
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
            // Skip metadata fields
            if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider', 'service_key'].includes(key)) {
              return;
            }
            
            // Map backend field names to form field names
            let formKey = key;
            
            if (key === 'client_id') formKey = 'clientId';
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
        toast.error('Failed to load integration data', {
          description: 'Some integration data may not be available'
        });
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
        'microsoft': ['microsoft oauth2'],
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
  const handleUpdateCredential = (credentialData: { id: string; name: string; data: Record<string, any> }) => {
    setSavedCredentials(prev => prev.map(cred => 
      cred.id === credentialData.id 
        ? { ...cred, name: credentialData.name, data: credentialData.data || cred.data || {} }
        : cred
    ));
    toast.success('Credential updated successfully', {
      description: `${credentialData.name} has been updated.`
    });
  };

  // Delete credential
  const handleDeleteCredential = (credential: SavedCredential) => {
    setCredentialToDelete(credential);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteCredential = () => {
    if (!credentialToDelete) return;

    setSavedCredentials(prev => prev.filter(cred => cred.id !== credentialToDelete.id));
    toast.success('Credential deleted', {
      description: `${credentialToDelete.name} has been removed.`
    });
    setDeleteDialogOpen(false);
    setCredentialToDelete(null);
  };

  // Test connection
  const handleTestConnection = async (credential: SavedCredential) => {
    setTestingCredentialId(credential.id);
    
    toast.info('Testing connection...', {
      description: `Validating ${credential.name}`
    });

    try {
      // Test SMTP credentials
      if (credential.type === 'smtp') {
        const host = credential.data?.host;
        const port = credential.data?.port;
        const username = credential.data?.username || credential.data?.user;
        const password = credential.data?.password;
        
        if (!host || !port || !username || !password) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add host, port, username, and password.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: SMTPTestCredentialRequest = {
          credential_name: credential.name,
          host: host,
          port: Number(port),
          username: username,
          password: password,
        };

        const result = await testSMTPCredential(testPayload);
        
        // Check if test was successful
        if (result.success) {
          // Update credential status and last used
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));
          
          // Show success message with API response message
          const successMessage = result.message || 'SMTP credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          // Test failed but didn't throw error
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMessage = result.message || 'SMTP credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test JWT Auth credentials
      else if (credential.type === 'jwt-auth') {
        const secretKey = credential.data?.secretKey || credential.data?.secret_key;
        const algorithm = credential.data?.algorithm || 'HS256';
        
        if (!secretKey) {
          toast.error('Test failed', {
            description: 'Secret key not found. Please edit the credential to add the secret key.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: JWTTestCredentialRequest = {
          secret_key: secretKey,
          algorithm: algorithm,
        };

        const result = await testJWTCredential(testPayload);
        
        // Check if test was successful
        if (result.success) {
          // Update credential status and last used
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));
          
          // Show success message with API response message
          const successMessage = result.message || 'JWT credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          // Test failed but didn't throw error
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMessage = result.message || 'JWT credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Telegram API credentials
      else if (credential.type === 'telegram-api') {
        const botToken = credential.data?.botToken || credential.data?.bot_token;
        
        if (!botToken) {
          toast.error('Test failed', {
            description: 'Bot token not found. Please edit the credential to add the bot token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: TelegramTestCredentialRequest = {
          bot_token: botToken,
        };

        const result = await testTelegramCredential(testPayload);
        
        // Check if test was successful
        if (result.success) {
          // Update credential status and last used
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));
          
          // Show success message with API response message
          const successMessage = result.message || 'Telegram credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          // Test failed but didn't throw error
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMessage = result.message || 'Telegram credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Twilio API credentials
      else if (credential.type === 'twilio-api') {
        const accountSid = credential.data?.accountSid || credential.data?.account_sid;
        const authToken = credential.data?.authToken || credential.data?.auth_token;

        if (!accountSid || !authToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add account SID and auth token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: TwilioTestCredentialRequest = {
          account_sid: accountSid,
          auth_token: authToken,
        };

        try {
          const result = await testTwilioCredential(testPayload);

          if (result.success) {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            const successMessage = result.message || 'Twilio credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'error' }
                : cred
            ));
            const errorMessage = result.message || 'Twilio credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided account SID or auth token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          setSavedCredentials(prev => prev.map(cred =>
            cred.id === credential.id
              ? { ...cred, status: 'error' }
              : cred
          ));
          const errorMsg = testError?.message || 'Twilio credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided account SID or auth token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test HuggingFace API credentials
      else if (credential.type === 'huggingface') {
        const apiToken = credential.data?.apiKey || credential.data?.api_token;
        const credentialName = credential.name;

        if (!apiToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: HuggingFaceTestCredentialRequest = {
          credential_name: credentialName,
          api_token: apiToken,
        };

        try {
          const result = await testHuggingFaceCredential(testPayload);

          if (result.success) {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            const successMessage = result.message || 'HuggingFace credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'error' }
                : cred
            ));
            const errorMessage = result.message || 'HuggingFace credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          setSavedCredentials(prev => prev.map(cred =>
            cred.id === credential.id
              ? { ...cred, status: 'error' }
              : cred
          ));
          const errorMsg = testError?.message || 'HuggingFace credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Google service-specific OAuth2 credentials (Gmail, Drive, Sheets, Calendar, Docs, Slides, BigQuery, Analytics, etc.)
      else if ([
        'gmail-oauth2',
        'google-oauth2',
        'google-drive-oauth2',
        'google-sheets-oauth2',
        'google-calendar-oauth2',
        'google-docs-oauth2',
        'google-slides-oauth2',
        'google-bigquery-oauth2',
        'google-nlp-oauth2',
        'google-firestore-oauth2',
        'google-admin-oauth2',
        'google-business-oauth2',
        'google-perspective-oauth2',
        'google-analytics-oauth2',
        'google-contacts-oauth2',
        'google-tasks-oauth2',
      ].includes(credential.type)) {
        const clientId = credential.data?.clientId || credential.data?.client_id;
        const clientSecret = credential.data?.clientSecret || credential.data?.client_secret;

        if (!clientId || !clientSecret) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add client ID and client secret.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: GoogleOAuthTestCredentialRequest = {
          client_id: clientId,
          client_secret: clientSecret,
        };

        const result = await testGoogleServiceOAuthCredential(testPayload);

        if (result.success) {
          setSavedCredentials(prev => prev.map(cred =>
            cred.id === credential.id
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));

          const successMessage = result.message || 'Google OAuth credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          setSavedCredentials(prev => prev.map(cred =>
            cred.id === credential.id
              ? { ...cred, status: 'error' }
              : cred
          ));

          const errorMessage = result.message || 'Google OAuth credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Asana API credentials
      else if (credential.type === 'asana-api') {
        const accessToken = credential.data?.accessToken || credential.data?.access_token;
        
        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add access token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: AsanaTestCredentialRequest = {
          access_token: accessToken,
        };

        const result = await testAsanaCredential(testPayload);
        
        // Check if test was successful
        if (result.success) {
          // Update credential status and last used
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));
          
          // Show success message with API response message
          const successMessage = result.message || 'Asana credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          // Test failed but didn't throw error
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMessage = result.message || 'Asana credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Facebook Graph API credentials
      else if (credential.type === 'facebook-graph') {
        const accessToken = credential.data?.accessToken || credential.data?.access_token;
        const credentialName = credential.name;
        
        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add access token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: FacebookTestCredentialRequest = {
          credential_name: credentialName,
          access_token: accessToken,
        };

        try {
          const result = await testFacebookCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'Facebook credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'Facebook credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'Facebook credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test GitHub API credentials
      else if (credential.type === 'github-api') {
        const accessToken = credential.data?.accessToken || credential.data?.personalAccessToken;
        
        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add personal access token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: GitHubTestCredentialRequest = {
          personalAccessToken: accessToken,
        };

        try {
          const result = await testGitHubCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'GitHub credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'GitHub credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'GitHub credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test GitLab API credentials
      else if (credential.type === 'gitlab-api') {
        const accessToken = credential.data?.accessToken || credential.data?.personalAccessToken;
        const serverUrl = credential.data?.server || credential.data?.serverUrl || 'https://gitlab.com';

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add personal access token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: GitLabTestCredentialRequest = {
          personalAccessToken: accessToken,
          serverUrl: serverUrl,
        };

        try {
          const result = await testGitLabCredential(testPayload);

          if (result.success) {
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));

            const successMessage = result.message || 'GitLab credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));

            const errorMessage = result.message || 'GitLab credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));

          const errorMsg = testError?.message || 'GitLab credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Trello API credentials
      else if (credential.type === 'trello-api') {
        const apiKey = credential.data?.apiKey || credential.data?.api_key;
        const apiToken = credential.data?.apiToken || credential.data?.api_token;
        
        if (!apiKey || !apiToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API key and API token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: TrelloTestCredentialRequest = {
          apiKey: apiKey,
          apiToken: apiToken,
        };

        try {
          const result = await testTrelloCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'Trello credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'Trello credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key or API token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'Trello credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key or API token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Anthropic API credentials
      else if (credential.type === 'anthropic') {
        const apiKey = credential.data?.apiKey || credential.data?.api_key;
        
        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API key.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: AnthropicTestCredentialRequest = {
          api_key: apiKey,
        };

        try {
          const result = await testAnthropicCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'Anthropic credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'Anthropic credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'Anthropic credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test OpenAI API credentials
      else if (credential.type === 'openai') {
        const apiKey = credential.data?.apiKey || credential.data?.api_key;
        const organizationId = credential.data?.organizationId || credential.data?.organization_id;
        
        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API key.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: OpenAITestCredentialRequest = {
          apiKey: apiKey,
          organizationId: organizationId || undefined,
        };

        try {
          const result = await testOpenAICredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'OpenAI credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'OpenAI credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'OpenAI credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test DeepSeek API credentials
      else if (credential.type === 'deepseek') {
        const apiKey = credential.data?.apiKey || credential.data?.api_key;
        const credentialName = credential.name;
        
        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API key.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: DeepSeekTestCredentialRequest = {
          credential_name: credentialName,
          api_key: apiKey,
        };

        try {
          const result = await testDeepSeekCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'DeepSeek credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'DeepSeek credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'DeepSeek credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test ActiveCampaign API credentials
      else if (credential.type === 'activecampaign') {
        const apiUrl = credential.data?.apiUrl || credential.data?.api_url;
        const apiKey = credential.data?.apiKey || credential.data?.api_key;
        const credentialName = credential.name;
        
        if (!apiUrl || !apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add API URL and API key.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: ActiveCampaignTestCredentialRequest = {
          credential_name: credentialName,
          api_url: apiUrl,
          api_key: apiKey,
        };

        try {
          const result = await testActiveCampaignCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'ActiveCampaign credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'ActiveCampaign credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API URL or API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'ActiveCampaign credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API URL or API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test PayPal API credentials
      else if (credential.type === 'paypal-api') {
        const clientId = credential.data?.clientId || credential.data?.client_id;
        const clientSecret = credential.data?.clientSecret || credential.data?.client_secret;
        const environment = credential.data?.environment || 'sandbox';
        
        if (!clientId || !clientSecret) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add client ID and client secret.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: PayPalTestCredentialRequest = {
          credential_name: credential.name,
          client_id: clientId,
          client_secret: clientSecret,
          environment: environment,
        };

        const result = await testPayPalCredential(testPayload);
        
        // Check if test was successful
        if (result.success) {
          // Update credential status and last used
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
              : cred
          ));
          
          // Show success message with API response message
          const successMessage = result.message || 'PayPal credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          // Test failed but didn't throw error
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMessage = result.message || 'PayPal credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Ollama API credentials
      else if (credential.type === 'ollama') {
        const baseUrl = credential.data?.baseUrl || credential.data?.base_url;
        const modelName = credential.data?.modelName || credential.data?.model_name;

        if (!baseUrl || !modelName) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add base URL and model name.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: OllamaTestCredentialRequest = {
          base_url: baseUrl,
          model_name: modelName,
        };

        try {
          const result = await testOllamaCredential(testPayload);

          if (result.success) {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            const successMessage = result.message || 'Ollama credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            setSavedCredentials(prev => prev.map(cred =>
              cred.id === credential.id
                ? { ...cred, status: 'error' }
                : cred
            ));
            const errorMessage = result.message || 'Ollama credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided base URL or model name is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          setSavedCredentials(prev => prev.map(cred =>
            cred.id === credential.id
              ? { ...cred, status: 'error' }
              : cred
          ));
          const errorMsg = testError?.message || 'Ollama credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided base URL or model name is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Figma API credentials
      else if (credential.type === 'figma-api') {
        const accessToken = credential.data?.accessToken || credential.data?.personal_access_token;
        const credentialName = credential.name;
        
        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please edit the credential to add personal access token.'
          });
          setTestingCredentialId(null);
          return;
        }

        const testPayload: FigmaTestCredentialRequest = {
          credential_name: credentialName,
          personal_access_token: accessToken,
        };

        try {
          const result = await testFigmaCredential(testPayload);
          
          // Check if test was successful
          if (result.success) {
            // Update credential status and last used
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'active', lastUsed: new Date().toISOString().split('T')[0] }
                : cred
            ));
            
            // Show success message with API response message
            const successMessage = result.message || 'Figma credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            // Test failed but didn't throw error
            setSavedCredentials(prev => prev.map(cred => 
              cred.id === credential.id 
                ? { ...cred, status: 'error' }
                : cred
            ));
            
            const errorMessage = result.message || 'Figma credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          setSavedCredentials(prev => prev.map(cred => 
            cred.id === credential.id 
              ? { ...cred, status: 'error' }
              : cred
          ));
          
          const errorMsg = testError?.message || 'Figma credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      } else {
        // TODO: Implement test API for other credential types
        toast.info('Test not implemented', {
          description: `Testing for ${credential.definition.name} is not yet implemented.`
        });
      }
    } catch (error: any) {
      setSavedCredentials(prev => prev.map(cred => 
        cred.id === credential.id 
          ? { ...cred, status: 'error' }
          : cred
      ));
      
      // Check if it's an invalid credential error (400, 401, 403)
      const errorMessage = error?.message || '';
      const isInvalidCredential = errorMessage.includes('400') || 
                                  errorMessage.includes('401') || 
                                  errorMessage.includes('403') ||
                                  errorMessage.includes('invalid') ||
                                  errorMessage.includes('unauthorized');
      
      toast.error(isInvalidCredential ? 'Invalid Credentials' : 'Connection failed', {
        description: isInvalidCredential
          ? 'The provided credentials are invalid or unauthorized. Please verify your credentials and try again.'
          : (errorMessage || `Failed to test ${credential.name}. Please check your credentials.`)
      });
    } finally {
      setTestingCredentialId(null);
    }
  };

  // Duplicate credential
  const handleDuplicateCredential = (credential: SavedCredential) => {
    const newCredential: SavedCredential = {
      ...credential,
      id: Date.now().toString(),
      name: `${credential.name} (Copy)`,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: undefined,
      status: 'active'
    };

    setSavedCredentials(prev => [...prev, newCredential]);
    toast.success('Credential duplicated', {
      description: `Created a copy of ${credential.name}.`
    });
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
    toast.info('Refreshing credentials...', {
      description: 'Fetching latest credentials from backend.'
    });

    try {
      const [credentials, googleCredentials] = await Promise.all([
        getAllCredentials(),
        getAllGoogleCredentials().catch(() => []) // Handle errors gracefully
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
          // Skip metadata fields
          if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider'].includes(key)) {
            return;
          }
          
          // Map backend field names to form field names
          let formKey = key;
          
          // Handle field name mappings
          if (key === 'secret_key') formKey = 'secretKey';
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
          // Skip metadata fields
          if (['id', 'credential_name', 'created_at', 'last_used', 'status', 'provider', 'service_key'].includes(key)) {
            return;
          }
          
          // Map backend field names to form field names
          let formKey = key;
          
          if (key === 'client_id') formKey = 'clientId';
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
              <Dialog open={createDialogOpen} onOpenChange={(open) => {
                setCreateDialogOpen(open);
                if (!open) {
                  setSelectedCredentialType(null);
                  setEditingCredential(null);
                }
              }}>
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
              
              {savedCredentials.length === 0 ? (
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
                        <Badge className={
                          cred.status === 'active' ? 'bg-green-500/10 text-green-600 border-green-500/20' :
                          cred.status === 'expired' ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' :
                          'bg-red-500/10 text-red-600 border-red-500/20'
                        }>
                          {cred.status}
                        </Badge>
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
                          onClick={() => handleDuplicateCredential(cred)}
                          className="hover:border-[#C21807] hover:text-[#C21807]">
                          <Copy className="w-3 h-3 mr-1" /> Duplicate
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
                {filteredCredentials.map((cred) => (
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
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Credential</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{credentialToDelete?.name}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDeleteCredential}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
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
  onSave 
}: { 
  credential: CredentialDefinition;
  editingCredential?: SavedCredential | null;
  integrationUrl?: string | null;
  redirectUri?: string | null;
  onBack: () => void; 
  onSave: (data: { name: string; type: string; data: Record<string, any> }) => void; 
}) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [credentialName, setCredentialName] = useState(editingCredential?.name || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (redirectUri && credential.fields) {
      const redirectField = credential.fields.find(f => 
        f.key === 'redirectUri' || f.key === 'redirect_uri' || f.label.toLowerCase().includes('redirect')
      );
      if (redirectField) {
        setFormData(prev => {
          // Only set if not already set or if it's empty
          if (!prev[redirectField.key]) {
            return { ...prev, [redirectField.key]: redirectUri };
          }
          return prev;
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redirectUri, credential.id]);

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

  const handleSave = async () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // If this is an OAuth2 integration that uses the shared backend endpoint
    const sharedOAuthCredentialIds = [
      'slack-oauth2',
      'discord-oauth2',
      'whatsapp-oauth',
      'notion-oauth2',
      'airtable-oauth2',
      'monday-oauth2',
      'pipedrive-oauth2',
      'linkedin-oauth2',
      'github-oauth2',
      'gitlab-oauth2',
      'microsoft-oauth2',
      'zoho-oauth2',
      'zendesk-oauth2',
      'helpscout-oauth2',
      'highlevel-oauth2',
      'oauth2-generic',
    ];

    if (sharedOAuthCredentialIds.includes(credential.id)) {
      const payload: OAuthCredentialRequest = {
        credential_name: credentialName,
        client_id: formData.clientId,
        client_secret: formData.clientSecret,
        oauth_scopes: formData.scope || '',
      };

      try {
        await createOAuthCredential(payload);
        toast.success(`${credential.name} credential saved to backend`);
      } catch (error) {
        toast.error(`Failed to save ${credential.name} credential to backend`);
        return;
      }
    }

    // If this is a Google service that uses the specialized Google OAuth endpoint
    const googleServiceKeyMap: Record<string, string> = {
      'gmail-oauth2': 'gmail',
      'google-oauth2': 'oauth2',
      'google-drive-oauth2': 'drive',
      'google-sheets-oauth2': 'sheets',
      'google-calendar-oauth2': 'calendar',
      'google-docs-oauth2': 'docs',
      'google-slides-oauth2': 'slides',
      'google-bigquery-oauth2': 'bigquery',
      'google-nlp-oauth2': 'nlp',
      'google-firestore-oauth2': 'firestore',
      'google-admin-oauth2': 'admin',
      'google-business-oauth2': 'business',
      'google-perspective-oauth2': 'perspective',
      'google-ads-oauth2': 'ads',
      'google-analytics-oauth2': 'analytics',
      'google-contacts-oauth2': 'contacts',
      'google-tasks-oauth2': 'tasks',
    };

    const googleServiceKey = googleServiceKeyMap[credential.id];
    if (googleServiceKey) {
      // For Google OAuth, initiate the OAuth login flow instead of directly saving
      const scopes = formData.scope || '';

      const loginPayload: GoogleOAuthLoginRequest = {
        service_key: googleServiceKey,
        client_id: formData.clientId,
        client_secret: formData.clientSecret,
        scopes: scopes,
      };

      try {
        // Store pending credential data in localStorage for callback handling
        const pendingCredentialData = {
          name: credentialName,
          type: credential.id,
          data: formData,
          serviceKey: googleServiceKey,
        };
        localStorage.setItem('pendingGoogleCredential', JSON.stringify(pendingCredentialData));

        // Initiate OAuth login flow
        const loginResponse = await initiateGoogleOAuthLogin(loginPayload);
        
        if (loginResponse.auth_url) {
          // Redirect to Google OAuth authorization page
          toast.info('Redirecting to Google OAuth...', {
            description: 'Please authorize the application to continue.'
          });
          
          // Small delay to show toast, then redirect
          setTimeout(() => {
            window.location.href = loginResponse.auth_url;
          }, 500);
          
          return; // Don't call onSave yet, wait for OAuth callback
        } else {
          throw new Error('No auth_url received from OAuth login endpoint');
        }
      } catch (error: any) {
        // Clear pending credential on error
        localStorage.removeItem('pendingGoogleCredential');
        toast.error(`Failed to initiate Google OAuth login`, {
          description: error?.message || 'Please check your credentials and try again.'
        });
        return;
      }
    }

    // If this is an API token integration that uses the shared API credentials endpoint
    const sharedApiTokenCredentialIds = [
      'slack-api',
      'intercom-api',
      'salesmate-api',
    ];

    if (sharedApiTokenCredentialIds.includes(credential.id)) {
      const payload: ApiTokenCredentialRequest = {
        credential_name: credentialName,
        access_token: formData.accessToken,
      };

      try {
        await createApiTokenCredential(payload);
        toast.success(`${credential.name} credential saved to backend`);
      } catch (error) {
        toast.error(`Failed to save ${credential.name} credential to backend`);
        return;
      }
    }

    // If this is SMTP, persist the credential via backend API
    if (credential.id === 'smtp') {
      const payload: SMTPCredentialRequest = {
        credential_name: credentialName,
        host: formData.host,
        port: formData.port,
        username: formData.user || formData.username, // Map 'user' field to 'username'
        password: formData.password,
      };

      try {
        await createSMTPCredential(payload);
        toast.success('SMTP credential saved to backend');
      } catch (error) {
        toast.error('Failed to save SMTP credential to backend');
        return;
      }
    }

    // If this is Telegram API, persist the credential via backend API
    if (credential.id === 'telegram-api') {
      const payload: TelegramCredentialRequest = {
        credential_name: credentialName,
        bot_token: formData.botToken,
      };

      try {
        await createTelegramCredential(payload);
        toast.success('Telegram credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Telegram credential to backend');
        return;
      }
    }

    // If this is Airtable API, persist the credential via backend API
    if (credential.id === 'airtable-api') {
      const payload: AirtableCredentialRequest = {
        credential_name: credentialName,
        api_key: formData.apiKey,
      };

      try {
        await createAirtableCredential(payload);
        toast.success('Airtable credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Airtable credential to backend');
        return;
      }
    }

    // If this is JWT Auth, persist the credential via backend API
    if (credential.id === 'jwt-auth') {
      let parsedPayload: Record<string, any> | null = null;

      try {
        parsedPayload = JSON.parse(formData.payload);
      } catch (_error) {
        toast.error('Invalid JSON in Token Payload. Please provide valid JSON.');
        return;
      }

      const payload: JWTCredentialRequest = {
        credential_name: credentialName,
        secret_key: formData.secretKey,
        payload: parsedPayload || {},
      };

      try {
        await createJWTCredential(payload);
        toast.success('JWT Auth credential saved to backend');
      } catch (error) {
        toast.error('Failed to save JWT Auth credential to backend');
        return;
      }
    }

    // If this is Twilio API, persist the credential via backend API
    if (credential.id === 'twilio-api') {
      const payload: TwilioCredentialRequest = {
        credential_name: credentialName,
        account_sid: formData.accountSid,
        auth_token: formData.authToken,
      };

      try {
        await createTwilioCredential(payload);
        toast.success('Twilio credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Twilio credential to backend');
        return;
      }
    }

    // If this is HuggingFace API, persist the credential via backend API
    if (credential.id === 'huggingface') {
      const payload: HuggingFaceCredentialRequest = {
        credential_name: credentialName,
        api_token: formData.apiKey, // Map apiKey to api_token
      };

      try {
        await createHuggingFaceCredential(payload);
        toast.success('HuggingFace credential saved to backend');
      } catch (error) {
        toast.error('Failed to save HuggingFace credential to backend');
        return;
      }
    }

    // If this is Groq API, persist the credential via backend API
    if (credential.id === 'groq') {
      const payload: GroqCredentialRequest = {
        credential_name: credentialName,
        api_key: formData.apiKey, // Map apiKey to api_key
      };

      try {
        await createGroqCredential(payload);
        toast.success('Groq credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Groq credential to backend');
        return;
      }
    }

    // If this is DeepSeek API, persist the credential via backend API
    if (credential.id === 'deepseek') {
      const payload: DeepSeekCredentialRequest = {
        credential_name: credentialName,
        api_key: formData.apiKey,
      };

      try {
        await createDeepSeekCredential(payload);
        toast.success('DeepSeek credential saved to backend');
      } catch (error) {
        toast.error('Failed to save DeepSeek credential to backend');
        return;
      }
    }

    // If this is Anthropic API, persist the credential via backend API
    if (credential.id === 'anthropic') {
      const payload: AnthropicCredentialRequest = {
        tenant_id: 0,
        credential_name: credentialName,
        api_key: formData.apiKey,
      };

      try {
        await createAnthropicCredential(payload);
        toast.success('Anthropic credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Anthropic credential to backend');
        return;
      }
    }

    // If this is OpenAI API, persist the credential via backend API
    if (credential.id === 'openai') {
      const payload: OpenAICredentialRequest = {
        credentialName: credentialName,
        apiKey: formData.apiKey,
        organizationId: formData.organizationId || undefined, // Optional field
      };

      try {
        await createOpenAICredential(payload);
        toast.success('OpenAI credential saved to backend');
      } catch (error) {
        toast.error('Failed to save OpenAI credential to backend');
        return;
      }
    }

    // If this is PayPal API, persist the credential via backend API
    if (credential.id === 'paypal-api') {
      const payload: PayPalCredentialRequest = {
        credential_name: credentialName,
        client_id: formData.clientId,
        client_secret: formData.clientSecret,
        environment: formData.environment,
      };

      try {
        await createPayPalCredential(payload);
        toast.success('PayPal credential saved to backend');
      } catch (error) {
        toast.error('Failed to save PayPal credential to backend');
        return;
      }
    }

    // If this is ActiveCampaign API, persist the credential via backend API
    if (credential.id === 'activecampaign') {
      const payload: ActiveCampaignCredentialRequest = {
        credential_name: credentialName,
        api_url: formData.apiUrl,
        api_key: formData.apiKey,
      };

      try {
        await createActiveCampaignCredential(payload);
        toast.success('ActiveCampaign credential saved to backend');
      } catch (error) {
        toast.error('Failed to save ActiveCampaign credential to backend');
        return;
      }
    }

    // If this is Asana API, persist the credential via backend API
    if (credential.id === 'asana-api') {
      const payload: AsanaCredentialRequest = {
        credential_name: credentialName,
        access_token: formData.accessToken,
        environment: 'production',
      };

      try {
        await createAsanaCredential(payload);
        toast.success('Asana credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Asana credential to backend');
        return;
      }
    }

    // If this is Ollama API, persist the credential via backend API
    if (credential.id === 'ollama') {
      const payload: OllamaCredentialRequest = {
        credential_name: credentialName,
        base_url: formData.baseUrl,
        model_name: formData.modelName || '',
      };

      try {
        await createOllamaCredential(payload);
        toast.success('Ollama credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Ollama credential to backend');
        return;
      }
    }

    // If this is Figma API, persist the credential via backend API
    if (credential.id === 'figma-api') {
      const payload: FigmaCredentialRequest = {
        credential_name: credentialName,
        personal_access_token: formData.accessToken,
      };

      try {
        await createFigmaCredential(payload);
        toast.success('Figma credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Figma credential to backend');
        return;
      }
    }

    // If this is Facebook Graph API, persist the credential via backend API
    if (credential.id === 'facebook-graph') {
      const payload: FacebookCredentialRequest = {
        credential_name: credentialName,
        access_token: formData.accessToken,
      };

      try {
        await createFacebookCredential(payload);
        toast.success('Facebook Graph API credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Facebook Graph API credential to backend');
        return;
      }
    }

    // If this is Trello API, persist the credential via backend API
    if (credential.id === 'trello-api') {
      const payload: TrelloCredentialRequest = {
        credentialName: credentialName,
        apiKey: formData.apiKey,
        apiToken: formData.apiToken,
      };

      try {
        await createTrelloCredential(payload);
        toast.success('Trello credential saved to backend');
      } catch (error) {
        toast.error('Failed to save Trello credential to backend');
        return;
      }
    }

    // If this is GitHub API, persist the credential via backend API
    if (credential.id === 'github-api') {
      const payload: GitHubCredentialRequest = {
        credentialName: credentialName,
        personalAccessToken: formData.accessToken, // Map accessToken to personalAccessToken
      };

      try {
        await createGitHubCredential(payload);
        toast.success('GitHub credential saved to backend');
      } catch (error) {
        toast.error('Failed to save GitHub credential to backend');
        return;
      }
    }

    // If this is GitLab API, persist the credential via backend API
    if (credential.id === 'gitlab-api') {
      const payload: GitLabCredentialRequest = {
        credentialName: credentialName,
        personalAccessToken: formData.accessToken, // Map accessToken to personalAccessToken
        serverUrl: formData.server || 'https://gitlab.com', // Map server to serverUrl, default to gitlab.com
      };

      try {
        await createGitLabCredential(payload);
        toast.success('GitLab credential saved to backend');
      } catch (error) {
        toast.error('Failed to save GitLab credential to backend');
        return;
      }
    }

    onSave({
      name: credentialName,
      type: credential.id,
      data: formData,
    });
  };

  const handleTestConnection = async () => {
    toast.info('Testing connection...', {
      description: 'Validating your credentials'
    });

    try {
      // Test Telegram API credentials from the form
      if (credential.id === 'telegram-api') {
        const botToken = formData.botToken || formData.bot_token;

        if (!botToken) {
          toast.error('Test failed', {
            description: 'Bot token not found. Please enter the bot token.'
          });
          return;
        }

        const testPayload: TelegramTestCredentialRequest = {
          bot_token: botToken,
        };

        const result = await testTelegramCredential(testPayload);

        if (result.success) {
          const successMessage = result.message || 'Telegram credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          const errorMessage = result.message || 'Telegram credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Twilio API credentials from the form
      else if (credential.id === 'twilio-api') {
        const accountSid = formData.accountSid || formData.account_sid;
        const authToken = formData.authToken || formData.auth_token;

        if (!accountSid || !authToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter account SID and auth token.'
          });
          return;
        }

        const testPayload: TwilioTestCredentialRequest = {
          account_sid: accountSid,
          auth_token: authToken,
        };

        try {
          const result = await testTwilioCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Twilio credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Twilio credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided account SID or auth token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          const errorMsg = testError?.message || 'Twilio credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided account SID or auth token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test HuggingFace API credentials from the form
      else if (credential.id === 'huggingface') {
        const apiToken = formData.apiKey || formData.api_token;

        if (!apiToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API token.'
          });
          return;
        }

        const testPayload: HuggingFaceTestCredentialRequest = {
          credential_name: credentialName || 'huggingface',
          api_token: apiToken,
        };

        try {
          const result = await testHuggingFaceCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'HuggingFace credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'HuggingFace credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          const errorMsg = testError?.message || 'HuggingFace credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Google service-specific OAuth2 credentials from the form
      else if ([
        'gmail-oauth2',
        'google-oauth2',
        'google-drive-oauth2',
        'google-sheets-oauth2',
        'google-calendar-oauth2',
        'google-docs-oauth2',
        'google-slides-oauth2',
        'google-bigquery-oauth2',
        'google-nlp-oauth2',
        'google-firestore-oauth2',
        'google-admin-oauth2',
        'google-business-oauth2',
        'google-perspective-oauth2',
        'google-analytics-oauth2',
        'google-contacts-oauth2',
        'google-tasks-oauth2',
      ].includes(credential.id)) {
        const clientId = formData.clientId || formData.client_id;
        const clientSecret = formData.clientSecret || formData.client_secret;

        if (!clientId || !clientSecret) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter client ID and client secret.'
          });
          return;
        }

        const testPayload: GoogleOAuthTestCredentialRequest = {
          client_id: clientId,
          client_secret: clientSecret,
        };

        const result = await testGoogleServiceOAuthCredential(testPayload);

        if (result.success) {
          const successMessage = result.message || 'Google OAuth credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          const errorMessage = result.message || 'Google OAuth credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test shared OAuth2 credentials from the form (non-Google providers)
      else if ([
        'slack-oauth2',
        'discord-oauth2',
        'notion-oauth2',
        'airtable-oauth2',
        'monday-oauth2',
        'pipedrive-oauth2',
        'linkedin-oauth2',
        'github-oauth2',
        'gitlab-oauth2',
        'microsoft-oauth2',
        'zoho-oauth2',
        'zendesk-oauth2',
        'helpscout-oauth2',
        'highlevel-oauth2',
        'oauth2-generic',
      ].includes(credential.id)) {
        const clientId = formData.clientId || formData.client_id;
        const clientSecret = formData.clientSecret || formData.client_secret;

        if (!clientId || !clientSecret) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter client ID and client secret.'
          });
          return;
        }

        toast.info('Test not implemented', {
          description: `Testing for ${credential.name} is not yet implemented from this dialog.`
        });
      }
      // Test Asana API credentials from the form
      else if (credential.id === 'asana-api') {
        const accessToken = formData.accessToken || formData.access_token;

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter access token.'
          });
          return;
        }

        const testPayload: AsanaTestCredentialRequest = {
          access_token: accessToken,
        };

        const result = await testAsanaCredential(testPayload);

        if (result.success) {
          const successMessage = result.message || 'Asana credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          const errorMessage = result.message || 'Asana credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Facebook Graph API credentials from the form
      else if (credential.id === 'facebook-graph') {
        const accessToken = formData.accessToken || formData.access_token;

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter access token.'
          });
          return;
        }

        const testPayload: FacebookTestCredentialRequest = {
          credential_name: credentialName || 'facebook',
          access_token: accessToken,
        };

        try {
          const result = await testFacebookCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Facebook credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Facebook credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'Facebook credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test GitHub API credentials from the form
      else if (credential.id === 'github-api') {
        const accessToken = formData.accessToken || formData.personalAccessToken;

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter personal access token.'
          });
          return;
        }

        const testPayload: GitHubTestCredentialRequest = {
          personalAccessToken: accessToken,
        };

        try {
          const result = await testGitHubCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'GitHub credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'GitHub credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'GitHub credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Trello API credentials from the form
      else if (credential.id === 'trello-api') {
        const apiKey = formData.apiKey || formData.api_key;
        const apiToken = formData.apiToken || formData.api_token;

        if (!apiKey || !apiToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API key and API token.'
          });
          return;
        }

        const testPayload: TrelloTestCredentialRequest = {
          apiKey: apiKey,
          apiToken: apiToken,
        };

        try {
          const result = await testTrelloCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Trello credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Trello credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key or API token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'Trello credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key or API token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Anthropic API credentials from the form
      else if (credential.id === 'anthropic') {
        const apiKey = formData.apiKey || formData.api_key;

        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API key.'
          });
          return;
        }

        const testPayload: AnthropicTestCredentialRequest = {
          api_key: apiKey,
        };

        try {
          const result = await testAnthropicCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Anthropic credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Anthropic credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'Anthropic credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test OpenAI API credentials from the form
      else if (credential.id === 'openai') {
        const apiKey = formData.apiKey || formData.api_key;
        const organizationId = formData.organizationId || formData.organization_id;

        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API key.'
          });
          return;
        }

        const testPayload: OpenAITestCredentialRequest = {
          apiKey: apiKey,
          organizationId: organizationId || undefined,
        };

        try {
          const result = await testOpenAICredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'OpenAI credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'OpenAI credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'OpenAI credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test DeepSeek API credentials from the form
      else if (credential.id === 'deepseek') {
        const apiKey = formData.apiKey || formData.api_key;

        if (!apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API key.'
          });
          return;
        }

        const testPayload: DeepSeekTestCredentialRequest = {
          credential_name: credentialName || 'deepseek',
          api_key: apiKey,
        };

        try {
          const result = await testDeepSeekCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'DeepSeek credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'DeepSeek credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'DeepSeek credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test ActiveCampaign API credentials from the form
      else if (credential.id === 'activecampaign') {
        const apiUrl = formData.apiUrl || formData.api_url;
        const apiKey = formData.apiKey || formData.api_key;

        if (!apiUrl || !apiKey) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter API URL and API key.'
          });
          return;
        }

        const testPayload: ActiveCampaignTestCredentialRequest = {
          credential_name: credentialName || 'activecampaign',
          api_url: apiUrl,
          api_key: apiKey,
        };

        try {
          const result = await testActiveCampaignCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'ActiveCampaign credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'ActiveCampaign credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided API URL or API key is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'ActiveCampaign credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided API URL or API key is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test GitLab API credentials from the form
      else if (credential.id === 'gitlab-api') {
        const accessToken = formData.accessToken || formData.personalAccessToken;
        const serverUrl = formData.server || formData.serverUrl || 'https://gitlab.com';

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter personal access token.'
          });
          return;
        }

        const testPayload: GitLabTestCredentialRequest = {
          personalAccessToken: accessToken,
          serverUrl: serverUrl,
        };

        try {
          const result = await testGitLabCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'GitLab credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'GitLab credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          const errorMsg = testError?.message || 'GitLab credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test PayPal API credentials from the form
      else if (credential.id === 'paypal-api') {
        const clientId = formData.clientId || formData.client_id;
        const clientSecret = formData.clientSecret || formData.client_secret;
        const environment = formData.environment || 'sandbox';

        if (!clientId || !clientSecret) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter client ID and client secret.'
          });
          return;
        }

        const testPayload: PayPalTestCredentialRequest = {
          credential_name: credentialName || 'paypal',
          client_id: clientId,
          client_secret: clientSecret,
          environment: environment,
        };

        const result = await testPayPalCredential(testPayload);

        if (result.success) {
          const successMessage = result.message || 'PayPal credentials are valid';
          toast.success('Connection successful', {
            description: successMessage
          });
        } else {
          const errorMessage = result.message || 'PayPal credentials are invalid';
          toast.error('Connection failed', {
            description: errorMessage
          });
        }
      }
      // Test Ollama API credentials from the form
      else if (credential.id === 'ollama') {
        const baseUrl = formData.baseUrl || formData.base_url;
        const modelName = formData.modelName || formData.model_name;

        if (!baseUrl || !modelName) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter base URL and model name.'
          });
          return;
        }

        const testPayload: OllamaTestCredentialRequest = {
          base_url: baseUrl,
          model_name: modelName,
        };

        try {
          const result = await testOllamaCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Ollama credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Ollama credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided base URL or model name is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          const errorMsg = testError?.message || 'Ollama credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided base URL or model name is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      }
      // Test Figma API credentials from the form
      else if (credential.id === 'figma-api') {
        const accessToken = formData.accessToken || formData.personal_access_token;

        if (!accessToken) {
          toast.error('Test failed', {
            description: 'Missing required fields. Please enter personal access token.'
          });
          return;
        }

        const testPayload: FigmaTestCredentialRequest = {
          credential_name: credentialName || 'figma',
          personal_access_token: accessToken,
        };

        try {
          const result = await testFigmaCredential(testPayload);

          if (result.success) {
            const successMessage = result.message || 'Figma credentials are valid';
            toast.success('Connection successful', {
              description: successMessage
            });
          } else {
            const errorMessage = result.message || 'Figma credentials are invalid';
            toast.error('Invalid Credentials', {
              description: errorMessage || 'The provided personal access token is invalid. Please check your credentials and try again.'
            });
          }
        } catch (testError: any) {
          // Handle API errors (400, 401, etc.)
          const errorMsg = testError?.message || 'Figma credential test failed';
          toast.error('Invalid Credentials', {
            description: errorMsg.includes('400') || errorMsg.includes('401') || errorMsg.includes('403')
              ? 'The provided personal access token is invalid or unauthorized. Please verify your credentials and try again.'
              : errorMsg
          });
        }
      } else {
        // Fallback for other credential types where test is not implemented yet
        toast.info('Test not implemented', {
          description: `Testing for ${credential.name} is not yet implemented from this dialog.`
        });
      }
    } catch (error: any) {
      // Check if it's an invalid credential error (400, 401, 403)
      const errorMessage = error?.message || '';
      const isInvalidCredential = errorMessage.includes('400') || 
                                  errorMessage.includes('401') || 
                                  errorMessage.includes('403') ||
                                  errorMessage.includes('invalid') ||
                                  errorMessage.includes('unauthorized');
      
      toast.error(isInvalidCredential ? 'Invalid Credentials' : 'Connection failed', {
        description: isInvalidCredential
          ? 'The provided credentials are invalid or unauthorized. Please verify your credentials and try again.'
          : (errorMessage || 'Failed to test credentials. Please check your configuration.')
      });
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
        
        {credential.fields.map((field) => (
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
        ))}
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
          onClick={onBack}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          variant="outline"
          onClick={handleTestConnection}
          className="flex-1 border-blue-500 text-blue-600 hover:bg-blue-50"
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Test Connection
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
