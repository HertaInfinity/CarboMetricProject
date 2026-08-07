import { getRouteTitle } from './router.js';
import { getTotalEmissions, getRecentEmissions } from './stores.js';
import { getAuthState, loginWithRedirect, logout } from './auth.js';

const PROTECTED_PLACEHOLDER = (title) => `
  <section class="page page--placeholder">
    <header class="page-header">
      <h1>${title}</h1>
      <p class="text-muted">Protected route shell — convert the matching page under <code>src/pages/</code> next.</p>
    </header>
  </section>
`;

const VIEW_RENDERERS = {
  landing: () => `
    <div class="landing">
      <header class="landing-header">
        <nav class="landing-nav" aria-label="Landing">
          <div class="brand brand--landing">
            <span class="brand-mark brand-mark--lg" aria-hidden="true">
              <i data-lucide="leaf"></i>
            </span>
            <span class="brand-name brand-name--lg">EcoTracker</span>
          </div>
          <a href="/auth" data-nav class="btn btn--outline">Sign In</a>
        </nav>
      </header>

      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-inner">
          <h1 id="hero-title" class="hero-title">
            <span class="text-gradient">Track Your</span><br />
            <span class="text-white">Carbon Footprint👣</span>
          </h1>
          <p class="hero-lead">
            Join millions of eco-warriors in the fight against climate change. Track, reduce, and offset your carbon emissions with our AI-powered platform.
          </p>
          <a href="/auth" data-nav class="btn btn--primary btn--lg">
            Get Started
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </section>

      <section class="features" aria-labelledby="features-title">
        <div class="section-inner">
          <header class="section-header">
            <h2 id="features-title">Why Choose EcoTracker?</h2>
            <p>Advanced features designed to make sustainability simple, engaging, and rewarding.</p>
          </header>
          <ul class="feature-grid">
            <li class="feature-card">
              <span class="feature-icon feature-icon--green"><i data-lucide="trending-down"></i></span>
              <h3>Smart Tracking</h3>
              <p>AI-powered emission calculation with OCR bill scanning and auto-categorization.</p>
            </li>
            <li class="feature-card">
              <span class="feature-icon feature-icon--blue"><i data-lucide="users"></i></span>
              <h3>Social Impact</h3>
              <p>Connect with friends, join challenges, and compete on global leaderboards.</p>
            </li>
            <li class="feature-card">
              <span class="feature-icon feature-icon--amber"><i data-lucide="award"></i></span>
              <h3>Gamification</h3>
              <p>Earn badges, unlock achievements, and level up your eco-warrior status.</p>
            </li>
            <li class="feature-card">
              <span class="feature-icon feature-icon--teal"><i data-lucide="leaf"></i></span>
              <h3>Carbon Offset</h3>
              <p>Offset your emissions through verified tree planting and renewable energy projects.</p>
            </li>
          </ul>
        </div>
      </section>

      <section class="stats" aria-label="Platform impact">
        <div class="section-inner stats-grid">
          <div><p class="stat-value stat-value--green">2.5M+</p><p class="stat-label">CO₂ Tons Saved</p></div>
          <div><p class="stat-value stat-value--blue">150K+</p><p class="stat-label">Active Users</p></div>
          <div><p class="stat-value stat-value--amber">50K+</p><p class="stat-label">Trees Planted</p></div>
        </div>
      </section>

      <section class="cta" aria-labelledby="cta-title">
        <div class="section-inner cta-inner">
          <h2 id="cta-title">Ready to Make a Difference?</h2>
          <p>Start your carbon-neutral journey today and join the global movement for a sustainable future.</p>
          <a href="/auth" data-nav class="btn btn--primary btn--lg">
            Start Tracking Now
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </section>
    </div>
  `,

  auth: () => {
    const { isAuthenticated, user } = getAuthState();
    return `
    <main class="auth-page">
      <div class="auth-card">
        <div class="auth-logo">
          <span class="brand-mark brand-mark--xl"><i data-lucide="leaf"></i></span>
          <h1 class="brand-name">EcoTracker</h1>
          <p class="text-muted">${isAuthenticated ? `Welcome, ${user?.name ?? 'User'}` : 'Join the green revolution!'}</p>
        </div>
        ${
          isAuthenticated
            ? `<button type="button" class="btn btn--danger btn--block" id="btn-logout">Logout</button>`
            : `<button type="button" class="btn btn--primary btn--block" id="btn-login">Sign in with Auth0</button>`
        }
        <p class="auth-back"><a href="/" data-nav>← Back to Home</a></p>
      </div>
    </main>
  `;
  },

  dashboard: () => {
    const total = getTotalEmissions().toFixed(1);
    const recent = getRecentEmissions()
      .slice(0, 3)
      .map(
        (e) =>
          `<li><span>${e.item}</span><strong>${e.emission} kg</strong></li>`
      )
      .join('');
    return `
    <section class="page">
      <header class="page-header">
        <h1>Dashboard</h1>
        <p class="text-muted">Summary from DataContext (sample data).</p>
      </header>
      <div class="dashboard-cards">
        <article class="stat-card">
          <h2>Total emissions</h2>
          <p class="stat-value stat-value--green">${total} kg CO₂e</p>
        </article>
        <article class="stat-card">
          <h2>Recent activity</h2>
          <ul class="recent-list">${recent || '<li>No entries yet</li>'}</ul>
        </article>
      </div>
    </section>
  `;
  },

  'add-data': () => PROTECTED_PLACEHOLDER('Add Data'),
  history: () => PROTECTED_PLACEHOLDER('Transaction History'),
  breakdown: () => PROTECTED_PLACEHOLDER('Emission Breakdown'),
  profile: () => PROTECTED_PLACEHOLDER('Profile'),
  leaderboard: () => PROTECTED_PLACEHOLDER('Leaderboard'),
  chatbot: () => PROTECTED_PLACEHOLDER('Chat'),
  calendar: () => PROTECTED_PLACEHOLDER('Eco Calendar'),
  tips: () => PROTECTED_PLACEHOLDER('Tips'),
  goals: () => PROTECTED_PLACEHOLDER('Goals'),
  offset: () => PROTECTED_PLACEHOLDER('Carbon Offset'),
  social: () => PROTECTED_PLACEHOLDER('Social Feed'),
  marketplace: () => PROTECTED_PLACEHOLDER('Marketplace'),
  notifications: () => PROTECTED_PLACEHOLDER('Notifications'),
};

export function renderView(viewId, mainEl) {
  const render = VIEW_RENDERERS[viewId];
  if (!render) {
    mainEl.innerHTML = `<p class="loading">Page not found.</p>`;
    return;
  }

  mainEl.innerHTML = render();
  document.title = `${getRouteTitle(viewId)} · EcoTracker`;

  mainEl.querySelector('#btn-login')?.addEventListener('click', () => {
    loginWithRedirect();
  });
  mainEl.querySelector('#btn-logout')?.addEventListener('click', () => {
    logout();
  });
}

export function renderLoading(mainEl) {
  mainEl.innerHTML = `<p class="loading loading--center" role="status">Loading...</p>`;
}
