<template>
  <div class="glass-card neon-border p-7 md:p-9 animate-slide-up">
    <div class="mb-7 text-center">
      <h1 class="font-display text-2xl font-bold text-white mb-2">Welcome back</h1>
      <p class="text-slate-400 text-sm">Sign in to your Supplr account</p>
    </div>

    <form class="space-y-4" @submit.prevent="handleLogin">
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Email Address</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="you@restaurant.com"
          class="input-field"
          required
        />
      </div>
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Password</label>
        <div class="relative">
          <input
            v-model="form.password"
            :type="showPass ? 'text' : 'password'"
            placeholder="••••••••"
            class="input-field pr-11"
            required
          />
          <button
            type="button"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
            @click="showPass = !showPass"
          >
            <Eye v-if="!showPass" class="w-5 h-5" />
            <EyeOff v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div v-if="error" class="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
        <AlertCircle class="w-4 h-4 shrink-0" />
        {{ error }}
      </div>

      <!-- Quick login buttons for demo -->
      <div class="grid grid-cols-3 gap-2">
        <button
          v-for="demo in demoLogins"
          :key="demo.label"
          type="button"
          class="py-2 px-3 rounded-lg bg-dark-700 hover:bg-dark-600 border border-dark-500 text-xs text-slate-300 hover:text-white transition-all text-center"
          @click="fillDemo(demo)"
        >
          {{ demo.label }}
        </button>
      </div>
      <p class="text-center text-slate-500 text-xs">↑ Click for demo access</p>

      <button
        type="submit"
        class="btn-primary w-full justify-center py-3.5"
        :disabled="authStore.loading"
      >
        <span v-if="!authStore.loading">Sign In <ArrowRight class="w-4 h-4" /></span>
        <span v-else class="flex items-center gap-2">
          <Loader2 class="w-4 h-4 animate-spin" /> Signing in...
        </span>
      </button>
    </form>

    <div class="mt-6 text-center">
      <p class="text-slate-400 text-sm">
        Don't have an account?
        <RouterLink to="/register" class="text-brand-400 hover:text-brand-300 font-medium ml-1">Sign up free</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

const form = ref({ email: '', password: '' });
const showPass = ref(false);
const error = ref('');

const demoLogins = [
  { label: '🍽️ Restaurant', email: 'restaurant@demo.com', password: 'demo1234', role: 'restaurant' },
  { label: '🚚 Supplier', email: 'supplier@demo.com', password: 'demo1234', role: 'supplier' },
  { label: '⚙️ Admin', email: 'admin@demo.com', password: 'demo1234', role: 'admin' },
];

const fillDemo = (demo) => {
  form.value.email = demo.email;
  form.value.password = demo.password;
};

const handleLogin = async () => {
  error.value = '';
  const result = await authStore.login(form.value);
  if (result.success) {
    const paths = {
      restaurant: '/restaurant/dashboard',
      supplier: '/supplier/dashboard',
      admin: '/admin/dashboard',
    };
    router.push(paths[authStore.user?.role] || '/');
  } else {
    // Demo mode: simulate login without backend
    const demo = demoLogins.find((d) => d.email === form.value.email);
    if (demo && form.value.password === 'demo1234') {
      authStore.$patch({
        user: { id: 1, name: `Demo ${demo.label}`, email: demo.email, role: demo.role },
        token: 'demo-token',
      });
      localStorage.setItem('supplr_user', JSON.stringify({ id: 1, name: `Demo ${demo.label}`, email: demo.email, role: demo.role }));
      localStorage.setItem('supplr_token', 'demo-token');
      const paths = { restaurant: '/restaurant/dashboard', supplier: '/supplier/dashboard', admin: '/admin/dashboard' };
      router.push(paths[demo.role]);
    } else {
      error.value = result.message || 'Invalid credentials. Try the demo buttons above.';
    }
  }
};
</script>
