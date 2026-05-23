<template>
  <div class="space-y-6 max-w-3xl">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Profile Settings</h1>
      <p class="text-slate-400 text-sm mt-1">Manage your restaurant account and preferences</p>
    </div>

    <!-- Avatar + name -->
    <div class="glass-card p-6 flex flex-col sm:flex-row sm:items-center gap-5">
      <div class="relative w-fit">
        <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-display text-2xl font-bold">
          {{ initials }}
        </div>
        <button class="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center hover:bg-brand-500 transition-colors">
          <Camera class="w-3.5 h-3.5 text-white" />
        </button>
      </div>
      <div>
        <div class="font-display text-xl font-bold text-white">{{ authStore.user?.name || 'Demo Restaurant' }}</div>
        <div class="text-slate-400 text-sm">{{ authStore.user?.email || 'restaurant@demo.com' }}</div>
        <div class="flex items-center gap-2 mt-1.5">
          <span class="tag-blue text-xs">Restaurant</span>
          <span class="tag text-xs bg-green-500/10 text-green-400 border border-green-500/20">Active</span>
        </div>
      </div>
    </div>

    <!-- Business info -->
    <div class="glass-card p-6">
      <h3 class="font-semibold text-white mb-5 flex items-center gap-2">
        <Building2 class="w-4 h-4 text-brand-400" /> Business Information
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">Restaurant Name</label>
          <input v-model="profile.businessName" type="text" class="input-field" />
        </div>
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">Business Type</label>
          <select v-model="profile.businessType" class="input-field">
            <option>Restaurant</option>
            <option>Hotel</option>
            <option>Cafe</option>
            <option>Cloud Kitchen</option>
            <option>Catering</option>
          </select>
        </div>
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">GSTIN</label>
          <input v-model="profile.gstin" type="text" placeholder="29AABCU9603R1ZX" class="input-field" />
        </div>
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">FSSAI License</label>
          <input v-model="profile.fssai" type="text" placeholder="12345678901234" class="input-field" />
        </div>
        <div class="sm:col-span-2">
          <label class="block text-slate-400 text-xs mb-1.5">Address</label>
          <textarea v-model="profile.address" rows="2" class="input-field resize-none" placeholder="Full business address" />
        </div>
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">City</label>
          <input v-model="profile.city" type="text" class="input-field" />
        </div>
        <div>
          <label class="block text-slate-400 text-xs mb-1.5">Phone</label>
          <input v-model="profile.phone" type="tel" class="input-field" />
        </div>
      </div>
    </div>

    <!-- Notification prefs -->
    <div class="glass-card p-6">
      <h3 class="font-semibold text-white mb-5 flex items-center gap-2">
        <Bell class="w-4 h-4 text-brand-400" /> Notification Preferences
      </h3>
      <div class="space-y-4">
        <div v-for="pref in notificationPrefs" :key="pref.key" class="flex items-center justify-between">
          <div>
            <div class="text-white text-sm font-medium">{{ pref.label }}</div>
            <div class="text-slate-400 text-xs">{{ pref.desc }}</div>
          </div>
          <button
            class="relative w-11 h-6 rounded-full transition-colors"
            :class="pref.enabled ? 'bg-brand-600' : 'bg-dark-600'"
            @click="pref.enabled = !pref.enabled"
          >
            <span class="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform" :class="pref.enabled ? 'translate-x-5' : 'translate-x-0.5'" />
          </button>
        </div>
      </div>
    </div>

    <!-- Save button -->
    <div class="flex gap-3">
      <button class="btn-primary" @click="saved = true">
        <Save class="w-4 h-4" /> Save Changes
      </button>
      <Transition>
        <span v-if="saved" class="flex items-center gap-1.5 text-green-400 text-sm">
          <CheckCircle2 class="w-4 h-4" /> Saved successfully
        </span>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { reactive } from 'vue';
import { Camera, Building2, Bell, Save, CheckCircle2 } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { getInitials } from '@/utils/helpers';

const authStore = useAuthStore();
const initials = computed(() => getInitials(authStore.user?.name || 'R'));
const saved = ref(false);

const profile = reactive({
  businessName: 'The Grand Kitchen',
  businessType: 'Restaurant',
  gstin: '32ABCDE1234F1Z5',
  fssai: '11223344556677',
  address: '42, Marine Drive, Ernakulam',
  city: 'Kochi',
  phone: '+91 98765 43210',
});

const notificationPrefs = reactive([
  { key: 'order_updates', label: 'Order Updates', desc: 'Get notified when order status changes', enabled: true },
  { key: 'payment_due', label: 'Payment Reminders', desc: 'Alerts before credit due dates', enabled: true },
  { key: 'new_suppliers', label: 'New Suppliers', desc: 'Discover new suppliers in your area', enabled: false },
  { key: 'price_changes', label: 'Price Changes', desc: 'Alerts when supplier prices change', enabled: true },
  { key: 'promotions', label: 'Promotions', desc: 'Special offers and deals from suppliers', enabled: false },
]);
</script>
