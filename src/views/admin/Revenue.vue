<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Revenue Reports</h1>
      <p class="text-slate-400 text-sm mt-1">Platform revenue, commissions, and subscription analytics</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in revenueCards" :key="card.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-0.5" :class="card.color">{{ card.value }}</div>
        <div class="text-slate-400 text-sm">{{ card.label }}</div>
        <div class="text-green-400 text-xs mt-1 flex items-center gap-1">
          <TrendingUp class="w-3 h-3" /> {{ card.trend }}
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Monthly Revenue</h3>
        <div class="flex items-end gap-2 h-40">
          <div v-for="(bar, i) in monthlyRevenue" :key="bar.month" class="flex-1 flex flex-col items-center gap-1 group">
            <span class="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">₹{{ bar.total }}k</span>
            <div class="w-full flex flex-col justify-end" :style="{ height: `${(bar.total / maxMonthly) * 100}%` }">
              <div class="w-full rounded-t-sm bg-purple-500/60" :style="{ height: `${(bar.sub / bar.total) * 100}%` }" />
              <div class="w-full rounded-none bg-rose-500" :style="{ height: `${(bar.commission / bar.total) * 100}%` }" />
            </div>
            <span class="text-xs text-slate-500">{{ bar.month }}</span>
          </div>
        </div>
        <div class="flex gap-4 mt-4 text-xs">
          <div class="flex items-center gap-1.5"><div class="w-3 h-3 rounded-sm bg-rose-500" /> Commission</div>
          <div class="flex items-center gap-1.5"><div class="w-3 h-3 rounded-sm bg-purple-500/60" /> Subscriptions</div>
        </div>
      </div>

      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Revenue Breakdown</h3>
        <div class="space-y-4">
          <div v-for="stream in revenueStreams" :key="stream.name">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm text-slate-300">{{ stream.name }}</span>
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-500">{{ stream.pct }}%</span>
                <span class="text-sm font-semibold text-white">{{ stream.amount }}</span>
              </div>
            </div>
            <div class="h-2 bg-dark-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-700" :class="stream.color" :style="{ width: `${stream.pct}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Top revenue generating users -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Top Revenue Contributors</h3>
        <button class="btn-secondary text-xs py-1.5 px-3"><Download class="w-3.5 h-3.5" /> Export CSV</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-slate-400 border-b border-dark-600/40">
              <th class="text-left pb-3 font-medium">User</th>
              <th class="text-left pb-3 font-medium hidden md:table-cell">Type</th>
              <th class="text-right pb-3 font-medium">GMV</th>
              <th class="text-right pb-3 font-medium">Commission</th>
              <th class="text-right pb-3 font-medium hidden sm:table-cell">Plan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in topUsers" :key="user.name" class="border-t border-dark-600/20 hover:bg-dark-700/20 transition-colors">
              <td class="py-3">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-lg bg-brand-600/30 flex items-center justify-center text-xs font-bold text-brand-300">{{ user.initials }}</div>
                  <span class="text-white">{{ user.name }}</span>
                </div>
              </td>
              <td class="py-3 hidden md:table-cell">
                <span class="tag text-xs capitalize" :class="user.type === 'supplier' ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'bg-brand-600/20 text-brand-300 border border-brand-500/30'">{{ user.type }}</span>
              </td>
              <td class="py-3 text-right font-semibold text-white">{{ user.gmv }}</td>
              <td class="py-3 text-right text-green-400 font-medium">{{ user.commission }}</td>
              <td class="py-3 text-right hidden sm:table-cell">
                <span class="tag text-xs bg-dark-700 text-slate-300 border border-dark-500">{{ user.plan }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { TrendingUp, Download } from 'lucide-vue-next';

const revenueCards = [
  { value: '₹2,40,000', label: 'Total Revenue (Month)', color: 'text-green-400', trend: '+22% vs last month' },
  { value: '₹1,48,000', label: 'Commission Earned', color: 'text-rose-300', trend: '+18%' },
  { value: '₹92,000', label: 'Subscription Revenue', color: 'text-purple-300', trend: '+28%' },
  { value: '₹16.2L', label: 'Total GMV (Month)', color: 'text-white', trend: '+21%' },
];

const monthlyRevenue = [
  { month: 'Dec', total: 48, commission: 28, sub: 20 },
  { month: 'Jan', total: 82, commission: 50, sub: 32 },
  { month: 'Feb', total: 95, commission: 58, sub: 37 },
  { month: 'Mar', total: 142, commission: 88, sub: 54 },
  { month: 'Apr', total: 188, commission: 116, sub: 72 },
  { month: 'May', total: 240, commission: 148, sub: 92 },
];
const maxMonthly = computed(() => Math.max(...monthlyRevenue.map((d) => d.total)));

const revenueStreams = [
  { name: 'Transaction Commission (1.5%)', amount: '₹1,48,000', pct: 62, color: 'bg-rose-500' },
  { name: 'Professional Subscriptions', amount: '₹74,800', pct: 31, color: 'bg-purple-500' },
  { name: 'Enterprise Subscriptions', amount: '₹17,200', pct: 7, color: 'bg-brand-500' },
];

const topUsers = [
  { name: 'Aqua Fresh Distributors', initials: 'AQ', type: 'supplier', gmv: '₹4,82,000', commission: '₹7,230', plan: 'Pro' },
  { name: 'Kerala Seafood Co.', initials: 'KS', type: 'supplier', gmv: '₹3,96,000', commission: '₹5,940', plan: 'Pro' },
  { name: 'Kochi Cloud Kitchen', initials: 'KC', type: 'restaurant', gmv: '₹2,40,000', commission: '₹3,600', plan: 'Pro' },
  { name: 'Sea View Hotel', initials: 'SV', type: 'restaurant', gmv: '₹1,85,000', commission: '₹2,775', plan: 'Enterprise' },
  { name: 'Grand Kitchen Group', initials: 'GK', type: 'restaurant', gmv: '₹1,62,000', commission: '₹2,430', plan: 'Pro' },
];
</script>
