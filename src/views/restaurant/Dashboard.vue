<template>
  <div class="space-y-6">
    <!-- Page header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Dashboard</h1>
        <p class="text-slate-400 text-sm mt-1">Welcome back, {{ authStore.user?.name?.split(' ')[0] || 'Chef' }} 👋</p>
      </div>
      <RouterLink to="/restaurant/orders" class="btn-primary text-sm w-fit">
        <Plus class="w-4 h-4" /> New Order
      </RouterLink>
    </div>

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard icon="ShoppingCart" icon-bg="bg-brand-600/10" icon-color="text-brand-400" value="₹2,48,500" label="This Month Spend" trend="12" sub="vs last month" />
      <MetricCard icon-bg="bg-green-600/10" icon-color="text-green-400" value="48" label="Total Orders" trend="8" sub="this month" />
      <MetricCard icon-bg="bg-yellow-600/10" icon-color="text-yellow-400" value="₹32,000" label="Outstanding Credit" sub="due in 15 days" />
      <MetricCard icon-bg="bg-purple-600/10" icon-color="text-purple-400" value="12" label="Active Suppliers" trend="2" sub="2 new this month" />
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <!-- Spend chart -->
      <div class="lg:col-span-2 glass-card p-5">
        <div class="flex items-center justify-between mb-5">
          <div>
            <h3 class="font-semibold text-white">Monthly Spend</h3>
            <p class="text-slate-400 text-sm">Last 6 months</p>
          </div>
          <select class="bg-dark-700 border border-dark-500 text-slate-300 text-xs rounded-lg px-3 py-1.5 outline-none">
            <option>6 months</option>
            <option>3 months</option>
            <option>1 year</option>
          </select>
        </div>
        <!-- Simple bar chart visualization -->
        <div class="flex items-end gap-2 h-40">
          <div
            v-for="(bar, i) in spendData"
            :key="bar.month"
            class="flex-1 flex flex-col items-center gap-1 group"
          >
            <span class="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">₹{{ bar.value }}k</span>
            <div
              class="w-full rounded-t-lg transition-all duration-500 cursor-pointer hover:bg-brand-500"
              :class="i === spendData.length - 1 ? 'bg-brand-500' : 'bg-brand-600/40'"
              :style="{ height: `${(bar.value / maxSpend) * 100}%` }"
            />
            <span class="text-xs text-slate-500">{{ bar.month }}</span>
          </div>
        </div>
      </div>

      <!-- Category breakdown -->
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Spend by Category</h3>
        <div class="space-y-4">
          <div v-for="cat in categories" :key="cat.name">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm text-slate-300">{{ cat.name }}</span>
              <span class="text-sm font-medium text-white">{{ cat.pct }}%</span>
            </div>
            <div class="h-2 bg-dark-700 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700"
                :class="cat.color"
                :style="{ width: `${cat.pct}%` }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent orders + top suppliers -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <!-- Recent orders -->
      <div class="glass-card p-5">
        <div class="flex items-center justify-between mb-5">
          <h3 class="font-semibold text-white">Recent Orders</h3>
          <RouterLink to="/restaurant/orders" class="text-brand-400 hover:text-brand-300 text-xs font-medium">View all →</RouterLink>
        </div>
        <div class="space-y-3">
          <div
            v-for="order in recentOrders"
            :key="order.id"
            class="flex items-center justify-between p-3 rounded-xl bg-dark-700/40 hover:bg-dark-700/70 transition-colors"
          >
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-brand-600/20 flex items-center justify-center text-brand-300 text-xs font-bold">
                {{ order.supplierInitials }}
              </div>
              <div>
                <div class="text-white text-sm font-medium">{{ order.supplier }}</div>
                <div class="text-slate-400 text-xs">{{ order.date }} · {{ order.items }} items</div>
              </div>
            </div>
            <div class="text-right">
              <div class="text-white text-sm font-medium">{{ order.amount }}</div>
              <span class="text-xs px-2 py-0.5 rounded-full border" :class="getStatusClass(order.status)">{{ order.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Top suppliers -->
      <div class="glass-card p-5">
        <div class="flex items-center justify-between mb-5">
          <h3 class="font-semibold text-white">Top Suppliers</h3>
          <RouterLink to="/restaurant/suppliers" class="text-brand-400 hover:text-brand-300 text-xs font-medium">Find more →</RouterLink>
        </div>
        <div class="space-y-3">
          <div
            v-for="(supplier, i) in topSuppliers"
            :key="supplier.name"
            class="flex items-center gap-3 p-3 rounded-xl bg-dark-700/40 hover:bg-dark-700/70 transition-colors"
          >
            <div class="text-slate-500 font-mono text-xs w-4">{{ i + 1 }}</div>
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0" :class="supplier.bg">
              {{ supplier.initials }}
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-white text-sm font-medium truncate">{{ supplier.name }}</div>
              <div class="text-slate-400 text-xs">{{ supplier.category }}</div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-white text-sm font-medium">{{ supplier.spend }}</div>
              <div class="flex items-center gap-0.5 justify-end">
                <Star class="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span class="text-xs text-slate-400">{{ supplier.rating }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Credit summary -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Credit Summary</h3>
        <RouterLink to="/restaurant/credit" class="text-brand-400 hover:text-brand-300 text-xs font-medium">View ledger →</RouterLink>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div v-for="credit in creditSummary" :key="credit.label" class="p-4 rounded-xl bg-dark-700/40">
          <div class="font-display text-xl font-bold mb-1" :class="credit.color">{{ credit.value }}</div>
          <div class="text-slate-400 text-sm">{{ credit.label }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { Plus, Star } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';
import { getStatusClass } from '@/utils/helpers';
import MetricCard from '@/components/dashboard/MetricCard.vue';

const authStore = useAuthStore();

// Override MetricCard to pass icon as component
import {
  ShoppingCart, TrendingUp, CreditCard, Users,
} from 'lucide-vue-next';

const spendData = [
  { month: 'Dec', value: 185 },
  { month: 'Jan', value: 210 },
  { month: 'Feb', value: 175 },
  { month: 'Mar', value: 230 },
  { month: 'Apr', value: 198 },
  { month: 'May', value: 248 },
];
const maxSpend = computed(() => Math.max(...spendData.map((d) => d.value)));

const categories = [
  { name: 'Seafood', pct: 35, color: 'bg-brand-500' },
  { name: 'Vegetables', pct: 28, color: 'bg-green-500' },
  { name: 'Meat & Poultry', pct: 22, color: 'bg-orange-500' },
  { name: 'Dairy', pct: 10, color: 'bg-yellow-500' },
  { name: 'Others', pct: 5, color: 'bg-purple-500' },
];

const recentOrders = [
  { id: 1, supplier: 'Kerala Seafood Co.', supplierInitials: 'KS', date: 'Today', items: 5, amount: '₹12,500', status: 'delivered' },
  { id: 2, supplier: 'Fresh Farms', supplierInitials: 'FF', date: 'Yesterday', items: 8, amount: '₹8,200', status: 'confirmed' },
  { id: 3, supplier: 'Kochi Meats', supplierInitials: 'KM', date: '2 days ago', items: 3, amount: '₹15,000', status: 'processing' },
  { id: 4, supplier: 'Daily Dairy', supplierInitials: 'DD', date: '3 days ago', items: 4, amount: '₹4,800', status: 'pending' },
];

const topSuppliers = [
  { name: 'Kerala Seafood Co.', initials: 'KS', bg: 'bg-brand-600/40', category: 'Seafood', spend: '₹85,000', rating: 4.8 },
  { name: 'Fresh Farms', initials: 'FF', bg: 'bg-green-600/40', category: 'Vegetables', spend: '₹62,000', rating: 4.6 },
  { name: 'Kochi Meats', initials: 'KM', bg: 'bg-orange-600/40', category: 'Meat', spend: '₹48,000', rating: 4.5 },
  { name: 'Daily Dairy', initials: 'DD', bg: 'bg-yellow-600/40', category: 'Dairy', spend: '₹28,000', rating: 4.7 },
];

const creditSummary = [
  { value: '₹32,000', label: 'Outstanding Balance', color: 'text-red-400' },
  { value: '₹50,000', label: 'Credit Limit', color: 'text-white' },
  { value: '₹18,000', label: 'Available Credit', color: 'text-green-400' },
];
</script>
