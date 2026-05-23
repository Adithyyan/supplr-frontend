<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-dark-900/95 backdrop-blur-xl border-b border-dark-600/50 shadow-glass' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-neon group-hover:shadow-neon-lg transition-shadow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white" fill-opacity="0.3" />
            </svg>
          </div>
          <span class="font-display font-bold text-xl text-white tracking-tight">supplr</span>
        </RouterLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="btn-ghost text-sm"
            :class="$route.path === link.path ? 'text-white bg-dark-700' : ''"
          >
            {{ link.label }}
          </RouterLink>
        </div>

        <!-- CTA Buttons -->
        <div class="hidden md:flex items-center gap-3">
          <RouterLink to="/login" class="btn-ghost text-sm">Login</RouterLink>
          <RouterLink to="/register" class="btn-primary text-sm py-2.5 px-5">
            Get Started
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <!-- Mobile menu toggle -->
        <button
          class="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-dark-700 transition-colors"
          @click="mobileOpen = !mobileOpen"
        >
          <Menu v-if="!mobileOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="md:hidden bg-dark-900/98 backdrop-blur-xl border-b border-dark-600/50"
      >
        <div class="px-4 py-4 space-y-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="block px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-dark-700 transition-colors font-medium"
            @click="mobileOpen = false"
          >
            {{ link.label }}
          </RouterLink>
          <div class="pt-3 flex flex-col gap-2 border-t border-dark-600">
            <RouterLink to="/login" class="btn-secondary text-sm justify-center" @click="mobileOpen = false">
              Login
            </RouterLink>
            <RouterLink to="/register" class="btn-primary text-sm justify-center" @click="mobileOpen = false">
              Get Started <ArrowRight class="w-4 h-4" />
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { Menu, X, ArrowRight } from 'lucide-vue-next';

const scrolled = ref(false);
const mobileOpen = ref(false);

const navLinks = [
  { label: 'Features', path: '/features' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>
