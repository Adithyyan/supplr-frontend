<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Payments</h1>
      <p class="text-slate-400 text-sm mt-1">Track all your payment transactions</p>
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in summaryCards" :key="card.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-1" :class="card.color">{{ card.value }}</div>
        <div class="text-slate-400 text-sm">{{ card.label }}</div>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search payments..." class="input-field pl-10" />
      </div>
      <select v-model="statusFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
        <option value="overdue">Overdue</option>
      </select>
      <select v-model="methodFilter" class="input-field sm:w-40">
        <option value="">All Methods</option>
        <option value="UPI">UPI</option>
        <option value="Credit">Credit</option>
        <option value="Net Banking">Net Banking</option>
      </select>
    </div>

    <!-- Payments table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-dark-600/50 bg-dark-800/50">
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Transaction</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden md:table-cell">Supplier</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden sm:table-cell">Date</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Amount</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Method</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Status</th>
              <th class="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="payment in filteredPayments"
              :key="payment.id"
              class="border-b border-dark-600/30 hover:bg-dark-700/30 transition-colors"
            >
              <td class="px-5 py-4">
                <div class="font-medium text-white">{{ payment.id }}</div>
                <div class="text-slate-500 text-xs">{{ payment.order }}</div>
              </td>
              <td class="px-5 py-4 hidden md:table-cell">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" :class="payment.supplierBg">
                    {{ payment.supplierInitials }}
                  </div>
                  <span class="text-slate-300">{{ payment.supplier }}</span>
                </div>
              </td>
              <td class="px-5 py-4 text-slate-300 hidden sm:table-cell">{{ payment.date }}</td>
              <td class="px-5 py-4 font-semibold text-white">{{ payment.amount }}</td>
              <td class="px-5 py-4 text-slate-300">{{ payment.method }}</td>
              <td class="px-5 py-4">
                <span class="text-xs px-2.5 py-1 rounded-full border" :class="getStatusClass(payment.status)">
                  {{ payment.status }}
                </span>
              </td>
              <td class="px-5 py-4">
                <button v-if="payment.status === 'pending' || payment.status === 'overdue'" class="btn-primary text-xs py-1.5 px-3">
                  Pay Now
                </button>
                <button v-else class="text-slate-400 hover:text-brand-300 text-xs flex items-center gap-1">
                  <Download class="w-3.5 h-3.5" /> Receipt
                </button>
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
import { Search, Download } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const search = ref('');
const statusFilter = ref('');
const methodFilter = ref('');

const summaryCards = [
  { value: '₹2,48,500', label: 'Total Paid (Month)', color: 'text-green-400' },
  { value: '₹32,000', label: 'Outstanding', color: 'text-red-400' },
  { value: '₹12,500', label: 'Overdue', color: 'text-yellow-400' },
  { value: '48', label: 'Transactions', color: 'text-white' },
];

const payments = [
  { id: 'TXN-8841', order: 'ORD-2405', supplier: 'Kerala Seafood Co.', supplierInitials: 'KS', supplierBg: 'bg-brand-600/50', date: '23 May 2026', amount: '₹12,500', method: 'UPI', status: 'paid' },
  { id: 'TXN-8840', order: 'ORD-2404', supplier: 'Fresh Farms', supplierInitials: 'FF', supplierBg: 'bg-green-600/50', date: '22 May 2026', amount: '₹8,200', method: 'Net Banking', status: 'paid' },
  { id: 'TXN-8839', order: 'ORD-2403', supplier: 'Kochi Meats', supplierInitials: 'KM', supplierBg: 'bg-orange-600/50', date: '21 May 2026', amount: '₹15,000', method: 'Credit', status: 'pending' },
  { id: 'TXN-8838', order: 'ORD-2401', supplier: 'Spice Route', supplierInitials: 'SR', supplierBg: 'bg-red-600/50', date: '18 May 2026', amount: '₹6,500', method: 'Credit', status: 'overdue' },
  { id: 'TXN-8837', order: 'ORD-2400', supplier: 'Daily Dairy', supplierInitials: 'DD', supplierBg: 'bg-yellow-600/50', date: '17 May 2026', amount: '₹4,800', method: 'UPI', status: 'paid' },
];

const filteredPayments = computed(() => {
  let list = [...payments];
  if (statusFilter.value) list = list.filter((p) => p.status === statusFilter.value);
  if (methodFilter.value) list = list.filter((p) => p.method === methodFilter.value);
  if (search.value) {
    const q = search.value.toLowerCase();
    list = list.filter((p) => p.id.toLowerCase().includes(q) || p.supplier.toLowerCase().includes(q));
  }
  return list;
});
</script>
