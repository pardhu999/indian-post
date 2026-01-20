import { openOAuthPopup } from '../utils/oauth';

interface CredentialData {
  [key: string]: any;
}

interface SaveCredentialResponse {
  authorization_url?: string;
}

declare const saveCredential: (data: CredentialData) => Promise<SaveCredentialResponse>;

const handleSaveCredential = async (credentialData: CredentialData): Promise<void> => {
  try {
    // Your existing API call to save credential
    const response = await saveCredential(credentialData);
    
    if (response.authorization_url) {
      // Open OAuth URL in popup instead of redirect
      openOAuthPopup(response.authorization_url);
    }
  } catch (error) {
    console.error('Error saving credential:', error);
  }
};

export { handleSaveCredential };