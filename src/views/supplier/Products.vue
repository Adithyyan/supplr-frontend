<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Products</h1>
        <p class="text-slate-400 text-sm mt-1">Manage your product catalogue and pricing</p>
      </div>
      <button class="btn-primary text-sm w-fit" @click="showAddModal = true">
        <Plus class="w-4 h-4" /> Add Product
      </button>
    </div>

    <!-- Search + filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input v-model="search" type="text" placeholder="Search products..." class="input-field pl-10" />
      </div>
      <select v-model="categoryFilter" class="input-field sm:w-44">
        <option value="">All Categories</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      <select v-model="availFilter" class="input-field sm:w-40">
        <option value="">All Status</option>
        <option value="available">Available</option>
        <option value="unavailable">Out of Stock</option>
      </select>
    </div>

    <!-- Product grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="glass-card p-5 hover:border-purple-500/30 transition-all"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="w-12 h-12 rounded-xl text-2xl flex items-center justify-center bg-dark-700">
            {{ product.emoji }}
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs px-2 py-0.5 rounded-full border" :class="product.available ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'">
              {{ product.available ? 'In Stock' : 'Out of Stock' }}
            </span>
            <button class="p-1.5 rounded-lg hover:bg-dark-700 text-slate-400 hover:text-white transition-colors" @click="editProduct = product; showAddModal = true">
              <Edit2 class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div class="font-semibold text-white mb-0.5">{{ product.name }}</div>
        <div class="text-slate-400 text-xs mb-3">{{ product.category }} · {{ product.unit }}</div>
        <div class="flex items-end justify-between">
          <div>
            <div class="font-display text-xl font-bold text-white">{{ product.price }}</div>
            <div class="text-slate-500 text-xs">per {{ product.unitLabel }}</div>
          </div>
          <div class="text-right">
            <div class="text-slate-400 text-xs">Min. order</div>
            <div class="text-white text-sm font-medium">{{ product.minOrder }}</div>
          </div>
        </div>
        <div class="mt-3 pt-3 border-t border-dark-600/40 flex items-center justify-between text-xs text-slate-400">
          <span>{{ product.orders }} orders this month</span>
          <span class="text-purple-400 font-medium">{{ product.revenue }}</span>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <Transition name="modal">
      <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" @click.self="showAddModal = false; editProduct = null">
        <div class="glass-card w-full max-w-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <h2 class="font-display text-xl font-bold text-white">{{ editProduct ? 'Edit Product' : 'Add New Product' }}</h2>
            <button class="p-2 rounded-xl hover:bg-dark-700 text-slate-400 hover:text-white" @click="showAddModal = false; editProduct = null">
              <X class="w-5 h-5" />
            </button>
          </div>
          <div class="space-y-4">
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">Product Name</label>
              <input v-model="newProduct.name" type="text" placeholder="e.g. Fresh Prawns (Large)" class="input-field" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">Category</label>
                <select v-model="newProduct.category" class="input-field">
                  <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
                </select>
              </div>
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">Price (₹)</label>
                <input v-model="newProduct.price" type="number" placeholder="0.00" class="input-field" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">Unit</label>
                <select v-model="newProduct.unit" class="input-field">
                  <option>per kg</option>
                  <option>per litre</option>
                  <option>per piece</option>
                  <option>per dozen</option>
                  <option>per box</option>
                </select>
              </div>
              <div>
                <label class="block text-slate-300 text-sm font-medium mb-2">Min. Order</label>
                <input v-model="newProduct.minOrder" type="text" placeholder="e.g. 5 kg" class="input-field" />
              </div>
            </div>
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">Description</label>
              <textarea v-model="newProduct.description" rows="2" class="input-field resize-none" placeholder="Product description..." />
            </div>
            <div class="flex items-center gap-3">
              <button class="btn-primary flex-1 justify-center" @click="showAddModal = false">
                {{ editProduct ? 'Update Product' : 'Add Product' }}
              </button>
              <button class="btn-secondary px-4" @click="showAddModal = false; editProduct = null">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import { Plus, Search, Edit2, X } from 'lucide-vue-next';

const search = ref('');
const categoryFilter = ref('');
const availFilter = ref('');
const showAddModal = ref(false);
const editProduct = ref(null);

const categories = ['Seafood', 'Vegetables', 'Meat & Poultry', 'Dairy', 'Dry Goods', 'Beverages'];

const newProduct = reactive({ name: '', category: 'Seafood', price: '', unit: 'per kg', minOrder: '', description: '' });

const products = [
  { id: 1, name: 'Fresh Prawns (Large)', emoji: '🦐', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹480', minOrder: '5 kg', available: true, orders: 42, revenue: '₹96,000' },
  { id: 2, name: 'Karimeen (Pearl Spot)', emoji: '🐟', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹620', minOrder: '3 kg', available: true, orders: 28, revenue: '₹72,500' },
  { id: 3, name: 'Tiger Prawns (XL)', emoji: '🦞', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹780', minOrder: '5 kg', available: true, orders: 18, revenue: '₹58,000' },
  { id: 4, name: 'Squid (Cleaned)', emoji: '🦑', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹320', minOrder: '5 kg', available: true, orders: 36, revenue: '₹38,400' },
  { id: 5, name: 'Pomfret (Medium)', emoji: '🐠', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹520', minOrder: '3 kg', available: false, orders: 14, revenue: '₹24,800' },
  { id: 6, name: 'Crab (Live)', emoji: '🦀', category: 'Seafood', unit: 'per kg', unitLabel: 'kg', price: '₹640', minOrder: '2 kg', available: true, orders: 22, revenue: '₹44,800' },
];

const filteredProducts = computed(() => {
  let list = [...products];
  if (search.value) list = list.filter((p) => p.name.toLowerCase().includes(search.value.toLowerCase()));
  if (categoryFilter.value) list = list.filter((p) => p.category === categoryFilter.value);
  if (availFilter.value === 'available') list = list.filter((p) => p.available);
  if (availFilter.value === 'unavailable') list = list.filter((p) => !p.available);
  return list;
});
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
