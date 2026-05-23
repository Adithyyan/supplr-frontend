<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Credit Ledger</h1>
      <p class="text-slate-400 text-sm mt-1">Track outstanding balances and credit across all suppliers</p>
    </div>

    <!-- Credit summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="metric-card border-red-500/20">
        <div class="font-display text-3xl font-bold text-red-400 mb-1">₹32,000</div>
        <div class="text-slate-400 text-sm">Total Outstanding</div>
        <div class="text-red-400/70 text-xs mt-1">Across 4 suppliers</div>
      </div>
      <div class="metric-card border-yellow-500/20">
        <div class="font-display text-3xl font-bold text-yellow-400 mb-1">₹12,500</div>
        <div class="text-slate-400 text-sm">Overdue Amount</div>
        <div class="text-yellow-400/70 text-xs mt-1">2 invoices past due</div>
      </div>
      <div class="metric-card border-green-500/20">
        <div class="font-display text-3xl font-bold text-green-400 mb-1">₹18,000</div>
        <div class="text-slate-400 text-sm">Available Credit</div>
        <div class="text-green-400/70 text-xs mt-1">₹50,000 total limit</div>
      </div>
    </div>

    <!-- Credit limit bar -->
    <div class="glass-card p-5">
      <div class="flex items-center justify-between mb-3">
        <span class="text-slate-300 font-medium">Overall Credit Utilisation</span>
        <span class="text-white font-semibold">64%</span>
      </div>
      <div class="h-3 bg-dark-700 rounded-full overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-brand-600 to-yellow-500 transition-all duration-1000" style="width: 64%" />
      </div>
      <div class="flex justify-between mt-2 text-xs text-slate-500">
        <span>₹0</span>
        <span>Limit: ₹50,000</span>
      </div>
    </div>

    <!-- Per-supplier credit -->
    <div class="glass-card overflow-hidden">
      <div class="p-5 border-b border-dark-600/50">
        <h3 class="font-semibold text-white">Credit by Supplier</h3>
      </div>
      <div class="divide-y divide-dark-600/30">
        <div v-for="credit in supplierCredits" :key="credit.supplier" class="p-5">
          <div class="flex flex-col sm:flex-row sm:items-center gap-4">
            <div class="flex items-center gap-3 flex-1">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" :class="credit.bg">
                {{ credit.initials }}
              </div>
              <div>
                <div class="font-medium text-white">{{ credit.supplier }}</div>
                <div class="text-slate-400 text-xs">Limit: {{ credit.limit }} · Terms: {{ credit.terms }}</div>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-6 sm:gap-8">
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Outstanding</div>
                <div class="font-semibold text-red-400">{{ credit.outstanding }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Due Date</div>
                <div class="font-semibold" :class="credit.isOverdue ? 'text-yellow-400' : 'text-white'">{{ credit.dueDate }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Status</div>
                <span class="text-xs px-2 py-0.5 rounded-full border" :class="getStatusClass(credit.status)">
                  {{ credit.status }}
                </span>
              </div>
            </div>
            <button v-if="credit.outstanding !== '₹0'" class="btn-primary text-xs py-2 px-4 shrink-0">
              Pay Now
            </button>
          </div>
          <!-- Usage bar -->
          <div class="mt-4">
            <div class="h-1.5 bg-dark-700 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-700"
                :class="credit.utilPct > 80 ? 'bg-red-500' : credit.utilPct > 50 ? 'bg-yellow-500' : 'bg-green-500'"
                :style="{ width: `${credit.utilPct}%` }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ledger transactions -->
    <div class="glass-card overflow-hidden">
      <div class="p-5 border-b border-dark-600/50 flex items-center justify-between">
        <h3 class="font-semibold text-white">Ledger History</h3>
        <button class="btn-secondary text-xs py-1.5 px-3">
          <Download class="w-3.5 h-3.5" /> Export
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-dark-800/50 text-slate-400">
              <th class="text-left px-5 py-3 font-medium">Date</th>
              <th class="text-left px-5 py-3 font-medium">Description</th>
              <th class="text-left px-5 py-3 font-medium hidden md:table-cell">Supplier</th>
              <th class="text-right px-5 py-3 font-medium">Debit</th>
              <th class="text-right px-5 py-3 font-medium">Credit</th>
              <th class="text-right px-5 py-3 font-medium">Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="entry in ledgerEntries" :key="entry.id" class="border-t border-dark-600/20 hover:bg-dark-700/20 transition-colors">
              <td class="px-5 py-3.5 text-slate-300 text-xs">{{ entry.date }}</td>
              <td class="px-5 py-3.5">
                <div class="text-white">{{ entry.description }}</div>
                <div class="text-slate-500 text-xs">{{ entry.ref }}</div>
              </td>
              <td class="px-5 py-3.5 text-slate-300 hidden md:table-cell">{{ entry.supplier }}</td>
              <td class="px-5 py-3.5 text-right text-red-400 font-medium">{{ entry.debit || '—' }}</td>
              <td class="px-5 py-3.5 text-right text-green-400 font-medium">{{ entry.credit || '—' }}</td>
              <td class="px-5 py-3.5 text-right font-semibold text-white">{{ entry.balance }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Download } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const supplierCredits = [
  { supplier: 'Kochi Premium Meats', initials: 'KM', bg: 'bg-orange-600/50', limit: '₹20,000', terms: '15 days', outstanding: '₹15,000', dueDate: '5 Jun 2026', isOverdue: false, status: 'pending', utilPct: 75 },
  { supplier: 'Spice Route Trading', initials: 'SR', bg: 'bg-red-600/50', limit: '₹15,000', terms: '7 days', outstanding: '₹6,500', dueDate: '18 May 2026', isOverdue: true, status: 'overdue', utilPct: 43 },
  { supplier: 'Kerala Seafood Co.', initials: 'KS', bg: 'bg-brand-600/50', limit: '₹10,000', terms: '30 days', outstanding: '₹10,500', dueDate: '22 Jun 2026', isOverdue: false, status: 'active', utilPct: 105 },
  { supplier: 'Fresh Farms Kerala', initials: 'FF', bg: 'bg-green-600/50', limit: '₹5,000', terms: '10 days', outstanding: '₹0', dueDate: '—', isOverdue: false, status: 'paid', utilPct: 0 },
];

const ledgerEntries = [
  { id: 1, date: '23 May 2026', description: 'Order Payment', ref: 'ORD-2405', supplier: 'Kerala Seafood Co.', debit: null, credit: '₹12,500', balance: '₹19,500' },
  { id: 2, date: '21 May 2026', description: 'Order on Credit', ref: 'ORD-2403', supplier: 'Kochi Meats', debit: '₹15,000', credit: null, balance: '₹32,000' },
  { id: 3, date: '20 May 2026', description: 'Order Payment', ref: 'ORD-2402', supplier: 'Daily Dairy', debit: null, credit: '₹4,800', balance: '₹17,000' },
  { id: 4, date: '18 May 2026', description: 'Overdue Credit', ref: 'ORD-2399', supplier: 'Spice Route', debit: '₹6,500', credit: null, balance: '₹21,800' },
  { id: 5, date: '15 May 2026', description: 'Bulk Payment', ref: 'BULK-001', supplier: 'Multiple', debit: null, credit: '₹45,000', balance: '₹15,300' },
];
</script>
