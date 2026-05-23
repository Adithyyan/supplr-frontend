<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">All Orders</h1>
      <p class="text-slate-400 text-sm mt-1">Platform-wide order monitoring and management</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="s in stats" :key="s.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-0.5" :class="s.color">{{ s.value }}</div>
        <div class="text-slate-400 text-sm">{{ s.label }}</div>
      </div>
    </div>

    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search orders..." class="input-field pl-10" />
      </div>
      <select v-model="statusFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>

    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-dark-600/50 bg-dark-800/50">
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Order ID</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden md:table-cell">Restaurant</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden lg:table-cell">Supplier</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden sm:table-cell">Date</th>
              <th class="text-right px-5 py-4 text-slate-400 font-medium">Amount</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in filteredOrders" :key="order.id" class="border-b border-dark-600/20 hover:bg-dark-700/20 transition-colors">
              <td class="px-5 py-4 font-mono text-brand-300 text-xs">{{ order.id }}</td>
              <td class="px-5 py-4 text-slate-300 hidden md:table-cell">{{ order.restaurant }}</td>
              <td class="px-5 py-4 text-slate-300 hidden lg:table-cell">{{ order.supplier }}</td>
              <td class="px-5 py-4 text-slate-300 text-xs hidden sm:table-cell">{{ order.date }}</td>
              <td class="px-5 py-4 text-right font-semibold text-white">{{ order.amount }}</td>
              <td class="px-5 py-4">
                <span class="text-xs px-2.5 py-1 rounded-full border" :class="getStatusClass(order.status)">{{ order.status }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const search = ref('');
const statusFilter = ref('');

const stats = [
  { value: '8,492', label: 'Total Orders', color: 'text-white' },
  { value: '142', label: 'This Month', color: 'text-brand-300' },
  { value: '6', label: 'Pending Review', color: 'text-yellow-400' },
  { value: '99.2%', label: 'Fulfillment Rate', color: 'text-green-400' },
];

const orders = [
  { id: 'ORD-2408', restaurant: 'Bay Leaf Bistro', supplier: 'Aqua Fresh', date: '23 May 2026', amount: '₹5,900', status: 'pending' },
  { id: 'ORD-2407', restaurant: 'Spice Hut', supplier: 'Aqua Fresh', date: '23 May 2026', amount: '₹14,600', status: 'pending' },
  { id: 'ORD-2406', restaurant: 'Grand Kitchen', supplier: 'Aqua Fresh', date: '23 May 2026', amount: '₹8,200', status: 'confirmed' },
  { id: 'ORD-2405', restaurant: 'Grand Kitchen', supplier: 'Kerala Seafood', date: '23 May 2026', amount: '₹12,500', status: 'delivered' },
  { id: 'ORD-2404', restaurant: 'Sea View Hotel', supplier: 'Fresh Farms', date: '22 May 2026', amount: '₹8,200', status: 'delivered' },
  { id: 'ORD-2403', restaurant: 'Spice Hut', supplier: 'Kochi Meats', date: '21 May 2026', amount: '₹15,000', status: 'confirmed' },
  { id: 'ORD-2402', restaurant: 'Bay Leaf Bistro', supplier: 'Daily Dairy', date: '20 May 2026', amount: '₹4,800', status: 'cancelled' },
];

const filteredOrders = computed(() => {
  let list = [...orders];
  if (statusFilter.value) list = list.filter((o) => o.status === statusFilter.value);
  if (search.value) {
    const q = search.value.toLowerCase();
    list = list.filter((o) => o.id.toLowerCase().includes(q) || o.restaurant.toLowerCase().includes(q) || o.supplier.toLowerCase().includes(q));
  }
  return list;
});
</script>
