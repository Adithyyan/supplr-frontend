<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Payments</h1>
      <p class="text-slate-400 text-sm mt-1">Monitor incoming payments, dues, and credit ledgers</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in summaryCards" :key="card.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-1" :class="card.color">{{ card.value }}</div>
        <div class="text-slate-400 text-sm">{{ card.label }}</div>
      </div>
    </div>

    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search payments..." class="input-field pl-10" />
      </div>
      <select v-model="statusFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="received">Received</option>
        <option value="pending">Pending</option>
        <option value="overdue">Overdue</option>
      </select>
    </div>

    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-dark-600/50 bg-dark-800/50">
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Transaction</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden md:table-cell">Restaurant</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden sm:table-cell">Date</th>
              <th class="text-right px-5 py-4 text-slate-400 font-medium">Amount</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="p in filteredPayments"
              :key="p.id"
              class="border-b border-dark-600/20 hover:bg-dark-700/20 transition-colors"
            >
              <td class="px-5 py-4">
                <div class="font-medium text-white">{{ p.id }}</div>
                <div class="text-slate-500 text-xs">{{ p.order }}</div>
              </td>
              <td class="px-5 py-4 hidden md:table-cell">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-lg bg-brand-600/40 flex items-center justify-center text-xs font-bold text-brand-300">{{ p.restaurantInitials }}</div>
                  <span class="text-slate-300">{{ p.restaurant }}</span>
                </div>
              </td>
              <td class="px-5 py-4 text-slate-300 hidden sm:table-cell">{{ p.date }}</td>
              <td class="px-5 py-4 text-right font-semibold text-white">{{ p.amount }}</td>
              <td class="px-5 py-4">
                <span class="text-xs px-2.5 py-1 rounded-full border" :class="getStatusClass(p.status)">{{ p.status }}</span>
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

const summaryCards = [
  { value: '₹4,82,000', label: 'Received (Month)', color: 'text-green-400' },
  { value: '₹26,600', label: 'Outstanding', color: 'text-red-400' },
  { value: '₹12,500', label: 'Overdue', color: 'text-yellow-400' },
  { value: '142', label: 'Transactions', color: 'text-white' },
];

const payments = [
  { id: 'TXN-P101', order: 'ORD-2405', restaurant: 'Grand Kitchen', restaurantInitials: 'GK', date: '23 May 2026', amount: '₹22,400', status: 'received' },
  { id: 'TXN-P100', order: 'ORD-2404', restaurant: 'Kochi Cloud Kitchen', restaurantInitials: 'KC', date: '22 May 2026', amount: '₹18,600', status: 'received' },
  { id: 'TXN-P099', order: 'ORD-2403', restaurant: 'Sea View Hotel', restaurantInitials: 'SV', date: '20 May 2026', amount: '₹12,000', status: 'pending' },
  { id: 'TXN-P098', order: 'ORD-2402', restaurant: 'Spice Hut', restaurantInitials: 'SH', date: '18 May 2026', amount: '₹14,600', status: 'overdue' },
  { id: 'TXN-P097', order: 'ORD-2401', restaurant: 'Bay Leaf Bistro', restaurantInitials: 'BB', date: '17 May 2026', amount: '₹5,900', status: 'received' },
];

const filteredPayments = computed(() => {
  let list = [...payments];
  if (statusFilter.value) list = list.filter((p) => p.status === statusFilter.value);
  if (search.value) list = list.filter((p) => p.restaurant.toLowerCase().includes(search.value.toLowerCase()) || p.id.toLowerCase().includes(search.value.toLowerCase()));
  return list;
});
</script>
