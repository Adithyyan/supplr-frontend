<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Supplier Dashboard</h1>
        <p class="text-slate-400 text-sm mt-1">Welcome back, {{ authStore.user?.name?.split(' ')[0] || 'Supplier' }} 👋</p>
      </div>
      <RouterLink to="/supplier/products" class="btn-primary text-sm w-fit">
        <Plus class="w-4 h-4" /> Add Product
      </RouterLink>
    </div>

    <!-- Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in metrics" :key="card.label" class="metric-card">
        <div class="flex items-start justify-between mb-3">
          <div :class="`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center`">
            <component :is="card.icon" class="w-4 h-4" :class="card.color" />
          </div>
          <span v-if="card.trend" class="text-xs text-green-400 flex items-center gap-0.5">
            <TrendingUp class="w-3 h-3" /> {{ card.trend }}
          </span>
        </div>
        <div class="font-display text-2xl font-bold text-white mb-0.5">{{ card.value }}</div>
        <div class="text-slate-400 text-sm">{{ card.label }}</div>
      </div>
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <!-- Revenue chart -->
      <div class="lg:col-span-2 glass-card p-5">
        <div class="flex items-center justify-between mb-5">
          <div>
            <h3 class="font-semibold text-white">Revenue Overview</h3>
            <p class="text-slate-400 text-sm">Monthly revenue in ₹</p>
          </div>
        </div>
        <div class="flex items-end gap-2 h-36">
          <div v-for="(bar, i) in revenueData" :key="bar.month" class="flex-1 flex flex-col items-center gap-1 group">
            <span class="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">₹{{ bar.value }}k</span>
            <div
              class="w-full rounded-t-lg transition-all duration-500 hover:brightness-125 cursor-pointer"
              :class="i === revenueData.length - 1 ? 'bg-purple-500' : 'bg-purple-600/40'"
              :style="{ height: `${(bar.value / maxRevenue) * 100}%` }"
            />
            <span class="text-xs text-slate-500">{{ bar.month }}</span>
          </div>
        </div>
      </div>

      <!-- Top products -->
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Top Products</h3>
        <div class="space-y-4">
          <div v-for="(product, i) in topProducts" :key="product.name">
            <div class="flex items-center justify-between mb-1.5">
              <div class="flex items-center gap-2">
                <span class="text-slate-500 text-xs w-3">{{ i + 1 }}</span>
                <span class="text-sm text-slate-300">{{ product.name }}</span>
              </div>
              <span class="text-sm font-medium text-white">{{ product.revenue }}</span>
            </div>
            <div class="h-1.5 bg-dark-700 rounded-full overflow-hidden">
              <div class="h-full bg-purple-500 rounded-full" :style="{ width: `${product.pct}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pending orders -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Pending Orders <span class="ml-2 bg-yellow-500/20 text-yellow-400 text-xs px-2 py-0.5 rounded-full">{{ pendingOrders.length }} new</span></h3>
        <RouterLink to="/supplier/orders" class="text-purple-400 hover:text-purple-300 text-xs font-medium">View all →</RouterLink>
      </div>
      <div class="space-y-3">
        <div v-for="order in pendingOrders" :key="order.id" class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-dark-700/40 border border-yellow-500/10">
          <div class="flex items-center gap-3 flex-1">
            <div class="w-9 h-9 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-300 text-xs font-bold">
              {{ order.restaurantInitials }}
            </div>
            <div>
              <div class="font-medium text-white">{{ order.restaurant }}</div>
              <div class="text-slate-400 text-xs">{{ order.items }} · {{ order.time }}</div>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="font-semibold text-white">{{ order.amount }}</div>
            <div class="flex gap-2">
              <button class="py-1.5 px-3 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-medium hover:bg-green-500/30 transition-colors">
                Accept
              </button>
              <button class="py-1.5 px-3 rounded-lg bg-dark-700 text-slate-400 border border-dark-500 text-xs font-medium hover:bg-dark-600 transition-colors">
                Decline
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent customers -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-5">
        <h3 class="font-semibold text-white">Recent Customers</h3>
        <RouterLink to="/supplier/customers" class="text-purple-400 hover:text-purple-300 text-xs font-medium">View all →</RouterLink>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div v-for="customer in recentCustomers" :key="customer.name" class="flex items-center gap-3 p-3 rounded-xl bg-dark-700/40">
          <div class="w-9 h-9 rounded-xl bg-brand-600/30 flex items-center justify-center text-brand-300 text-sm font-bold shrink-0">
            {{ customer.initials }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-medium text-white text-sm truncate">{{ customer.name }}</div>
            <div class="text-slate-400 text-xs">{{ customer.orders }} orders · {{ customer.totalSpend }}</div>
          </div>
          <div class="text-xs text-slate-500">{{ customer.lastOrder }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { Plus, TrendingUp, ShoppingBag, Users, DollarSign, Package } from 'lucide-vue-next';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const metrics = [
  { label: 'Revenue (Month)', value: '₹4,82,000', icon: DollarSign, bg: 'bg-purple-600/10', color: 'text-purple-400', trend: '+18%' },
  { label: 'Orders Received', value: '142', icon: ShoppingBag, bg: 'bg-brand-600/10', color: 'text-brand-400', trend: '+12%' },
  { label: 'Active Customers', value: '38', icon: Users, bg: 'bg-green-600/10', color: 'text-green-400', trend: '+4' },
  { label: 'Products Listed', value: '56', icon: Package, bg: 'bg-orange-600/10', color: 'text-orange-400', trend: null },
];

const revenueData = [
  { month: 'Dec', value: 320 },
  { month: 'Jan', value: 380 },
  { month: 'Feb', value: 295 },
  { month: 'Mar', value: 445 },
  { month: 'Apr', value: 410 },
  { month: 'May', value: 482 },
];
const maxRevenue = computed(() => Math.max(...revenueData.map((d) => d.value)));

const topProducts = [
  { name: 'Fresh Prawns (L)', revenue: '₹96,000', pct: 100 },
  { name: 'Karimeen', revenue: '₹72,500', pct: 75 },
  { name: 'Tiger Prawns (XL)', revenue: '₹58,000', pct: 60 },
  { name: 'Squid', revenue: '₹38,400', pct: 40 },
  { name: 'Pomfret', revenue: '₹24,800', pct: 26 },
];

const pendingOrders = [
  { id: 'ORD-2406', restaurant: 'The Grand Kitchen', restaurantInitials: 'GK', items: '3 items', time: '10 min ago', amount: '₹8,200' },
  { id: 'ORD-2407', restaurant: 'Spice Hut', restaurantInitials: 'SH', items: '5 items', time: '25 min ago', amount: '₹14,600' },
  { id: 'ORD-2408', restaurant: 'Bay Leaf Bistro', restaurantInitials: 'BB', items: '2 items', time: '1 hr ago', amount: '₹5,900' },
];

const recentCustomers = [
  { name: 'The Grand Kitchen', initials: 'GK', orders: 18, totalSpend: '₹85,000', lastOrder: 'Today' },
  { name: 'Spice Hut Restaurant', initials: 'SH', orders: 12, totalSpend: '₹62,000', lastOrder: 'Yesterday' },
  { name: 'Bay Leaf Bistro', initials: 'BB', orders: 9, totalSpend: '₹41,000', lastOrder: '2 days ago' },
  { name: 'Sea View Hotel', initials: 'SV', orders: 15, totalSpend: '₹74,000', lastOrder: '3 days ago' },
  { name: 'Kochi Cloud Kitchen', initials: 'KC', orders: 22, totalSpend: '₹98,000', lastOrder: 'Today' },
  { name: 'Pepper & Spice', initials: 'PS', orders: 7, totalSpend: '₹32,000', lastOrder: '1 week ago' },
];
</script>
