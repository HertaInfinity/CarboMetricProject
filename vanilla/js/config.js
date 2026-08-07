/**
 * Auth0 settings — use the same values as VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT_ID.
 * Serve this folder over HTTP (e.g. `npx serve vanilla`), not file://, for Auth0 redirects.
 */
export const AUTH0_CONFIG = {
  domain: '',
  clientId: '',
};

/** When domain/clientId are empty, mock auth lets you click through without Auth0. */
export const USE_MOCK_AUTH =
  !AUTH0_CONFIG.domain || !AUTH0_CONFIG.clientId;
