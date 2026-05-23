<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">Dispute Management</h1>
      <p class="text-slate-400 text-sm mt-1">Resolve conflicts between restaurants and suppliers</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="s in stats" :key="s.label" class="metric-card"><div class="font-display text-2xl font-bold mb-0.5" :class="s.color">{{ s.value }}</div><div class="text-slate-400 text-sm">{{ s.label }}</div></div>
    </div>

    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search disputes..." class="input-field pl-10" />
      </div>
      <select v-model="priorityFilter" class="input-field sm:w-36">
        <option value="">All Priority</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
      <select v-model="statusFilter" class="input-field sm:w-36">
        <option value="">All Status</option>
        <option value="open">Open</option>
        <option value="in_review">In Review</option>
        <option value="resolved">Resolved</option>
      </select>
    </div>

    <div class="space-y-4">
      <div v-for="dispute in filteredDisputes" :key="dispute.id" class="glass-card p-5" :class="dispute.priority === 'High' ? 'border-red-500/20' : ''">
        <div class="flex flex-col md:flex-row md:items-start gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-2 flex-wrap mb-2">
              <span class="font-mono text-brand-300 text-sm font-medium">{{ dispute.id }}</span>
              <span class="tag text-xs" :class="priorityClass(dispute.priority)">{{ dispute.priority }} Priority</span>
              <span class="tag text-xs" :class="statusClass(dispute.status)">{{ dispute.status.replace('_', ' ') }}</span>
            </div>
            <h3 class="font-semibold text-white mb-1">{{ dispute.title }}</h3>
            <p class="text-slate-400 text-sm mb-3">{{ dispute.description }}</p>
            <div class="flex flex-wrap gap-4 text-xs text-slate-400">
              <div>Restaurant: <span class="text-white">{{ dispute.restaurant }}</span></div>
              <div>Supplier: <span class="text-white">{{ dispute.supplier }}</span></div>
              <div>Amount: <span class="text-white font-semibold">{{ dispute.amount }}</span></div>
              <div>Raised: <span class="text-white">{{ dispute.raised }}</span></div>
            </div>
          </div>
          <div class="flex flex-col gap-2 shrink-0">
            <button v-if="dispute.status === 'open'" class="btn-primary text-xs py-2 px-4 justify-center">Take Action</button>
            <button v-if="dispute.status !== 'resolved'" class="btn-secondary text-xs py-2 px-4 justify-center">Mark Resolved</button>
            <button class="btn-ghost text-xs px-4 py-2">View Details</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search } from 'lucide-vue-next';

const search = ref('');
const priorityFilter = ref('');
const statusFilter = ref('');

const stats = [
  { value: '3', label: 'Open Disputes', color: 'text-red-400' },
  { value: '2', label: 'In Review', color: 'text-yellow-400' },
  { value: '48', label: 'Resolved (All Time)', color: 'text-green-400' },
  { value: '1.2 days', label: 'Avg Resolution Time', color: 'text-white' },
];

const priorityClass = (p) => ({
  High: 'bg-red-500/10 text-red-400 border border-red-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  Low: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
}[p] || '');

const statusClass = (s) => ({
  open: 'bg-red-500/10 text-red-400 border border-red-500/20',
  in_review: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  resolved: 'bg-green-500/10 text-green-400 border border-green-500/20',
}[s] || '');

const disputes = [
  { id: 'DIS-004', priority: 'High', status: 'open', title: 'Payment not received after delivered order', description: 'Sea View Hotel claims they paid ₹22,400 via UPI on 21 May but Aqua Fresh has not received the payment. Bank statement provided by restaurant shows transaction.', restaurant: 'Sea View Hotel', supplier: 'Aqua Fresh Distributors', amount: '₹22,400', raised: '23 May 2026' },
  { id: 'DIS-003', priority: 'Medium', status: 'in_review', title: 'Wrong products delivered — quality complaint', description: 'Spice Hut ordered Tiger Prawns XL but received Medium grade. Quality photos submitted. Supplier disputes the claim.', restaurant: 'Spice Hut', supplier: 'Kerala Seafood Co.', amount: '₹8,200', raised: '20 May 2026' },
  { id: 'DIS-002', priority: 'Low', status: 'open', title: 'Overcharged on invoice vs agreed price', description: 'Bay Leaf Bistro was quoted ₹32/kg for tomatoes but billed at ₹38/kg. Difference of ₹1,500 disputed.', restaurant: 'Bay Leaf Bistro', supplier: 'Fresh Farms Kerala', amount: '₹1,500', raised: '18 May 2026' },
  { id: 'DIS-001', priority: 'Medium', status: 'resolved', title: 'Late delivery penalty dispute', description: 'Grand Kitchen claimed delivery was 2 days late causing losses. Supplier provided delivery proof. Resolved with partial credit.', restaurant: 'Grand Kitchen', supplier: 'Kochi Meats', amount: '₹5,000', raised: '10 May 2026' },
];

const filteredDisputes = computed(() => {
  let list = [...disputes];
  if (priorityFilter.value) list = list.filter((d) => d.priority === priorityFilter.value);
  if (statusFilter.value) list = list.filter((d) => d.status === statusFilter.value);
  if (search.value) list = list.filter((d) => d.title.toLowerCase().includes(search.value.toLowerCase()) || d.id.toLowerCase().includes(search.value.toLowerCase()));
  return list;
});
</script>
