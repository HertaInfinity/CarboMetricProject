import { AUTH0_CONFIG, USE_MOCK_AUTH } from './config.js';

let auth0Client = null;
let isLoading = true;
let isAuthenticated = false;
let authUser = null;
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn({ isLoading, isAuthenticated, user: authUser }));
}

export function subscribeAuth(fn) {
  listeners.add(fn);
  fn({ isLoading, isAuthenticated, user: authUser });
  return () => listeners.delete(fn);
}

export function getAuthState() {
  return { isLoading, isAuthenticated, user: authUser };
}

export async function initAuth() {
  if (USE_MOCK_AUTH) {
    isLoading = false;
    notify();
    return;
  }

  auth0Client = await auth0.createAuth0Client({
    domain: AUTH0_CONFIG.domain,
    clientId: AUTH0_CONFIG.clientId,
    authorizationParams: {
      redirect_uri: window.location.origin,
    },
  });

  if (
    window.location.search.includes('code=') &&
    window.location.search.includes('state=')
  ) {
    await auth0Client.handleRedirectCallback();
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  isAuthenticated = await auth0Client.isAuthenticated();
  if (isAuthenticated) {
    authUser = await auth0Client.getUser();
  }
  isLoading = false;
  notify();
}

export async function loginWithRedirect() {
  if (USE_MOCK_AUTH) {
    isAuthenticated = true;
    authUser = { name: 'Demo User', email: 'demo@ecotracker.local' };
    notify();
    return;
  }
  await auth0Client.loginWithRedirect();
}

export async function logout() {
  if (USE_MOCK_AUTH) {
    isAuthenticated = false;
    authUser = null;
    notify();
    return;
  }
  await auth0Client.logout({
    logoutParams: { returnTo: window.location.origin },
  });
}
