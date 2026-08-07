const NAV_GROUPS = {
  main: [
    { path: '/dashboard', icon: 'home', label: 'Dashboard' },
    { path: '/add-data', icon: 'plus', label: 'Add Data' },
    { path: '/history', icon: 'history', label: 'History' },
    { path: '/breakdown', icon: 'pie-chart', label: 'Breakdown' },
  ],
  planning: [
    { path: '/calendar', icon: 'calendar', label: 'Calendar' },
    { path: '/goals', icon: 'target', label: 'Goals' },
  ],
  community: [
    { path: '/social', icon: 'users', label: 'Social' },
    { path: '/leaderboard', icon: 'trophy', label: 'Leaderboard' },
    { path: '/chatbot', icon: 'message-circle', label: 'Chat' },
  ],
  resources: [
    { path: '/tips', icon: 'lightbulb', label: 'Tips' },
    { path: '/marketplace', icon: 'shopping-cart', label: 'Store' },
    { path: '/offset', icon: 'leaf', label: 'Offset' },
  ],
  user: [
    { path: '/profile', icon: 'user', label: 'Profile' },
    { path: '/notifications', icon: 'bell', label: 'Notifications', badge: 3 },
  ],
};

let menuOpen = false;

function navLink(item, currentPath, mobile) {
  const active = currentPath === item.path;
  const badge = item.badge
    ? `<span class="nav-badge${mobile ? ' nav-badge--inline' : ''}">${item.badge}</span>`
    : '';
  return `
    <div class="nav-item-wrap${mobile ? '' : ' nav-item-wrap--desktop'}">
      <a href="${item.path}" data-nav class="nav-link${active ? ' nav-link--active' : ''}${mobile ? ' nav-link--mobile' : ''}">
        <i data-lucide="${item.icon}" class="nav-icon${mobile ? ' nav-icon--mobile' : ''}" aria-hidden="true"></i>
        <span>${item.label}</span>
        ${badge}
      </a>
      ${mobile ? '' : `<div class="nav-tooltip" role="tooltip">${item.label}</div>`}
    </div>
  `;
}

function desktopNav(currentPath) {
  return Object.values(NAV_GROUPS)
    .map(
      (items) => `
      <div class="nav-group">
        ${items.map((item) => navLink(item, currentPath, false)).join('')}
      </div>
    `
    )
    .join('');
}

function mobileNav(currentPath) {
  return Object.entries(NAV_GROUPS)
    .map(
      ([group, items]) => `
      <div class="mobile-nav-section">
        <h3 class="mobile-nav-heading">${group}</h3>
        <div class="mobile-nav-links">
          ${items.map((item) => navLink(item, currentPath, true)).join('')}
        </div>
      </div>
    `
    )
    .join('');
}

export function renderNavbar(container, visible, currentPath) {
  if (!visible) {
    container.hidden = true;
    container.innerHTML = '';
    menuOpen = false;
    return;
  }

  container.hidden = false;
  container.innerHTML = `
    <nav class="navbar" aria-label="Main">
      <div class="navbar-inner">
        <div class="navbar-row">
          <a href="/dashboard" data-nav class="brand">
            <span class="brand-mark" aria-hidden="true">
              <i data-lucide="leaf"></i>
            </span>
            <span class="brand-name">EcoTracker</span>
          </a>

          <div class="nav-desktop">
            ${desktopNav(currentPath)}
          </div>

          <button type="button" class="menu-toggle lg-hidden" aria-expanded="${menuOpen}" aria-controls="mobile-menu" id="menu-toggle">
            <i data-lucide="${menuOpen ? 'x' : 'menu'}" aria-hidden="true"></i>
            <span class="visually-hidden">${menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
    </nav>
    ${
      menuOpen
        ? `
    <div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div class="mobile-menu-panel">
        <div class="mobile-menu-header">
          <button type="button" class="menu-close" id="menu-close" aria-label="Close menu">
            <i data-lucide="x"></i>
          </button>
        </div>
        ${mobileNav(currentPath)}
      </div>
    </div>
    `
        : ''
    }
  `;

  container.querySelector('#menu-toggle')?.addEventListener('click', () => {
    menuOpen = !menuOpen;
    renderNavbar(container, visible, currentPath);
    window.refreshLucideIcons?.();
  });

  container.querySelector('#menu-close')?.addEventListener('click', () => {
    menuOpen = false;
    renderNavbar(container, visible, currentPath);
    window.refreshLucideIcons?.();
  });

  container.querySelectorAll('#mobile-menu a[data-nav]').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false;
    });
  });
}

export function closeMobileMenu() {
  menuOpen = false;
}
