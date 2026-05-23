<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Customers</h1>
      <p class="text-slate-400 text-sm mt-1">Manage your restaurant relationships and order history</p>
    </div>

    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search customers..." class="input-field pl-10" />
      </div>
      <select v-model="sortBy" class="input-field sm:w-44">
        <option value="spend">Sort: Top Spend</option>
        <option value="orders">Sort: Most Orders</option>
        <option value="recent">Sort: Most Recent</option>
      </select>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div
        v-for="customer in filteredCustomers"
        :key="customer.id"
        class="glass-card p-5 hover:border-purple-500/30 transition-all cursor-pointer"
        @click="selected = customer"
      >
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-display font-bold text-lg shrink-0">
            {{ customer.initials }}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="font-semibold text-white">{{ customer.name }}</div>
                <div class="text-slate-400 text-xs mt-0.5">{{ customer.type }} · {{ customer.location }}</div>
              </div>
              <span class="tag text-xs shrink-0" :class="customer.status === 'active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-slate-700 text-slate-400 border-slate-600'">
                {{ customer.status }}
              </span>
            </div>
            <div class="grid grid-cols-3 gap-3 mt-4">
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Total Orders</div>
                <div class="font-semibold text-white">{{ customer.totalOrders }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Total Spend</div>
                <div class="font-semibold text-purple-300">{{ customer.totalSpend }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-0.5">Last Order</div>
                <div class="font-semibold text-white text-sm">{{ customer.lastOrder }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4 pt-3 border-t border-dark-600/40 flex items-center gap-3">
          <div v-if="customer.outstanding > 0" class="text-xs text-red-400 flex items-center gap-1">
            <AlertCircle class="w-3.5 h-3.5" /> ₹{{ customer.outstanding.toLocaleString() }} outstanding
          </div>
          <div class="flex-1" />
          <button class="text-purple-400 hover:text-purple-300 text-xs font-medium">View History →</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search, AlertCircle } from 'lucide-vue-next';

const search = ref('');
const sortBy = ref('spend');
const selected = ref(null);

const customers = [
  { id: 1, name: 'The Grand Kitchen', initials: 'GK', type: 'Restaurant', location: 'Marine Drive, Kochi', status: 'active', totalOrders: 18, totalSpend: '₹85,000', lastOrder: 'Today', outstanding: 0 },
  { id: 2, name: 'Sea View Hotel', initials: 'SV', type: 'Hotel', location: 'Bolgatty, Kochi', status: 'active', totalOrders: 15, totalSpend: '₹74,000', lastOrder: '2 days ago', outstanding: 12000 },
  { id: 3, name: 'Kochi Cloud Kitchen', initials: 'KC', type: 'Cloud Kitchen', location: 'Kakkanad', status: 'active', totalOrders: 22, totalSpend: '₹98,000', lastOrder: 'Today', outstanding: 0 },
  { id: 4, name: 'Spice Hut Restaurant', initials: 'SH', type: 'Restaurant', location: 'MG Road, Kochi', status: 'active', totalOrders: 12, totalSpend: '₹62,000', lastOrder: 'Yesterday', outstanding: 14600 },
  { id: 5, name: 'Bay Leaf Bistro', initials: 'BB', type: 'Cafe', location: 'Panampilly Nagar', status: 'active', totalOrders: 9, totalSpend: '₹41,000', lastOrder: '1 hr ago', outstanding: 0 },
  { id: 6, name: 'Pepper & Spice', initials: 'PS', type: 'Restaurant', location: 'Fort Kochi', status: 'inactive', totalOrders: 7, totalSpend: '₹32,000', lastOrder: '1 week ago', outstanding: 0 },
];

const filteredCustomers = computed(() => {
  let list = [...customers];
  if (search.value) list = list.filter((c) => c.name.toLowerCase().includes(search.value.toLowerCase()));
  return list;
});
</script>
