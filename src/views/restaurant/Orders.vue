<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Orders</h1>
        <p class="text-slate-400 text-sm mt-1">Track and manage all your purchase orders</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search orders..." class="input-field pl-10" />
      </div>
      <select v-model="statusFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="processing">Processing</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>

    <!-- Status tabs -->
    <div class="flex gap-2 overflow-x-auto pb-1">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        class="px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0"
        :class="activeStatus === tab.value ? 'bg-brand-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'"
        @click="activeStatus = tab.value"
      >
        {{ tab.label }}
        <span class="ml-1.5 text-xs opacity-70">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Orders list -->
    <div class="space-y-3">
      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="glass-card p-4 hover:border-brand-500/20 transition-all"
      >
        <div class="flex flex-col sm:flex-row sm:items-center gap-4">
          <div class="flex items-center gap-3 flex-1">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0" :class="order.supplierBg">
              {{ order.supplierInitials }}
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-semibold text-white">{{ order.supplier }}</span>
                <span class="font-mono text-slate-500 text-xs">#{{ order.id }}</span>
              </div>
              <div class="text-slate-400 text-xs mt-0.5">{{ order.date }} · {{ order.items }}</div>
            </div>
          </div>
          <div class="flex items-center gap-4 sm:gap-6">
            <div>
              <div class="text-white font-semibold">{{ order.amount }}</div>
              <div class="text-slate-500 text-xs">{{ order.paymentStatus }}</div>
            </div>
            <span class="text-xs px-3 py-1 rounded-full border font-medium" :class="getStatusClass(order.status)">
              {{ order.status }}
            </span>
            <button class="btn-ghost text-xs" @click="expandedOrder = expandedOrder === order.id ? null : order.id">
              <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': expandedOrder === order.id }" />
            </button>
          </div>
        </div>

        <!-- Expanded details -->
        <Transition name="expand">
          <div v-if="expandedOrder === order.id" class="mt-4 pt-4 border-t border-dark-600/50">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <div class="text-slate-400 text-xs mb-1">Order Date</div>
                <div class="text-white text-sm">{{ order.date }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-1">Delivery Date</div>
                <div class="text-white text-sm">{{ order.deliveryDate }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-1">Payment</div>
                <div class="text-white text-sm">{{ order.paymentMethod }}</div>
              </div>
              <div>
                <div class="text-slate-400 text-xs mb-1">Invoice</div>
                <button class="text-brand-400 text-sm hover:text-brand-300 flex items-center gap-1">
                  <Download class="w-3.5 h-3.5" /> Download PDF
                </button>
              </div>
            </div>
            <div class="space-y-2">
              <div v-for="item in order.orderItems" :key="item.name" class="flex items-center justify-between text-sm p-2.5 rounded-lg bg-dark-700/40">
                <span class="text-slate-300">{{ item.name }}</span>
                <span class="text-slate-400">{{ item.qty }} × {{ item.price }}</span>
                <span class="text-white font-medium">{{ item.total }}</span>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search, ChevronDown, Download } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const search = ref('');
const statusFilter = ref('');
const activeStatus = ref('all');
const expandedOrder = ref(null);

const statusTabs = [
  { value: 'all', label: 'All', count: 48 },
  { value: 'pending', label: 'Pending', count: 4 },
  { value: 'processing', label: 'Processing', count: 3 },
  { value: 'delivered', label: 'Delivered', count: 38 },
  { value: 'cancelled', label: 'Cancelled', count: 3 },
];

const orders = [
  {
    id: 'ORD-2405', supplier: 'Kerala Seafood Co.', supplierInitials: 'KS', supplierBg: 'bg-brand-600/50',
    date: '23 May 2026', deliveryDate: '23 May 2026', items: '5 items', amount: '₹12,500',
    paymentStatus: 'Paid', paymentMethod: 'UPI', status: 'delivered',
    orderItems: [
      { name: 'Fresh Prawns (L)', qty: '10 kg', price: '₹480', total: '₹4,800' },
      { name: 'Karimeen', qty: '5 kg', price: '₹620', total: '₹3,100' },
      { name: 'Squid', qty: '8 kg', price: '₹320', total: '₹2,560' },
    ],
  },
  {
    id: 'ORD-2404', supplier: 'Fresh Farms Kerala', supplierInitials: 'FF', supplierBg: 'bg-green-600/50',
    date: '22 May 2026', deliveryDate: '22 May 2026', items: '8 items', amount: '₹8,200',
    paymentStatus: 'Paid', paymentMethod: 'Net Banking', status: 'delivered',
    orderItems: [
      { name: 'Tomatoes', qty: '20 kg', price: '₹35', total: '₹700' },
      { name: 'Onions', qty: '25 kg', price: '₹28', total: '₹700' },
    ],
  },
  {
    id: 'ORD-2403', supplier: 'Kochi Premium Meats', supplierInitials: 'KM', supplierBg: 'bg-orange-600/50',
    date: '21 May 2026', deliveryDate: '22 May 2026', items: '3 items', amount: '₹15,000',
    paymentStatus: 'Credit', paymentMethod: 'Credit', status: 'processing',
    orderItems: [
      { name: 'Broiler Chicken', qty: '30 kg', price: '₹185', total: '₹5,550' },
      { name: 'Mutton', qty: '10 kg', price: '₹680', total: '₹6,800' },
    ],
  },
  {
    id: 'ORD-2402', supplier: 'Daily Dairy Hub', supplierInitials: 'DD', supplierBg: 'bg-yellow-600/50',
    date: '20 May 2026', deliveryDate: '20 May 2026', items: '4 items', amount: '₹4,800',
    paymentStatus: 'Pending', paymentMethod: 'UPI', status: 'pending',
    orderItems: [
      { name: 'Full Cream Milk', qty: '50 L', price: '₹58', total: '₹2,900' },
      { name: 'Paneer', qty: '5 kg', price: '₹280', total: '₹1,400' },
    ],
  },
];

const filteredOrders = computed(() => {
  let list = [...orders];
  if (activeStatus.value !== 'all') list = list.filter((o) => o.status === activeStatus.value);
  if (search.value) {
    const q = search.value.toLowerCase();
    list = list.filter((o) => o.supplier.toLowerCase().includes(q) || o.id.toLowerCase().includes(q));
  }
  return list;
});
</script>

<style scoped>
.expand-enter-active, .expand-leave-active { transition: all 0.2s ease; overflow: hidden; }
.expand-enter-from, .expand-leave-to { opacity: 0; max-height: 0; }
.expand-enter-to, .expand-leave-from { max-height: 500px; }
</style>
