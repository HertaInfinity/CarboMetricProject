const ROUTES = {
  '/': { id: 'landing', public: true, guestOnly: true },
  '/auth': { id: 'auth', public: true, guestOnly: true },
  '/dashboard': { id: 'dashboard', protected: true },
  '/add-data': { id: 'add-data', protected: true },
  '/history': { id: 'history', protected: true },
  '/breakdown': { id: 'breakdown', protected: true },
  '/profile': { id: 'profile', protected: true },
  '/leaderboard': { id: 'leaderboard', protected: true },
  '/chatbot': { id: 'chatbot', protected: true },
  '/calendar': { id: 'calendar', protected: true },
  '/tips': { id: 'tips', protected: true },
  '/goals': { id: 'goals', protected: true },
  '/offset': { id: 'offset', protected: true },
  '/social': { id: 'social', protected: true },
  '/marketplace': { id: 'marketplace', protected: true },
  '/notifications': { id: 'notifications', protected: true },
};

let onRouteChange = null;

export function initRouter(onChange) {
  onRouteChange = onChange;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-nav]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/') || link.target === '_blank') return;
    event.preventDefault();
    navigate(href);
  });
  window.addEventListener('popstate', () => {
    onRouteChange?.(getPath());
  });
}

export function getPath() {
  return window.location.pathname || '/';
}

export function navigate(path, replace = false) {
  if (path === getPath()) {
    onRouteChange?.(path);
    return;
  }
  if (replace) {
    window.history.replaceState({}, '', path);
  } else {
    window.history.pushState({}, '', path);
  }
  onRouteChange?.(path);
}

export function resolveRoute(path, isAuthenticated) {
  const route = ROUTES[path];
  if (!route) {
    return { redirect: isAuthenticated ? '/dashboard' : '/', viewId: null };
  }

  if (route.guestOnly && isAuthenticated) {
    return { redirect: '/dashboard', viewId: null };
  }

  if (route.protected && !isAuthenticated) {
    return { redirect: '/auth', viewId: null };
  }

  return { redirect: null, viewId: route.id };
}

export function getRouteTitle(viewId) {
  const titles = {
    landing: 'Home',
    auth: 'Sign In',
    dashboard: 'Dashboard',
    'add-data': 'Add Data',
    history: 'Transaction History',
    breakdown: 'Emission Breakdown',
    profile: 'Profile',
    leaderboard: 'Leaderboard',
    chatbot: 'Chat',
    calendar: 'Eco Calendar',
    tips: 'Tips',
    goals: 'Goals',
    offset: 'Carbon Offset',
    social: 'Social Feed',
    marketplace: 'Marketplace',
    notifications: 'Notifications',
  };
  return titles[viewId] || 'EcoTracker';
}
