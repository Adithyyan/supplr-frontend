<template>
  <div class="min-h-screen bg-dark-900 bg-mesh flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Decorative blobs -->
    <div class="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
    <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />

    <div class="w-full max-w-md relative z-10">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-2.5 justify-center mb-8 group w-fit mx-auto">
        <div class="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-neon group-hover:shadow-neon-lg transition-shadow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="white" fill-opacity="0.3" />
          </svg>
        </div>
        <span class="font-display font-bold text-2xl text-white tracking-tight">supplr</span>
      </RouterLink>

      <slot />
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>
