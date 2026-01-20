export const openOAuthPopup = (authorizationUrl: string): Window | null => {
  const popup = window.open(
    authorizationUrl,
    'oauth',
    'width=500,height=600,scrollbars=yes,resizable=yes'
  );
  
  return popup;
};