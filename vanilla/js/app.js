/**
 * App.tsx equivalent: providers, auth gate, router, navbar, and view outlet.
 */
import { initAuth, subscribeAuth, getAuthState } from './auth.js';
import { initRouter, getPath, navigate, resolveRoute } from './router.js';
import { renderNavbar, closeMobileMenu } from './navbar.js';
import { renderView, renderLoading } from './views.js';
import { initToast } from './toast.js';

const appShell = document.getElementById('app');
const navbarHost = document.getElementById('navbar-host');
const mainEl = document.getElementById('main-content');
const loadingEl = document.getElementById('app-loading');

function refreshLucideIcons() {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons({ attrs: { 'stroke-width': 2 } });
  }
}
window.refreshLucideIcons = refreshLucideIcons;

function setAppLoading(loading) {
  if (loadingEl) loadingEl.hidden = !loading;
  if (appShell) appShell.hidden = loading;
}

function handleRoute() {
  const { isLoading, isAuthenticated } = getAuthState();
  if (isLoading) return;

  const path = getPath();
  const { redirect, viewId } = resolveRoute(path, isAuthenticated);

  if (redirect) {
    navigate(redirect, true);
    return;
  }

  closeMobileMenu();
  renderNavbar(navbarHost, isAuthenticated, path);
  renderView(viewId, mainEl);
  refreshLucideIcons();
}

function renderApp() {
  const { isLoading } = getAuthState();

  if (isLoading) {
    setAppLoading(true);
    renderLoading(mainEl);
    navbarHost.innerHTML = '';
    navbarHost.hidden = true;
    return;
  }

  setAppLoading(false);
  handleRoute();
}

async function bootstrap() {
  initToast(document.getElementById('toast-host'));
  initRouter(handleRoute);
  subscribeAuth(() => {
    renderApp();
    if (!getAuthState().isLoading) {
      handleRoute();
    }
  });

  await initAuth();
  renderApp();
}

bootstrap();
