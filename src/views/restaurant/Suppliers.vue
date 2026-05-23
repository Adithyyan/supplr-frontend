<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="font-display text-2xl font-bold text-white">Find Suppliers</h1>
        <p class="text-slate-400 text-sm mt-1">Discover and connect with verified suppliers near you</p>
      </div>
    </div>

    <!-- Search + filters -->
    <div class="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search suppliers, products..."
          class="input-field pl-10"
        />
      </div>
      <select v-model="selectedCategory" class="input-field sm:w-44">
        <option value="">All Categories</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
      <select v-model="sortBy" class="input-field sm:w-40">
        <option value="rating">Sort: Rating</option>
        <option value="price">Sort: Price</option>
        <option value="distance">Sort: Distance</option>
      </select>
    </div>

    <!-- Category pills -->
    <div class="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      <button
        v-for="cat in ['All', ...categories]"
        :key="cat"
        class="px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0"
        :class="activeCategory === cat ? 'bg-brand-600 text-white' : 'bg-dark-700 text-slate-400 hover:text-white'"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Supplier grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      <div
        v-for="supplier in filteredSuppliers"
        :key="supplier.id"
        class="glass-card p-5 hover:border-brand-500/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        @click="selectedSupplier = supplier"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-display font-bold text-lg" :class="supplier.bg">
              {{ supplier.initials }}
            </div>
            <div>
              <div class="font-semibold text-white">{{ supplier.name }}</div>
              <div class="text-slate-400 text-xs">{{ supplier.location }}</div>
            </div>
          </div>
          <div class="flex items-center gap-1">
            <Star class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span class="text-white text-sm font-medium">{{ supplier.rating }}</span>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 mb-4">
          <span
            v-for="tag in supplier.tags"
            :key="tag"
            class="text-xs px-2 py-0.5 rounded-full bg-dark-700 text-slate-300"
          >
            {{ tag }}
          </span>
        </div>

        <div class="flex items-center justify-between text-sm">
          <div class="text-slate-400">Min. order: <span class="text-white">{{ supplier.minOrder }}</span></div>
          <div class="flex items-center gap-1.5 text-green-400">
            <div class="w-1.5 h-1.5 bg-green-400 rounded-full" />
            <span class="text-xs">{{ supplier.deliveryTime }}</span>
          </div>
        </div>

        <div class="flex gap-2 mt-4">
          <button
            class="flex-1 py-2 rounded-xl bg-brand-600/20 text-brand-300 border border-brand-500/30 text-sm font-medium hover:bg-brand-600/40 transition-colors"
            @click.stop="selectedSupplier = supplier"
          >
            View Products
          </button>
          <button
            class="flex-1 py-2 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-500 transition-colors"
            @click.stop
          >
            Order Now
          </button>
        </div>
      </div>
    </div>

    <!-- Supplier detail modal -->
    <Transition name="modal">
      <div v-if="selectedSupplier" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" @click.self="selectedSupplier = null">
        <div class="glass-card w-full max-w-2xl p-6 max-h-[85vh] overflow-y-auto">
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl" :class="selectedSupplier.bg">
                {{ selectedSupplier.initials }}
              </div>
              <div>
                <h2 class="font-display text-xl font-bold text-white">{{ selectedSupplier.name }}</h2>
                <div class="flex items-center gap-2 mt-0.5">
                  <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span class="text-white font-medium">{{ selectedSupplier.rating }}</span>
                  <span class="text-slate-400 text-sm">· {{ selectedSupplier.location }}</span>
                </div>
              </div>
            </div>
            <button class="p-2 rounded-xl hover:bg-dark-700 text-slate-400 hover:text-white transition-colors" @click="selectedSupplier = null">
              <X class="w-5 h-5" />
            </button>
          </div>

          <div class="space-y-4">
            <div v-for="product in selectedSupplier.products" :key="product.name" class="flex items-center justify-between p-4 rounded-xl bg-dark-700/50">
              <div>
                <div class="font-medium text-white">{{ product.name }}</div>
                <div class="text-slate-400 text-sm">{{ product.unit }}</div>
              </div>
              <div class="flex items-center gap-3">
                <div class="text-white font-semibold">{{ product.price }}</div>
                <button class="btn-primary text-xs py-2 px-4">Add</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search, Star, X } from 'lucide-vue-next';

const searchQuery = ref('');
const selectedCategory = ref('');
const sortBy = ref('rating');
const activeCategory = ref('All');
const selectedSupplier = ref(null);

const categories = ['Seafood', 'Vegetables', 'Meat & Poultry', 'Dairy', 'Dry Goods', 'Beverages'];

const suppliers = [
  {
    id: 1, name: 'Kerala Seafood Co.', initials: 'KS', bg: 'bg-brand-600/60',
    location: 'Fort Kochi', rating: 4.8, tags: ['Seafood', 'Fresh'], minOrder: '₹2,000',
    deliveryTime: 'Same day', category: 'Seafood',
    products: [
      { name: 'Fresh Prawns (L)', unit: 'per kg', price: '₹480' },
      { name: 'Karimeen (Pearl Spot)', unit: 'per kg', price: '₹620' },
      { name: 'Squid', unit: 'per kg', price: '₹320' },
    ],
  },
  {
    id: 2, name: 'Fresh Farms Kerala', initials: 'FF', bg: 'bg-green-600/60',
    location: 'Thrissur', rating: 4.6, tags: ['Vegetables', 'Organic', 'Daily'], minOrder: '₹500',
    deliveryTime: 'Next day', category: 'Vegetables',
    products: [
      { name: 'Tomatoes', unit: 'per kg', price: '₹35' },
      { name: 'Onions', unit: 'per kg', price: '₹28' },
      { name: 'Curry Leaves', unit: 'per bunch', price: '₹15' },
    ],
  },
  {
    id: 3, name: 'Kochi Premium Meats', initials: 'KM', bg: 'bg-orange-600/60',
    location: 'Edapally', rating: 4.5, tags: ['Chicken', 'Mutton', 'FSSAI'], minOrder: '₹3,000',
    deliveryTime: 'Same day', category: 'Meat & Poultry',
    products: [
      { name: 'Broiler Chicken', unit: 'per kg', price: '₹185' },
      { name: 'Mutton', unit: 'per kg', price: '₹680' },
      { name: 'Beef', unit: 'per kg', price: '₹340' },
    ],
  },
  {
    id: 4, name: 'Daily Dairy Hub', initials: 'DD', bg: 'bg-yellow-600/60',
    location: 'Kakkanad', rating: 4.7, tags: ['Milk', 'Paneer', 'Curd'], minOrder: '₹800',
    deliveryTime: 'Early morning', category: 'Dairy',
    products: [
      { name: 'Full Cream Milk', unit: 'per litre', price: '₹58' },
      { name: 'Paneer', unit: 'per kg', price: '₹280' },
      { name: 'Curd', unit: 'per litre', price: '₹52' },
    ],
  },
  {
    id: 5, name: 'Spice Route Trading', initials: 'SR', bg: 'bg-red-600/60',
    location: 'MG Road', rating: 4.4, tags: ['Spices', 'Wholesale', 'Bulk'], minOrder: '₹1,500',
    deliveryTime: '2 days', category: 'Dry Goods',
    products: [
      { name: 'Kerala Black Pepper', unit: 'per kg', price: '₹650' },
      { name: 'Cardamom', unit: 'per 100g', price: '₹180' },
      { name: 'Turmeric Powder', unit: 'per kg', price: '₹120' },
    ],
  },
  {
    id: 6, name: 'Aqua Fresh Distributors', initials: 'AQ', bg: 'bg-cyan-600/60',
    location: 'Willingdon Island', rating: 4.9, tags: ['Seafood', 'Frozen', 'Export Quality'], minOrder: '₹5,000',
    deliveryTime: 'Same day', category: 'Seafood',
    products: [
      { name: 'Tiger Prawns (XL)', unit: 'per kg', price: '₹780' },
      { name: 'Pomfret', unit: 'per kg', price: '₹520' },
      { name: 'Crab', unit: 'per kg', price: '₹640' },
    ],
  },
];

const filteredSuppliers = computed(() => {
  let list = [...suppliers];
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    list = list.filter((s) => s.name.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q)));
  }
  if (activeCategory.value !== 'All') {
    list = list.filter((s) => s.category === activeCategory.value);
  }
  if (sortBy.value === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
});
</script>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
