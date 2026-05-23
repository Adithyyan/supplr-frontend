# Supplr — Frontend

> Vue 3 + Vite + Tailwind CSS · Mobile-first B2B procurement SaaS

---

## Table of Contents

1. [Quick Start](#1-quick-start)
2. [Project Structure](#2-project-structure)
3. [Routing & Layouts](#3-routing--layouts)
4. [State Management](#4-state-management)
5. [Design System](#5-design-system)
6. [Components Guide](#6-components-guide)
7. [Adding New Features](#7-adding-new-features)
8. [Environment & Build](#8-environment--build)

---

## 1. Quick Start

```bash
cd supplr-frontend
npm install
npm run dev       # → http://localhost:3000
npm run build     # → dist/
npm run lint      # Airbnb ESLint fix
```

### Demo Logins

Go to `/login` and click the quick-access demo buttons:

| Role       | Email                    | Password   | Redirect                   |
|------------|--------------------------|------------|----------------------------|
| Restaurant | restaurant@demo.com      | demo1234   | /restaurant/dashboard      |
| Supplier   | supplier@demo.com        | demo1234   | /supplier/dashboard        |
| Admin      | admin@demo.com           | demo1234   | /admin/dashboard           |

---

## 2. Project Structure

```
supplr-frontend/
├── index.html                    # HTML entry point (loads Google Fonts)
├── vite.config.js                # Vite config with @ alias + proxy to :5000
├── tailwind.config.js            # Custom colors, fonts, shadows, animations
├── postcss.config.js
├── .eslintrc.cjs                 # Airbnb rules + vue3-recommended
├── package.json
└── src/
    ├── main.js                   # Creates app, Pinia, Router, Toast
    ├── App.vue                   # Root: just <RouterView />
    ├── assets/
    │   └── main.css              # @tailwind base/components/utilities
    │                             # + .glass-card, .btn-primary, etc.
    ├── router/
    │   └── index.js              # All routes, layout nesting, guards
    ├── stores/
    │   └── auth.js               # Pinia: user, token, login(), logout()
    ├── utils/
    │   ├── api.js                # Axios instance with auth header + 401 redirect
    │   └── helpers.js            # formatCurrency, formatDate, getStatusClass, ...
    ├── layouts/
    │   ├── PublicLayout.vue      # <AppNavbar /> + <slot /> + <AppFooter />
    │   ├── AuthLayout.vue        # Centered card with logo
    │   ├── RestaurantLayout.vue  # Blue-themed sidebar + topbar
    │   ├── SupplierLayout.vue    # Purple-themed sidebar + topbar
    │   └── AdminLayout.vue       # Rose-themed sidebar + topbar
    ├── components/
    │   ├── common/
    │   │   ├── AppNavbar.vue     # Sticky navbar with mobile hamburger
    │   │   └── AppFooter.vue     # Footer with links + social icons
    │   └── dashboard/
    │       └── MetricCard.vue    # KPI card: icon, value, label, trend%
    └── views/
        ├── public/
        │   ├── HomePage.vue      # Hero · Problem · Solution · Features · CTA
        │   ├── AboutPage.vue     # Story · Values · Team · Roadmap
        │   ├── FeaturesPage.vue  # Tabbed: Restaurant / Supplier / Future
        │   ├── PricingPage.vue   # Plans · Commission · FAQ accordion
        │   ├── ContactPage.vue   # Form + contact info
        │   ├── LoginPage.vue     # Email/password + demo buttons
        │   └── RegisterPage.vue  # Role selector + registration form
        ├── restaurant/
        │   ├── Dashboard.vue     # KPIs, spend chart, orders, suppliers, credit
        │   ├── Suppliers.vue     # Search grid + product modal
        │   ├── Orders.vue        # Tabbed status list + expandable detail
        │   ├── Payments.vue      # Payment history table + Pay Now
        │   ├── Credit.vue        # Per-supplier credit + full ledger
        │   └── Profile.vue       # Business info + notification prefs
        ├── supplier/
        │   ├── Dashboard.vue     # Revenue, pending orders, top customers
        │   ├── Products.vue      # Product grid + Add/Edit modal
        │   ├── Orders.vue        # Incoming orders with Accept/Decline
        │   ├── Customers.vue     # Restaurant relationship cards
        │   ├── Payments.vue      # Received payments ledger
        │   └── Analytics.vue     # Revenue charts + top customers table
        └── admin/
            ├── Dashboard.vue     # Platform KPIs + approvals + disputes
            ├── Users.vue         # Full user management table
            ├── Orders.vue        # All-platform order monitoring
            ├── Revenue.vue       # Commission + subscription MRR charts
            ├── Disputes.vue      # Open dispute cards + resolution workflow
            └── Subscriptions.vue # Plan breakdown + subscriber table
```

---

## 3. Routing & Layouts

Routes are nested under layout components so layouts render once and child routes swap in a `<RouterView />`:

```javascript
// Public pages — Navbar + Footer
{ path: '/', component: PublicLayout, children: [
  { path: '',        component: HomePage },
  { path: 'about',   component: AboutPage },
  { path: 'pricing', component: PricingPage },
  ...
]}

// Auth pages — centered card
{ path: '/', component: AuthLayout, children: [
  { path: 'login',    component: LoginPage },
  { path: 'register', component: RegisterPage },
]}

// Dashboard — layout handles sidebar; requiresAuth guard active
{ path: '/restaurant', component: RestaurantLayout,
  meta: { requiresAuth: true, role: 'restaurant' },
  children: [ ... ] }
```

### Route Guards

```javascript
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');           // Not logged in
  } else if (to.meta.role && user.role !== to.meta.role) {
    next(authStore.dashboardPath); // Wrong role → own dashboard
  } else {
    next();
  }
});
```

---

## 4. State Management

### Auth Store (`src/stores/auth.js`)

```javascript
import { useAuthStore } from '@/stores/auth';
const auth = useAuthStore();

// State
auth.user            // { id, name, email, role, status, ... }
auth.token           // JWT access token string
auth.loading         // Boolean — in-flight request
auth.isAuthenticated // Computed — true if token + user present
auth.userRole        // 'restaurant' | 'supplier' | 'admin'
auth.dashboardPath   // '/restaurant/dashboard' | ...

// Actions
await auth.login({ email, password })   // → { success, message }
await auth.register({ ...userData })    // → { success, message }
auth.logout()                           // Clears state + localStorage
```

Token is persisted to `localStorage` (`supplr_token`, `supplr_user`) and auto-injected into every Axios request header.

---

## 5. Design System

### Color Tokens (`tailwind.config.js`)

| Token         | Hex       | Usage                    |
|---------------|-----------|--------------------------|
| `dark.900`    | `#060b14` | Page background          |
| `dark.800`    | `#0a1628` | Card surfaces            |
| `dark.700`    | `#0f2040` | Hover states             |
| `dark.600`    | `#162b52` | Borders                  |
| `brand.600`   | `#2563eb` | Primary blue CTA         |
| `brand.500`   | `#3b82f6` | Hover blue               |
| `neon.blue`   | `#00d4ff` | Accent, neon glow        |
| `neon.purple` | `#7c3aed` | Supplier theme           |
| `neon.cyan`   | `#06b6d4` | Tags & accents           |

### Typography

| Font          | Role       | Weights       |
|---------------|------------|---------------|
| Syne          | Headings   | 400–800       |
| DM Sans       | Body text  | 300–600       |
| JetBrains Mono| Code/mono  | 400, 500      |

### Component Classes (`src/assets/main.css`)

```css
/* Cards */
.glass-card      /* Dark glass card with blur + border */
.neon-border     /* Cyan neon border + glow */
.metric-card     /* KPI widget with hover transition */

/* Buttons */
.btn-primary     /* Blue filled button with neon shadow */
.btn-secondary   /* Dark outline button */
.btn-ghost       /* Text-only hover button */

/* Forms */
.input-field     /* Dark themed input/select/textarea */

/* Navigation */
.sidebar-link    /* Dashboard nav item */
.sidebar-link.active  /* Active nav highlight */

/* Tags */
.tag             /* Base pill tag */
.tag-blue        /* Blue tinted tag */
.tag-cyan        /* Cyan tinted tag */

/* Typography */
.section-heading      /* Large marketing headings */
.section-subheading   /* Subtitle paragraphs */
.text-gradient        /* Blue→purple gradient text */
.neon-text            /* Neon glow text */
.bg-mesh              /* Radial gradient background */
```

### Animations

```css
animate-fade-in     /* Opacity 0→1, 0.5s */
animate-slide-up    /* Y+20px→0 + fade, 0.4s */
animate-float       /* Hover float, 6s loop */
animate-glow-pulse  /* Neon box-shadow pulse, 2s */

/* Delay utilities */
animate-delay-100 through animate-delay-500
```

---

## 6. Components Guide

### `MetricCard.vue`

```vue
<MetricCard
  :icon="DollarSign"
  icon-bg="bg-green-600/10"
  icon-color="text-green-400"
  value="₹4,82,000"
  label="Revenue (Month)"
  sub="vs last month"
  :trend="18"
/>
```

Props: `icon` (Lucide component), `iconBg`, `iconColor`, `value`, `label`, `sub`, `trend` (number — shows ↑↓ badge)

### `AppNavbar.vue`

Sticky with scroll detection. Transparent until scrolled, then `bg-dark-900/95 backdrop-blur`. Auto mobile hamburger menu. Links defined inline.

### Status Badges

```javascript
import { getStatusClass } from '@/utils/helpers';

// Returns a Tailwind class string for <span>
getStatusClass('delivered')  // bg-green-500/20 text-green-400 border-green-500/30
getStatusClass('pending')    // bg-yellow-500/20 text-yellow-400 ...
getStatusClass('overdue')    // bg-red-500/20 text-red-400 ...
```

---

## 7. Adding New Features

### Add a new public page

```bash
# 1. Create view
touch src/views/public/BlogPage.vue

# 2. Add to router (under PublicLayout children)
{ path: 'blog', component: () => import('@/views/public/BlogPage.vue') }

# 3. Add to navbar links in AppNavbar.vue
{ label: 'Blog', path: '/blog' }
```

### Add a new dashboard page (restaurant)

```bash
# 1. Create view
touch src/views/restaurant/Invoices.vue

# 2. Add child route in router (under /restaurant)
{ path: 'invoices', component: () => import('@/views/restaurant/Invoices.vue') }

# 3. Add to sidebar in RestaurantLayout.vue
{ label: 'Invoices', path: '/restaurant/invoices', icon: FileText }
```

### Add a new Pinia store

```javascript
// src/stores/orders.js
import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '@/utils/api';

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([]);
  const loading = ref(false);

  const fetchOrders = async (params = {}) => {
    loading.value = true;
    try {
      const { data } = await api.get('/orders', { params });
      orders.value = data.data;
    } finally {
      loading.value = false;
    }
  };

  return { orders, loading, fetchOrders };
});
```

---

## 8. Environment & Build

### Local `.env.local`

```env
VITE_API_BASE_URL=http://localhost:5000
```

Update `src/utils/api.js`:
```javascript
baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
```

### Production build

```bash
npm run build
# Output: dist/
# Deploy dist/ to Vercel, Netlify, or any static host
```

### Vite proxy (dev only)

```javascript
// vite.config.js
proxy: {
  '/api': { target: 'http://localhost:5000', changeOrigin: true }
}
```

This means in dev, `api.get('/orders')` hits `http://localhost:5000/api/orders`.
