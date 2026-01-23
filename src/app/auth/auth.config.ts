import type { AuthConfig } from 'angular-oauth2-oidc';

export const authConfig: AuthConfig = {
  // URL of the Identity Provider (example: Keycloak, Auth0, etc.)
  issuer: 'https://your-identity-provider.com/realms/your-realm',

  // URL of the SPA to redirect the user to after login
  redirectUri: window.location.origin + '/index.html',

  // The SPA's id (client id)
  clientId: 'angular-app',

  // Set the scope for the permissions the client should request
  scope: 'openid profile email',

  // Use this for silent refresh
  silentRefreshRedirectUri: window.location.origin + '/silent-refresh.html',

  // Enable session checks
  sessionChecksEnabled: true,

  // Show debug information about tokens
  showDebugInformation: true,

  // Clear hash after login
  clearHashAfterLogin: true,

  // Disable strict discovery document validation (for development)
  strictDiscoveryDocumentValidation: false,
};
