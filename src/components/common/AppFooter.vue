<template>
  <footer class="bg-dark-900 border-t border-dark-600/50 pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <!-- Brand -->
        <div class="col-span-2 lg:col-span-2">
          <RouterLink to="/" class="flex items-center gap-2.5 mb-4 group w-fit">
            <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-neon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white" fill-opacity="0.3" />
              </svg>
            </div>
            <span class="font-display font-bold text-xl text-white">supplr</span>
          </RouterLink>
          <p class="text-slate-400 text-sm leading-relaxed max-w-xs mb-5">
            B2B procurement platform connecting restaurants and distributors through digital ordering, payments, and credit tracking.
          </p>
          <div class="flex items-center gap-3">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 rounded-lg bg-dark-700 border border-dark-500 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-500 transition-all"
              :aria-label="social.label"
            >
              <component :is="social.icon" class="w-4 h-4" />
            </a>
          </div>
        </div>

        <!-- Product links -->
        <div v-for="group in linkGroups" :key="group.title">
          <h4 class="font-semibold text-white text-sm mb-4 uppercase tracking-wider">{{ group.title }}</h4>
          <ul class="space-y-2.5">
            <li v-for="link in group.links" :key="link.label">
              <RouterLink
                :to="link.path"
                class="text-slate-400 hover:text-white text-sm transition-colors"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-dark-600/50">
        <p class="text-slate-500 text-sm">
          © {{ new Date().getFullYear() }} Supplr Technologies. All rights reserved.
        </p>
        <div class="flex items-center gap-4 text-sm text-slate-500">
          <RouterLink to="/privacy" class="hover:text-white transition-colors">Privacy</RouterLink>
          <RouterLink to="/terms" class="hover:text-white transition-colors">Terms</RouterLink>
          <RouterLink to="/cookies" class="hover:text-white transition-colors">Cookies</RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { Twitter, Linkedin, Instagram, Facebook } from 'lucide-vue-next';

const socials = [
  { label: 'Twitter', href: '#', icon: Twitter },
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'Facebook', href: '#', icon: Facebook },
];

const linkGroups = [
  {
    title: 'Product',
    links: [
      { label: 'Features', path: '/features' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'For Restaurants', path: '/features#restaurants' },
      { label: 'For Suppliers', path: '/features#suppliers' },
      { label: 'Integrations', path: '/features#integrations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', path: '/about' },
      { label: 'Blog', path: '/blog' },
      { label: 'Careers', path: '/careers' },
      { label: 'Contact', path: '/contact' },
      { label: 'Press', path: '/press' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', path: '/help' },
      { label: 'Documentation', path: '/docs' },
      { label: 'API Reference', path: '/api-docs' },
      { label: 'Status', path: '/status' },
    ],
  },
];
</script>
