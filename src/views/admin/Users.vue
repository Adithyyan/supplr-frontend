<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-display text-2xl font-bold text-white">User Management</h1>
      <p class="text-slate-400 text-sm mt-1">Approve, manage and monitor all platform users</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="s in stats" :key="s.label" class="metric-card">
        <div class="font-display text-2xl font-bold mb-0.5" :class="s.color">{{ s.value }}</div>
        <div class="text-slate-400 text-sm">{{ s.label }}</div>
      </div>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search users..." class="input-field pl-10" />
      </div>
      <select v-model="roleFilter" class="input-field sm:w-36">
        <option value="">All Roles</option>
        <option value="restaurant">Restaurant</option>
        <option value="supplier">Supplier</option>
        <option value="admin">Admin</option>
      </select>
      <select v-model="statusFilter" class="input-field sm:w-36">
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="pending">Pending</option>
        <option value="suspended">Suspended</option>
      </select>
    </div>

    <!-- Users table -->
    <div class="glass-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-dark-600/50 bg-dark-800/50">
              <th class="text-left px-5 py-4 text-slate-400 font-medium">User</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden md:table-cell">Role</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden lg:table-cell">Joined</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium hidden sm:table-cell">Orders</th>
              <th class="text-left px-5 py-4 text-slate-400 font-medium">Status</th>
              <th class="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id" class="border-b border-dark-600/20 hover:bg-dark-700/20 transition-colors">
              <td class="px-5 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600/50 to-purple-600/50 flex items-center justify-center text-white text-xs font-bold shrink-0">{{ user.initials }}</div>
                  <div>
                    <div class="font-medium text-white">{{ user.name }}</div>
                    <div class="text-slate-500 text-xs">{{ user.email }}</div>
                  </div>
                </div>
              </td>
              <td class="px-5 py-4 hidden md:table-cell">
                <span class="tag text-xs capitalize" :class="roleClass(user.role)">{{ user.role }}</span>
              </td>
              <td class="px-5 py-4 text-slate-300 text-xs hidden lg:table-cell">{{ user.joined }}</td>
              <td class="px-5 py-4 text-slate-300 hidden sm:table-cell">{{ user.orders }}</td>
              <td class="px-5 py-4">
                <span class="text-xs px-2.5 py-1 rounded-full border" :class="getStatusClass(user.status)">{{ user.status }}</span>
              </td>
              <td class="px-5 py-4">
                <div class="flex items-center gap-1">
                  <button v-if="user.status === 'pending'" class="py-1.5 px-2.5 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-xs hover:bg-green-500/30 transition-colors">Approve</button>
                  <button v-if="user.status === 'active'" class="py-1.5 px-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-xs hover:bg-red-500/20 transition-colors">Suspend</button>
                  <button v-if="user.status === 'suspended'" class="py-1.5 px-2.5 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20 text-xs hover:bg-green-500/20 transition-colors">Restore</button>
                </div>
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
const roleFilter = ref('');
const statusFilter = ref('');

const stats = [
  { value: '1,248', label: 'Total Users', color: 'text-white' },
  { value: '842', label: 'Restaurants', color: 'text-brand-300' },
  { value: '398', label: 'Suppliers', color: 'text-purple-300' },
  { value: '8', label: 'Pending Approval', color: 'text-yellow-400' },
];

const roleClass = (role) => {
  if (role === 'restaurant') return 'bg-brand-600/20 text-brand-300 border border-brand-500/30';
  if (role === 'supplier') return 'bg-purple-600/20 text-purple-300 border border-purple-500/30';
  return 'bg-rose-600/20 text-rose-300 border border-rose-500/30';
};

const users = [
  { id: 1, name: 'The Grand Kitchen', initials: 'GK', email: 'grandkitchen@demo.com', role: 'restaurant', joined: '12 Jan 2026', orders: 18, status: 'active' },
  { id: 2, name: 'Kerala Seafood Co.', initials: 'KS', email: 'ksco@demo.com', role: 'supplier', joined: '5 Jan 2026', orders: 142, status: 'active' },
  { id: 3, name: 'Spice Garden Restaurant', initials: 'SG', email: 'spicegarden@demo.com', role: 'restaurant', joined: '23 May 2026', orders: 0, status: 'pending' },
  { id: 4, name: 'Kerala Organic Farms', initials: 'KO', email: 'kofarns@demo.com', role: 'supplier', joined: '23 May 2026', orders: 0, status: 'pending' },
  { id: 5, name: 'Sea View Hotel', initials: 'SV', email: 'seaview@demo.com', role: 'restaurant', joined: '20 Feb 2026', orders: 15, status: 'active' },
  { id: 6, name: 'Bad Actor Restaurant', initials: 'BA', email: 'badactor@demo.com', role: 'restaurant', joined: '1 Mar 2026', orders: 3, status: 'suspended' },
];

const filteredUsers = computed(() => {
  let list = [...users];
  if (search.value) list = list.filter((u) => u.name.toLowerCase().includes(search.value.toLowerCase()) || u.email.toLowerCase().includes(search.value.toLowerCase()));
  if (roleFilter.value) list = list.filter((u) => u.role === roleFilter.value);
  if (statusFilter.value) list = list.filter((u) => u.status === statusFilter.value);
  return list;
});
</script>
