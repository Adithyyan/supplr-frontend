<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Admin Dashboard</h1>
      <p class="text-slate-400 text-sm mt-1">Platform overview and operations centre</p>
    </div>

    <!-- Platform metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="metric in platformMetrics" :key="metric.label" class="metric-card">
        <div class="flex items-start justify-between mb-3">
          <div :class="`w-9 h-9 rounded-xl ${metric.bg} flex items-center justify-center`">
            <component :is="metric.icon" class="w-4 h-4" :class="metric.color" />
          </div>
          <span class="text-xs text-green-400 flex items-center gap-0.5">
            <TrendingUp class="w-3 h-3" /> {{ metric.trend }}
          </span>
        </div>
        <div class="font-display text-2xl font-bold text-white mb-0.5">{{ metric.value }}</div>
        <div class="text-slate-400 text-sm">{{ metric.label }}</div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <!-- Revenue chart -->
      <div class="lg:col-span-2 glass-card p-5">
        <div class="flex items-center justify-between mb-5">
          <h3 class="font-semibold text-white">Platform Revenue</h3>
          <span class="tag-blue text-xs">Commission + Subscriptions</span>
        </div>
        <div class="flex items-end gap-2 h-36">
          <div v-for="(bar, i) in revenueData" :key="bar.month" class="flex-1 flex flex-col items-center gap-1 group">
            <span class="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">₹{{ bar.value }}k</span>
            <div class="w-full rounded-t-lg transition-all duration-500" :class="i === revenueData.length - 1 ? 'bg-rose-500' : 'bg-rose-600/40'" :style="{ height: `${(bar.value / maxRevenue) * 100}%` }" />
            <span class="text-xs text-slate-500">{{ bar.month }}</span>
          </div>
        </div>
      </div>

      <!-- Quick actions -->
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-4">Quick Actions</h3>
        <div class="space-y-2">
          <RouterLink v-for="action in quickActions" :key="action.label" :to="action.path" class="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-700/60 transition-colors group">
            <div :class="`w-8 h-8 rounded-lg ${action.bg} flex items-center justify-center shrink-0`">
              <component :is="action.icon" class="w-4 h-4" :class="action.color" />
            </div>
            <span class="text-slate-300 group-hover:text-white text-sm transition-colors">{{ action.label }}</span>
            <span v-if="action.badge" class="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{{ action.badge }}</span>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Pending approvals -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Pending Approvals <span class="ml-2 bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded-full">{{ pendingApprovals.length }}</span></h3>
        <RouterLink to="/admin/users" class="text-rose-400 hover:text-rose-300 text-xs font-medium">View all users →</RouterLink>
      </div>
      <div class="space-y-3">
        <div v-for="approval in pendingApprovals" :key="approval.id" class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-dark-700/40 border border-yellow-500/10">
          <div class="flex items-center gap-3 flex-1">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              {{ approval.initials }}
            </div>
            <div>
              <div class="font-medium text-white">{{ approval.name }}</div>
              <div class="text-slate-400 text-xs">{{ approval.type }} · {{ approval.location }} · Registered {{ approval.since }}</div>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="tag text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">Pending</span>
            <button class="py-1.5 px-3 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-medium hover:bg-green-500/30 transition-colors">Approve</button>
            <button class="py-1.5 px-3 rounded-lg bg-dark-700 text-slate-400 border border-dark-500 text-xs font-medium hover:bg-dark-600 transition-colors">Reject</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Open disputes -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Open Disputes <span class="ml-2 bg-orange-500/20 text-orange-400 text-xs px-2 py-0.5 rounded-full">3</span></h3>
        <RouterLink to="/admin/disputes" class="text-rose-400 hover:text-rose-300 text-xs font-medium">Manage →</RouterLink>
      </div>
      <div class="space-y-3">
        <div v-for="dispute in openDisputes" :key="dispute.id" class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-dark-700/40">
          <div class="flex-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-medium text-white">{{ dispute.id }}</span>
              <span class="tag text-xs" :class="dispute.priorityClass">{{ dispute.priority }}</span>
            </div>
            <div class="text-slate-400 text-xs mt-1">{{ dispute.description }}</div>
            <div class="text-slate-500 text-xs mt-0.5">{{ dispute.parties }} · {{ dispute.raised }}</div>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-semibold text-white">{{ dispute.amount }}</span>
            <button class="btn-primary text-xs py-1.5 px-3">Resolve</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import {
  Users, ShoppingCart, DollarSign, TrendingUp, UserCheck,
  AlertTriangle, CreditCard, BarChart3,
} from 'lucide-vue-next';

const platformMetrics = [
  { label: 'Total Users', value: '1,248', icon: Users, bg: 'bg-brand-600/10', color: 'text-brand-400', trend: '+24' },
  { label: 'Orders (Month)', value: '8,492', icon: ShoppingCart, bg: 'bg-purple-600/10', color: 'text-purple-400', trend: '+18%' },
  { label: 'Platform Revenue', value: '₹2.4L', icon: DollarSign, bg: 'bg-green-600/10', color: 'text-green-400', trend: '+22%' },
  { label: 'Active Subscriptions', value: '186', icon: CreditCard, bg: 'bg-rose-600/10', color: 'text-rose-400', trend: '+8' },
];

const revenueData = [
  { month: 'Dec', value: 48 }, { month: 'Jan', value: 82 }, { month: 'Feb', value: 95 },
  { month: 'Mar', value: 142 }, { month: 'Apr', value: 188 }, { month: 'May', value: 240 },
];
const maxRevenue = computed(() => Math.max(...revenueData.map((d) => d.value)));

const quickActions = [
  { label: 'Pending Approvals', path: '/admin/users', icon: UserCheck, bg: 'bg-yellow-600/10', color: 'text-yellow-400', badge: '8' },
  { label: 'Open Disputes', path: '/admin/disputes', icon: AlertTriangle, bg: 'bg-red-600/10', color: 'text-red-400', badge: '3' },
  { label: 'Revenue Reports', path: '/admin/revenue', icon: BarChart3, bg: 'bg-green-600/10', color: 'text-green-400', badge: null },
  { label: 'Manage Subscriptions', path: '/admin/subscriptions', icon: CreditCard, bg: 'bg-purple-600/10', color: 'text-purple-400', badge: null },
];

const pendingApprovals = [
  { id: 1, name: 'Spice Garden Restaurant', initials: 'SG', type: 'Restaurant', location: 'Thrissur', since: '2 hrs ago' },
  { id: 2, name: 'Kerala Organic Farms', initials: 'KO', type: 'Supplier', location: 'Palakkad', since: '5 hrs ago' },
  { id: 3, name: 'Cloud Bites Kitchen', initials: 'CB', type: 'Restaurant', location: 'Kochi', since: '1 day ago' },
];

const openDisputes = [
  { id: 'DIS-004', priority: 'High', priorityClass: 'bg-red-500/10 text-red-400 border border-red-500/20', description: 'Payment not received after delivered order', parties: 'Sea View Hotel vs Aqua Fresh', raised: '2 days ago', amount: '₹22,400' },
  { id: 'DIS-003', priority: 'Medium', priorityClass: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20', description: 'Wrong products delivered — quality complaint', parties: 'Spice Hut vs Kerala Seafood', raised: '3 days ago', amount: '₹8,200' },
  { id: 'DIS-002', priority: 'Low', priorityClass: 'bg-blue-500/10 text-blue-400 border border-blue-500/20', description: 'Overcharged on invoice compared to agreed price', parties: 'Bay Leaf Bistro vs Fresh Farms', raised: '5 days ago', amount: '₹1,500' },
];
</script>
