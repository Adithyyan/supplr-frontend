<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Orders</h1>
      <p class="text-slate-400 text-sm mt-1">Receive and manage incoming orders from restaurants</p>
    </div>

    <!-- Status tabs -->
    <div class="flex gap-2 overflow-x-auto pb-1">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0 flex items-center gap-2"
        :class="activeTab === tab.value ? 'bg-purple-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span v-if="tab.count" class="bg-white/20 text-xs px-1.5 py-0.5 rounded-full">{{ tab.count }}</span>
      </button>
    </div>

    <!-- Orders list -->
    <div class="space-y-4">
      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="glass-card p-5 hover:border-purple-500/20 transition-all"
      >
        <div class="flex flex-col md:flex-row md:items-start gap-4">
          <div class="flex items-center gap-3 flex-1">
            <div class="w-11 h-11 rounded-xl bg-brand-600/30 flex items-center justify-center text-brand-300 font-bold">
              {{ order.restaurantInitials }}
            </div>
            <div>
              <div class="font-semibold text-white">{{ order.restaurant }}</div>
              <div class="text-slate-400 text-xs mt-0.5">{{ order.id }} · {{ order.time }}</div>
            </div>
          </div>

          <div class="flex flex-wrap gap-4 md:gap-8 items-center">
            <div>
              <div class="text-slate-400 text-xs mb-0.5">Items</div>
              <div class="text-white font-medium">{{ order.itemCount }} items</div>
            </div>
            <div>
              <div class="text-slate-400 text-xs mb-0.5">Amount</div>
              <div class="text-white font-semibold">{{ order.amount }}</div>
            </div>
            <div>
              <div class="text-slate-400 text-xs mb-0.5">Payment</div>
              <div class="text-white text-sm">{{ order.paymentMethod }}</div>
            </div>
            <span class="text-xs px-3 py-1 rounded-full border font-medium" :class="getStatusClass(order.status)">
              {{ order.status }}
            </span>
          </div>

          <!-- Actions based on status -->
          <div class="flex gap-2 shrink-0">
            <template v-if="order.status === 'pending'">
              <button
                class="py-2 px-4 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 text-sm font-medium hover:bg-green-500/30 transition-colors"
                @click="updateStatus(order.id, 'confirmed')"
              >
                Accept
              </button>
              <button
                class="py-2 px-4 rounded-xl bg-dark-700 text-slate-400 border border-dark-500 text-sm font-medium hover:bg-dark-600 transition-colors"
                @click="updateStatus(order.id, 'cancelled')"
              >
                Decline
              </button>
            </template>
            <template v-else-if="order.status === 'confirmed'">
              <button
                class="py-2 px-4 rounded-xl bg-brand-600/20 text-brand-300 border border-brand-500/30 text-sm font-medium hover:bg-brand-600/30 transition-colors"
                @click="updateStatus(order.id, 'delivered')"
              >
                Mark Delivered
              </button>
            </template>
            <button class="p-2 rounded-xl hover:bg-dark-700 text-slate-400 hover:text-white transition-colors" @click="expanded = expanded === order.id ? null : order.id">
              <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': expanded === order.id }" />
            </button>
          </div>
        </div>

        <!-- Expanded items -->
        <Transition name="expand">
          <div v-if="expanded === order.id" class="mt-4 pt-4 border-t border-dark-600/40">
            <div class="space-y-2">
              <div v-for="item in order.items" :key="item.name" class="flex items-center justify-between text-sm p-3 rounded-lg bg-dark-700/40">
                <span class="text-slate-300">{{ item.name }}</span>
                <span class="text-slate-400">{{ item.qty }}</span>
                <span class="text-white font-medium">{{ item.total }}</span>
              </div>
            </div>
            <div v-if="order.note" class="mt-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-xs">
              📝 Note: {{ order.note }}
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import { ChevronDown } from 'lucide-vue-next';
import { getStatusClass } from '@/utils/helpers';

const activeTab = ref('all');
const expanded = ref(null);

const tabs = [
  { value: 'all', label: 'All Orders', count: null },
  { value: 'pending', label: 'Pending', count: 3 },
  { value: 'confirmed', label: 'Processing', count: 5 },
  { value: 'delivered', label: 'Delivered', count: null },
  { value: 'cancelled', label: 'Cancelled', count: null },
];

const orders = reactive([
  {
    id: 'ORD-2408', restaurant: 'Bay Leaf Bistro', restaurantInitials: 'BB', time: '1 hr ago',
    itemCount: 2, amount: '₹5,900', paymentMethod: 'UPI', status: 'pending',
    items: [
      { name: 'Fresh Prawns (L)', qty: '8 kg', total: '₹3,840' },
      { name: 'Squid', qty: '6 kg', total: '₹1,920' },
    ],
    note: 'Please clean the squid before delivery.',
  },
  {
    id: 'ORD-2407', restaurant: 'Spice Hut', restaurantInitials: 'SH', time: '25 min ago',
    itemCount: 5, amount: '₹14,600', paymentMethod: 'Credit (15 days)', status: 'pending',
    items: [
      { name: 'Tiger Prawns (XL)', qty: '10 kg', total: '₹7,800' },
      { name: 'Karimeen', qty: '8 kg', total: '₹4,960' },
      { name: 'Pomfret', qty: '4 kg', total: '₹2,080' },
    ],
    note: null,
  },
  {
    id: 'ORD-2406', restaurant: 'The Grand Kitchen', restaurantInitials: 'GK', time: '3 hrs ago',
    itemCount: 3, amount: '₹8,200', paymentMethod: 'Net Banking', status: 'confirmed',
    items: [
      { name: 'Crab (Live)', qty: '5 kg', total: '₹3,200' },
      { name: 'Karimeen', qty: '6 kg', total: '₹3,720' },
      { name: 'Squid', qty: '4 kg', total: '₹1,280' },
    ],
    note: null,
  },
  {
    id: 'ORD-2405', restaurant: 'Sea View Hotel', restaurantInitials: 'SV', time: 'Yesterday',
    itemCount: 4, amount: '₹22,400', paymentMethod: 'UPI', status: 'delivered',
    items: [
      { name: 'Tiger Prawns (XL)', qty: '15 kg', total: '₹11,700' },
      { name: 'Pomfret', qty: '10 kg', total: '₹5,200' },
      { name: 'Fresh Prawns (L)', qty: '12 kg', total: '₹5,760' },
    ],
    note: null,
  },
]);

const updateStatus = (id, status) => {
  const order = orders.find((o) => o.id === id);
  if (order) order.status = status;
};

const filteredOrders = computed(() => (activeTab.value === 'all' ? orders : orders.filter((o) => o.status === activeTab.value)));
</script>

<style scoped>
.expand-enter-active, .expand-leave-active { transition: all 0.2s ease; overflow: hidden; }
.expand-enter-from, .expand-leave-to { opacity: 0; max-height: 0; }
.expand-enter-to, .expand-leave-from { max-height: 400px; }
</style>
