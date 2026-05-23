<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Analytics</h1>
        <p class="text-slate-400 text-sm mt-1">Business insights and performance metrics</p>
      </div>
      <select v-model="period" class="input-field w-fit">
        <option value="7">Last 7 days</option>
        <option value="30">Last 30 days</option>
        <option value="90">Last 90 days</option>
      </select>
    </div>

    <!-- KPI row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="kpi in kpis" :key="kpi.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-0.5" :class="kpi.color">{{ kpi.value }}</div>
        <div class="text-slate-400 text-sm">{{ kpi.label }}</div>
        <div class="flex items-center gap-1 mt-2 text-xs" :class="kpi.up ? 'text-green-400' : 'text-red-400'">
          <TrendingUp v-if="kpi.up" class="w-3.5 h-3.5" />
          <TrendingDown v-else class="w-3.5 h-3.5" />
          {{ kpi.change }} vs last period
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <!-- Revenue trend -->
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Revenue Trend</h3>
        <div class="flex items-end gap-1.5 h-40">
          <div v-for="(d, i) in revenueChart" :key="d.label" class="flex-1 flex flex-col items-center gap-1 group">
            <span class="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">₹{{ d.val }}k</span>
            <div
              class="w-full rounded-t-lg transition-all duration-500"
              :class="i === revenueChart.length - 1 ? 'bg-purple-500' : 'bg-purple-600/40'"
              :style="{ height: `${(d.val / maxRevenue) * 100}%` }"
            />
            <span class="text-xs text-slate-500">{{ d.label }}</span>
          </div>
        </div>
      </div>

      <!-- Orders by category -->
      <div class="glass-card p-5">
        <h3 class="font-semibold text-white mb-5">Revenue by Product</h3>
        <div class="space-y-4">
          <div v-for="product in productBreakdown" :key="product.name">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm text-slate-300">{{ product.name }}</span>
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-400">{{ product.pct }}%</span>
                <span class="text-sm font-medium text-white">{{ product.revenue }}</span>
              </div>
            </div>
            <div class="h-2 bg-dark-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-700" :class="product.color" :style="{ width: `${product.pct}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Customer table -->
    <div class="glass-card p-5">
      <h3 class="font-semibold text-white mb-5">Top Customers by Revenue</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-slate-400 border-b border-dark-600/40">
              <th class="text-left pb-3 font-medium">#</th>
              <th class="text-left pb-3 font-medium">Customer</th>
              <th class="text-right pb-3 font-medium">Orders</th>
              <th class="text-right pb-3 font-medium">Revenue</th>
              <th class="text-right pb-3 font-medium">Avg Order</th>
              <th class="text-right pb-3 font-medium">Growth</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, i) in topCustomers" :key="c.name" class="border-t border-dark-600/20 hover:bg-dark-700/20 transition-colors">
              <td class="py-3 pr-3 text-slate-500 font-mono">{{ i + 1 }}</td>
              <td class="py-3">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-lg bg-brand-600/30 flex items-center justify-center text-brand-300 text-xs font-bold">{{ c.initials }}</div>
                  <span class="text-white">{{ c.name }}</span>
                </div>
              </td>
              <td class="py-3 text-right text-slate-300">{{ c.orders }}</td>
              <td class="py-3 text-right font-semibold text-white">{{ c.revenue }}</td>
              <td class="py-3 text-right text-slate-300">{{ c.avgOrder }}</td>
              <td class="py-3 text-right text-green-400 text-xs">+{{ c.growth }}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { TrendingUp, TrendingDown } from 'lucide-vue-next';

const period = ref('30');

const kpis = [
  { label: 'Total Revenue', value: '₹4,82,000', color: 'text-purple-300', change: '+18%', up: true },
  { label: 'Total Orders', value: '142', color: 'text-white', change: '+12%', up: true },
  { label: 'Avg Order Value', value: '₹3,394', color: 'text-brand-300', change: '+5%', up: true },
  { label: 'Customer Retention', value: '84%', color: 'text-green-400', change: '+2%', up: true },
];

const revenueChart = [
  { label: 'Dec', val: 320 }, { label: 'Jan', val: 380 }, { label: 'Feb', val: 295 },
  { label: 'Mar', val: 445 }, { label: 'Apr', val: 410 }, { label: 'May', val: 482 },
];
const maxRevenue = computed(() => Math.max(...revenueChart.map((d) => d.val)));

const productBreakdown = [
  { name: 'Fresh Prawns (L)', revenue: '₹96,000', pct: 100, color: 'bg-purple-500' },
  { name: 'Karimeen', revenue: '₹72,500', pct: 75, color: 'bg-brand-500' },
  { name: 'Tiger Prawns (XL)', revenue: '₹58,000', pct: 60, color: 'bg-cyan-500' },
  { name: 'Squid', revenue: '₹38,400', pct: 40, color: 'bg-green-500' },
  { name: 'Others', revenue: '₹24,800', pct: 26, color: 'bg-orange-500' },
];

const topCustomers = [
  { name: 'Kochi Cloud Kitchen', initials: 'KC', orders: 22, revenue: '₹98,000', avgOrder: '₹4,454', growth: 22 },
  { name: 'Sea View Hotel', initials: 'SV', orders: 15, revenue: '₹74,000', avgOrder: '₹4,933', growth: 18 },
  { name: 'Grand Kitchen', initials: 'GK', orders: 18, revenue: '₹85,000', avgOrder: '₹4,722', growth: 15 },
  { name: 'Spice Hut', initials: 'SH', orders: 12, revenue: '₹62,000', avgOrder: '₹5,167', growth: 8 },
  { name: 'Bay Leaf Bistro', initials: 'BB', orders: 9, revenue: '₹41,000', avgOrder: '₹4,556', growth: 12 },
];
</script>
