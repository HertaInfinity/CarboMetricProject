# 🌱 EcoTracker – Carbon Footprint Tracker

**EcoTracker** helps users **track**, **reduce**, and **offset** CO₂ emissions. The app shell runs as **vanilla HTML, CSS, and JavaScript** (no Vite/React build).

![EcoTracker Screenshot1](./assets/screenshot1.png)
![EcoTracker Screenshot2](./assets/screenshot2.png)

## 🌍 About the Project

EcoTracker analyzes activity and transactions to estimate carbon footprint across categories such as travel, food, electricity, and shopping.

---

## ✨ Features

- Transaction-based carbon footprint estimation (in progress on vanilla pages)
- Auth0 integration (or mock auth for local dev)
- Dashboard shell with shared user/emission stores
- **Deployment:** [Vercel](https://carbo-metric-project.vercel.app/)

---

## 🛠 Tech Stack

- **Frontend:** HTML, CSS, vanilla JavaScript, [Lucide](https://lucide.dev) (CDN)
- **Authentication:** Auth0 SPA SDK
- **Deployment:** Vercel (static `vanilla/` + SPA rewrites)

---

## 🚀 Run locally

From the project root:

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:3000`).

**Important:** Use the local server above — do not open `vanilla/index.html` as a `file://` URL (ES modules and Auth0 redirects need HTTP).

### Auth0 (optional)

Edit `vanilla/js/config.js` and set `domain` and `clientId` (same as your Auth0 application). In the Auth0 dashboard, add these **Allowed Callback / Logout / Web Origins** URLs:

- `http://localhost:3000` (local)
- `https://carbo-metric-project.vercel.app` (production)

If both fields are empty, **mock auth** is enabled: sign in on `/auth` without Auth0.

### Quick test checklist

1. `/` — landing page loads, Lucide icons visible
2. `/auth` — sign in (mock or Auth0) → redirect to `/dashboard`
3. Navbar links — protected routes show placeholders until pages are migrated
4. Log out — returns to public routes

---

## 🚀 Live Demo

👉 [Try EcoTracker](https://carbo-metric-project.vercel.app/)

---

## 📂 Repository

[github.com/HertaInfinity/CarboMetricProject](https://github.com/HertaInfinity/CarboMetricProject)

---

## 🤝 Team

Built with 💚 at the MLH Data Hackfest by HertaInfinity, Radhika Agrawal, and Shambhavi Singh.
