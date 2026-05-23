<template>
  <div class="min-h-screen bg-dark-900 flex">
    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-40 flex flex-col bg-dark-800/95 backdrop-blur-xl border-r border-dark-600/50 transition-all duration-300"
      :class="sidebarOpen ? 'w-64' : 'w-0 md:w-16 overflow-hidden'"
    >
      <!-- Logo -->
      <div class="flex items-center gap-3 px-4 h-16 border-b border-dark-600/50 shrink-0">
        <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-neon shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white" fill-opacity="0.3" />
          </svg>
        </div>
        <span v-if="sidebarOpen" class="font-display font-bold text-lg text-white whitespace-nowrap">supplr</span>
      </div>

      <!-- User info -->
      <div v-if="sidebarOpen" class="px-4 py-4 border-b border-dark-600/50">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-brand-600/30 border border-brand-500/40 flex items-center justify-center text-brand-300 font-bold text-sm shrink-0">
            {{ initials }}
          </div>
          <div class="min-w-0">
            <p class="text-white text-sm font-semibold truncate">{{ authStore.user?.name || 'Restaurant' }}</p>
            <span class="tag-blue text-[10px] py-0.5 px-2">Restaurant</span>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="sidebar-link"
          :class="{ active: $route.path === item.path }"
          :title="!sidebarOpen ? item.label : ''"
        >
          <component :is="item.icon" class="w-5 h-5 shrink-0" />
          <span v-if="sidebarOpen" class="whitespace-nowrap">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- Logout -->
      <div class="px-3 py-4 border-t border-dark-600/50">
        <button
          class="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
          @click="handleLogout"
        >
          <LogOut class="w-5 h-5 shrink-0" />
          <span v-if="sidebarOpen">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <div
      class="flex-1 flex flex-col transition-all duration-300"
      :class="sidebarOpen ? 'md:ml-64' : 'md:ml-16'"
    >
      <!-- Topbar -->
      <header class="sticky top-0 z-30 h-16 bg-dark-800/95 backdrop-blur-xl border-b border-dark-600/50 flex items-center justify-between px-4 md:px-6">
        <button
          class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-dark-700 transition-colors"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Menu class="w-5 h-5" />
        </button>

        <div class="flex items-center gap-3">
          <button class="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-dark-700 transition-colors">
            <Bell class="w-5 h-5" />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
          </button>
          <div class="w-8 h-8 rounded-full bg-brand-600/30 border border-brand-500/40 flex items-center justify-center text-brand-300 font-bold text-sm">
            {{ initials }}
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 md:p-6 overflow-auto">
        <RouterView />
      </main>
    </div>

    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="md:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
      @click="sidebarOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import {
  LayoutDashboard, Search, ShoppingCart, CreditCard, Wallet, Clock, User, Menu, Bell, LogOut,
} from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { getInitials } from '@/utils/helpers';

const authStore = useAuthStore();
const router = useRouter();
const sidebarOpen = ref(window.innerWidth >= 768);

const initials = computed(() => getInitials(authStore.user?.name || 'R'));

const navItems = [
  { label: 'Dashboard', path: '/restaurant/dashboard', icon: LayoutDashboard },
  { label: 'Find Suppliers', path: '/restaurant/suppliers', icon: Search },
  { label: 'Orders', path: '/restaurant/orders', icon: ShoppingCart },
  { label: 'Payments', path: '/restaurant/payments', icon: CreditCard },
  { label: 'Credit Ledger', path: '/restaurant/credit', icon: Wallet },
  { label: 'Profile', path: '/restaurant/profile', icon: User },
];

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
