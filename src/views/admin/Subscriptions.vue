<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Subscriptions</h1>
      <p class="text-slate-400 text-sm mt-1">Manage platform subscription plans and billing</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="s in stats" :key="s.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-0.5" :class="s.color">{{ s.value }}</div>
        <div class="text-slate-400 text-sm">{{ s.label }}</div>
        <div class="text-green-400 text-xs mt-1 flex items-center gap-1">
          <TrendingUp class="w-3 h-3" /> {{ s.trend }}
        </div>
      </div>
    </div>

    <!-- Plan breakdown -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div v-for="plan in planStats" :key="plan.name" class="glass-card p-6 text-center">
        <div :class="`w-12 h-12 rounded-2xl ${plan.bg} flex items-center justify-center mx-auto mb-4`">
          <component :is="plan.icon" class="w-6 h-6" :class="plan.color" />
        </div>
        <div class="font-display text-3xl font-bold text-white mb-1">{{ plan.count }}</div>
        <div class="text-white font-semibold mb-0.5">{{ plan.name }}</div>
        <div class="text-slate-400 text-sm mb-3">{{ plan.revenue }}/mo recurring</div>
        <div class="h-1.5 bg-dark-700 rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-700" :class="plan.barColor" :style="{ width: `${plan.pct}%` }" />
        </div>
        <div class="text-slate-500 text-xs mt-1">{{ plan.pct }}% of all subscribers</div>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search subscribers..." class="input-field pl-10" />
      </div>
      <select v-model="planFilter" class="input-field sm:w-40">
        <option value="">All Plans</option>
        <option value="starter">Starter</option>
        <option value="professional">Professional</option>
        <option value="enterprise">Enterprise</option>
      </select>
      <select v-model="statusFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="trial">Trial</option>
        <option value="cancelled">Cancelled</option>
        <option value="expired">Expired</option>
      </select>
    </div>

    <!-- Subscriptions table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-dark-600/50 bg-dark-800/50">
              <th class="text-left px-5 py-4 text-slate-400 font-medium">User</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden md:table-cell">Role</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Plan</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden sm:table-cell">Started</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden lg:table-cell">Expires</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Status</th>
              <th class="text-right px-5 py-4 text-slate-400 font-medium hidden md:table-cell">MRR</th>
              <th class="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="sub in filteredSubs"
              :key="sub.id"
              class="border-b border-dark-600/20 hover:bg-dark-700/20 transition-colors"
            >
              <td class="px-5 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600/50 to-purple-600/50 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {{ sub.initials }}
                  </div>
                  <div>
                    <div class="font-medium text-white">{{ sub.name }}</div>
                    <div class="text-slate-500 text-xs">{{ sub.email }}</div>
                  </div>
                </div>
              </td>
              <td class="px-5 py-4 hidden md:table-cell">
                <span
                  class="tag text-xs capitalize"
                  :class="sub.role === 'supplier'
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                    : 'bg-brand-600/20 text-brand-300 border border-brand-500/30'"
                >{{ sub.role }}</span>
              </td>
              <td class="px-5 py-4">
                <span class="tag text-xs capitalize" :class="planClass(sub.plan)">{{ sub.plan }}</span>
              </td>
              <td class="px-5 py-4 text-slate-300 text-xs hidden sm:table-cell">{{ sub.started }}</td>
              <td class="px-5 py-4 text-slate-300 text-xs hidden lg:table-cell">{{ sub.expires }}</td>
              <td class="px-5 py-4">
                <span class="text-xs px-2.5 py-1 rounded-full border" :class="statusClass(sub.status)">{{ sub.status }}</span>
              </td>
              <td class="px-5 py-4 text-right font-semibold text-white hidden md:table-cell">{{ sub.mrr }}</td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-1.5 justify-end">
                  <button class="py-1 px-2.5 rounded-lg bg-brand-600/20 text-brand-300 border border-brand-500/30 text-xs hover:bg-brand-600/30 transition-colors">
                    Edit
                  </button>
                  <button
                    v-if="sub.status === 'active'"
                    class="py-1 px-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-xs hover:bg-red-500/20 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination placeholder -->
      <div class="px-5 py-4 border-t border-dark-600/40 flex items-center justify-between text-sm text-slate-400">
        <span>Showing {{ filteredSubs.length }} of {{ subscriptions.length }} subscriptions</span>
        <div class="flex items-center gap-1">
          <button class="px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors disabled:opacity-40">←</button>
          <span class="px-3 py-1.5 bg-brand-600 text-white rounded-lg text-xs">1</span>
          <button class="px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors">→</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search, TrendingUp, Zap, Building2, Crown } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const search = ref('');
const planFilter = ref('');
const statusFilter = ref('');

const stats = [
  { value: '186', label: 'Total Subscribers', color: 'text-white', trend: '+8 this month' },
  { value: '142', label: 'Professional', color: 'text-brand-300', trend: '+6 this month' },
  { value: '18', label: 'Enterprise', color: 'text-purple-300', trend: '+2 this month' },
  { value: '₹92,000', label: 'MRR', color: 'text-green-400', trend: '+₹12,000' },
];

const planStats = [
  { name: 'Starter', count: 26, revenue: '₹0', pct: 14, icon: Zap, bg: 'bg-slate-600/20', color: 'text-slate-300', barColor: 'bg-slate-500' },
  { name: 'Professional', count: 142, revenue: '₹2,83,858', pct: 76, icon: Building2, bg: 'bg-brand-600/20', color: 'text-brand-400', barColor: 'bg-brand-500' },
  { name: 'Enterprise', count: 18, revenue: '₹1,43,982', pct: 10, icon: Crown, bg: 'bg-purple-600/20', color: 'text-purple-400', barColor: 'bg-purple-500' },
];

const planClass = (plan) => ({
  starter: 'bg-slate-700 text-slate-300 border border-slate-600',
  professional: 'bg-brand-600/20 text-brand-300 border border-brand-500/30',
  enterprise: 'bg-purple-600/20 text-purple-300 border border-purple-500/30',
}[plan] || '');

const statusClass = (s) => ({
  active: 'bg-green-500/10 text-green-400 border border-green-500/20',
  trial: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border border-red-500/20',
  expired: 'bg-slate-700 text-slate-400 border border-slate-600',
}[s] || '');

const subscriptions = [
  { id: 1, name: 'Aqua Fresh Distributors', initials: 'AQ', email: 'aquafresh@demo.com', role: 'supplier', plan: 'enterprise', started: '1 Jan 2026', expires: '31 Dec 2026', status: 'active', mrr: '₹7,999' },
  { id: 2, name: 'Sea View Hotel', initials: 'SV', email: 'seaview@demo.com', role: 'restaurant', plan: 'enterprise', started: '15 Feb 2026', expires: '14 Feb 2027', status: 'active', mrr: '₹7,999' },
  { id: 3, name: 'Kerala Seafood Co.', initials: 'KS', email: 'ksco@demo.com', role: 'supplier', plan: 'professional', started: '5 Jan 2026', expires: '4 Jan 2027', status: 'active', mrr: '₹1,999' },
  { id: 4, name: 'The Grand Kitchen', initials: 'GK', email: 'grandkitchen@demo.com', role: 'restaurant', plan: 'professional', started: '12 Jan 2026', expires: '11 Jan 2027', status: 'active', mrr: '₹1,999' },
  { id: 5, name: 'Kochi Cloud Kitchen', initials: 'KC', email: 'cloudkitchen@demo.com', role: 'restaurant', plan: 'professional', started: '20 Mar 2026', expires: '19 Mar 2027', status: 'trial', mrr: '₹1,999' },
  { id: 6, name: 'Spice Garden Restaurant', initials: 'SG', email: 'spicegarden@demo.com', role: 'restaurant', plan: 'starter', started: '23 May 2026', expires: '—', status: 'active', mrr: '₹0' },
  { id: 7, name: 'Old Harbour Cafe', initials: 'OH', email: 'oldharbour@demo.com', role: 'restaurant', plan: 'professional', started: '1 Nov 2025', expires: '31 Oct 2026', status: 'cancelled', mrr: '₹0' },
];

const filteredSubs = computed(() => {
  let list = [...subscriptions];
  if (planFilter.value) list = list.filter((s) => s.plan === planFilter.value);
  if (statusFilter.value) list = list.filter((s) => s.status === statusFilter.value);
  if (search.value) {
    const q = search.value.toLowerCase();
    list = list.filter((s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
  }
  return list;
});
</script>
