import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

import PublicLayout from '@/layouts/PublicLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';

const routes = [
  // Public pages under PublicLayout
  {
    path: '/',
    component: PublicLayout,
    children: [
      { path: '', component: () => import('@/views/public/HomePage.vue'), meta: { title: 'Supplr — Procurement Made Simple' } },
      { path: 'about', component: () => import('@/views/public/AboutPage.vue'), meta: { title: 'About — Supplr' } },
      { path: 'features', component: () => import('@/views/public/FeaturesPage.vue'), meta: { title: 'Features — Supplr' } },
      { path: 'pricing', component: () => import('@/views/public/PricingPage.vue'), meta: { title: 'Pricing — Supplr' } },
      { path: 'contact', component: () => import('@/views/public/ContactPage.vue'), meta: { title: 'Contact — Supplr' } },
    ],
  },
  // Auth pages
  {
    path: '/',
    component: AuthLayout,
    children: [
      { path: 'login', component: () => import('@/views/public/LoginPage.vue'), meta: { title: 'Login — Supplr' } },
      { path: 'register', component: () => import('@/views/public/RegisterPage.vue'), meta: { title: 'Register — Supplr' } },
    ],
  },
  // Restaurant dashboard
  {
    path: '/restaurant',
    component: () => import('@/layouts/RestaurantLayout.vue'),
    meta: { requiresAuth: true, role: 'restaurant' },
    children: [
      { path: '', redirect: '/restaurant/dashboard' },
      { path: 'dashboard', component: () => import('@/views/restaurant/Dashboard.vue') },
      { path: 'suppliers', component: () => import('@/views/restaurant/Suppliers.vue') },
      { path: 'orders', component: () => import('@/views/restaurant/Orders.vue') },
      { path: 'payments', component: () => import('@/views/restaurant/Payments.vue') },
      { path: 'credit', component: () => import('@/views/restaurant/Credit.vue') },
      { path: 'profile', component: () => import('@/views/restaurant/Profile.vue') },
    ],
  },
  // Supplier dashboard
  {
    path: '/supplier',
    component: () => import('@/layouts/SupplierLayout.vue'),
    meta: { requiresAuth: true, role: 'supplier' },
    children: [
      { path: '', redirect: '/supplier/dashboard' },
      { path: 'dashboard', component: () => import('@/views/supplier/Dashboard.vue') },
      { path: 'products', component: () => import('@/views/supplier/Products.vue') },
      { path: 'orders', component: () => import('@/views/supplier/Orders.vue') },
      { path: 'customers', component: () => import('@/views/supplier/Customers.vue') },
      { path: 'payments', component: () => import('@/views/supplier/Payments.vue') },
      { path: 'analytics', component: () => import('@/views/supplier/Analytics.vue') },
    ],
  },
  // Admin dashboard
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'users', component: () => import('@/views/admin/Users.vue') },
      { path: 'orders', component: () => import('@/views/admin/Orders.vue') },
      { path: 'revenue', component: () => import('@/views/admin/Revenue.vue') },
      { path: 'disputes', component: () => import('@/views/admin/Disputes.vue') },
      { path: 'subscriptions', component: () => import('@/views/admin/Subscriptions.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

router.beforeEach((to, from, next) => {
  document.title = to.meta?.title || 'Supplr';
  const authStore = useAuthStore();
  if (to.meta?.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
    return;
  }
  if (to.meta?.role && authStore.user?.role !== to.meta.role && authStore.isAuthenticated) {
    const paths = { admin: '/admin/dashboard', supplier: '/supplier/dashboard', restaurant: '/restaurant/dashboard' };
    next(paths[authStore.user?.role] || '/login');
    return;
  }
  next();
});

export default router;
