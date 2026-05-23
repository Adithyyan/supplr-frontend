<template>
  <div class="glass-card neon-border p-7 md:p-9 animate-slide-up">
    <div class="mb-7 text-center">
      <h1 class="font-display text-2xl font-bold text-white mb-2">Create your account</h1>
      <p class="text-slate-400 text-sm">Join Supplr and simplify procurement</p>
    </div>

    <!-- Role selector -->
    <div class="grid grid-cols-2 gap-3 mb-6">
      <button
        v-for="role in roles"
        :key="role.value"
        type="button"
        class="p-4 rounded-xl border-2 transition-all text-left"
        :class="form.role === role.value
          ? 'border-brand-500 bg-brand-600/15 text-white'
          : 'border-dark-500 bg-dark-800 text-slate-400 hover:border-dark-400'"
        @click="form.role = role.value"
      >
        <div class="text-xl mb-1">{{ role.emoji }}</div>
        <div class="font-semibold text-sm">{{ role.label }}</div>
        <div class="text-xs opacity-70 mt-0.5">{{ role.desc }}</div>
      </button>
    </div>

    <form class="space-y-4" @submit.prevent="handleRegister">
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-slate-300 text-sm font-medium mb-2">First Name</label>
          <input v-model="form.firstName" type="text" placeholder="John" class="input-field" required />
        </div>
        <div>
          <label class="block text-slate-300 text-sm font-medium mb-2">Last Name</label>
          <input v-model="form.lastName" type="text" placeholder="Doe" class="input-field" required />
        </div>
      </div>
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Business Name</label>
        <input v-model="form.businessName" type="text" placeholder="My Restaurant / Supplier Co." class="input-field" required />
      </div>
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Email Address</label>
        <input v-model="form.email" type="email" placeholder="you@business.com" class="input-field" required />
      </div>
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Phone Number</label>
        <input v-model="form.phone" type="tel" placeholder="+91 98765 43210" class="input-field" required />
      </div>
      <div>
        <label class="block text-slate-300 text-sm font-medium mb-2">Password</label>
        <div class="relative">
          <input
            v-model="form.password"
            :type="showPass ? 'text' : 'password'"
            placeholder="Min. 8 characters"
            class="input-field pr-11"
            required
            minlength="8"
          />
          <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors" @click="showPass = !showPass">
            <Eye v-if="!showPass" class="w-5 h-5" />
            <EyeOff v-else class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div v-if="error" class="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
        <AlertCircle class="w-4 h-4 shrink-0" />
        {{ error }}
      </div>

      <button type="submit" class="btn-primary w-full justify-center py-3.5" :disabled="authStore.loading">
        <span v-if="!authStore.loading">Create Account <ArrowRight class="w-4 h-4" /></span>
        <span v-else class="flex items-center gap-2"><Loader2 class="w-4 h-4 animate-spin" /> Creating account...</span>
      </button>

      <p class="text-slate-500 text-xs text-center">
        By signing up, you agree to our <a href="#" class="text-brand-400 hover:underline">Terms of Service</a> and <a href="#" class="text-brand-400 hover:underline">Privacy Policy</a>.
      </p>
    </form>

    <div class="mt-6 text-center">
      <p class="text-slate-400 text-sm">
        Already have an account?
        <RouterLink to="/login" class="text-brand-400 hover:text-brand-300 font-medium ml-1">Sign in</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
const router = useRouter();

const form = ref({ firstName: '', lastName: '', businessName: '', email: '', phone: '', password: '', role: 'restaurant' });
const showPass = ref(false);
const error = ref('');

const roles = [
  { value: 'restaurant', label: 'Restaurant / Hotel', emoji: '🍽️', desc: 'I buy from suppliers' },
  { value: 'supplier', label: 'Distributor / Supplier', emoji: '🚚', desc: 'I sell to restaurants' },
];

const handleRegister = async () => {
  error.value = '';
  const payload = {
    name: `${form.value.firstName} ${form.value.lastName}`,
    email: form.value.email,
    password: form.value.password,
    phone: form.value.phone,
    businessName: form.value.businessName,
    role: form.value.role,
  };
  const result = await authStore.register(payload);
  if (result.success) {
    const paths = { restaurant: '/restaurant/dashboard', supplier: '/supplier/dashboard' };
    router.push(paths[form.value.role] || '/');
  } else {
    error.value = result.message;
  }
};
</script>
