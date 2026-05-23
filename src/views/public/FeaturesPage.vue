<template>
  <div class="pt-24 pb-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="tag-cyan mb-4 inline-block">Platform Features</div>
        <h1 class="section-heading mb-4">Everything you need to<br /><span class="text-gradient">run procurement right</span></h1>
        <p class="section-subheading mx-auto">Supplr replaces spreadsheets, WhatsApp, and manual invoicing with one powerful platform.</p>
      </div>

      <!-- Feature tabs -->
      <div class="flex gap-2 justify-center mb-12 flex-wrap">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="px-5 py-2.5 rounded-xl font-medium text-sm transition-all"
          :class="activeTab === tab.id ? 'bg-brand-600 text-white shadow-neon' : 'bg-dark-700 text-slate-400 hover:text-white hover:bg-dark-600'"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Restaurant features -->
      <div v-if="activeTab === 'restaurant'" id="restaurants">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div class="tag-blue mb-4 inline-block">For Restaurants</div>
            <h2 class="font-display text-3xl font-bold text-white mb-4">Order smarter,<br />pay on time, grow faster</h2>
            <p class="text-slate-400 mb-8 leading-relaxed">
              Supplr gives restaurants complete control over procurement — from discovery to delivery to payment — in a single mobile-first app.
            </p>
            <div class="space-y-5">
              <div v-for="feat in restaurantFeatures" :key="feat.title" class="flex gap-4">
                <div :class="`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center shrink-0`">
                  <component :is="feat.icon" class="w-5 h-5" :class="feat.color" />
                </div>
                <div>
                  <div class="font-semibold text-white mb-1">{{ feat.title }}</div>
                  <div class="text-slate-400 text-sm leading-relaxed">{{ feat.desc }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- Flow diagram -->
          <div class="glass-card p-6 neon-border space-y-3">
            <div v-for="(step, i) in restaurantFlow" :key="step.label" class="flex items-center gap-4">
              <div class="flex flex-col items-center">
                <div :class="`w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center font-display font-bold text-brand-300`">
                  {{ i + 1 }}
                </div>
                <div v-if="i < restaurantFlow.length - 1" class="w-px h-6 bg-dark-500 my-1" />
              </div>
              <div class="flex-1 glass-card p-3">
                <div class="font-medium text-white text-sm">{{ step.label }}</div>
                <div class="text-slate-400 text-xs mt-0.5">{{ step.sub }}</div>
              </div>
              <component :is="step.icon" class="w-5 h-5 text-brand-400 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      <!-- Supplier features -->
      <div v-if="activeTab === 'supplier'" id="suppliers">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div class="glass-card p-6 space-y-3">
            <div v-for="(step, i) in supplierFlow" :key="step.label" class="flex items-center gap-4">
              <div class="flex flex-col items-center">
                <div class="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center font-display font-bold text-purple-300">
                  {{ i + 1 }}
                </div>
                <div v-if="i < supplierFlow.length - 1" class="w-px h-6 bg-dark-500 my-1" />
              </div>
              <div class="flex-1 glass-card p-3">
                <div class="font-medium text-white text-sm">{{ step.label }}</div>
                <div class="text-slate-400 text-xs mt-0.5">{{ step.sub }}</div>
              </div>
              <component :is="step.icon" class="w-5 h-5 text-purple-400 shrink-0" />
            </div>
          </div>
          <div>
            <div class="tag text-sm mb-4 inline-block bg-purple-600/20 text-purple-300 border border-purple-500/30">For Distributors</div>
            <h2 class="font-display text-3xl font-bold text-white mb-4">Manage your business<br />from one dashboard</h2>
            <p class="text-slate-400 mb-8 leading-relaxed">
              Supplr gives distributors a digital storefront and powerful tools to manage products, orders, customers, and payments effortlessly.
            </p>
            <div class="space-y-5">
              <div v-for="feat in supplierFeatures" :key="feat.title" class="flex gap-4">
                <div :class="`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center shrink-0`">
                  <component :is="feat.icon" class="w-5 h-5" :class="feat.color" />
                </div>
                <div>
                  <div class="font-semibold text-white mb-1">{{ feat.title }}</div>
                  <div class="text-slate-400 text-sm leading-relaxed">{{ feat.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Future expansion -->
      <div v-if="activeTab === 'future'">
        <div class="text-center mb-12">
          <h2 class="font-display text-3xl font-bold text-white mb-4">Built to expand beyond food</h2>
          <p class="text-slate-400 max-w-xl mx-auto">Supplr's architecture is designed to serve procurement across multiple industries.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-5">
          <div v-for="industry in futureIndustries" :key="industry.label" class="glass-card p-6 text-center hover:border-brand-500/30 transition-all hover:-translate-y-1">
            <div class="text-4xl mb-3">{{ industry.emoji }}</div>
            <div class="font-semibold text-white mb-2">{{ industry.label }}</div>
            <div class="text-slate-400 text-sm">{{ industry.desc }}</div>
            <div class="mt-3 tag-blue text-xs">{{ industry.status }}</div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="glass-card p-10 text-center mt-16 neon-border">
        <h2 class="font-display text-3xl font-bold text-white mb-4">Start using Supplr today</h2>
        <p class="text-slate-400 mb-7">Free to start. No credit card required.</p>
        <RouterLink to="/register" class="btn-primary text-base px-8 py-4 inline-flex">
          Get Started Free <ArrowRight class="w-5 h-5" />
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import {
  Search, ShoppingCart, CreditCard, BarChart3, Bell, FileText,
  Package, Users, Wallet, TrendingUp, Star, ArrowRight,
  CheckCircle2, Truck, Store,
} from 'lucide-vue-next';

const activeTab = ref('restaurant');

const tabs = [
  { id: 'restaurant', label: '🍽️ For Restaurants' },
  { id: 'supplier', label: '🚚 For Distributors' },
  { id: 'future', label: '🚀 Coming Soon' },
];

const restaurantFeatures = [
  { title: 'Supplier Discovery', desc: 'Search and filter verified suppliers by product category, location, and rating.', icon: Search, bg: 'bg-brand-600/10', color: 'text-brand-400' },
  { title: 'Smart Ordering', desc: 'Place repeat orders in seconds. Save favourite products and quantities.', icon: ShoppingCart, bg: 'bg-cyan-600/10', color: 'text-cyan-400' },
  { title: 'Credit Management', desc: 'Track credit limits, outstanding dues, and payment schedules in one place.', icon: Wallet, bg: 'bg-yellow-600/10', color: 'text-yellow-400' },
  { title: 'Invoice History', desc: 'All invoices stored digitally, searchable, and downloadable as PDF.', icon: FileText, bg: 'bg-purple-600/10', color: 'text-purple-400' },
];

const restaurantFlow = [
  { label: 'Search for suppliers near you', sub: 'Filter by category, price, and rating', icon: Search },
  { label: 'Compare products and pricing', sub: 'Side-by-side comparison across suppliers', icon: TrendingUp },
  { label: 'Place your order digitally', sub: 'One-click repeat ordering available', icon: ShoppingCart },
  { label: 'Pay securely in-app', sub: 'UPI, cards, net banking supported', icon: CreditCard },
  { label: 'Track credit and invoices', sub: 'Complete ledger and payment history', icon: BarChart3 },
];

const supplierFeatures = [
  { title: 'Digital Storefront', desc: 'List all products with photos, pricing, and live availability.', icon: Store, bg: 'bg-purple-600/10', color: 'text-purple-400' },
  { title: 'Order Management', desc: 'Receive, confirm, and track all incoming orders in real time.', icon: Package, bg: 'bg-brand-600/10', color: 'text-brand-400' },
  { title: 'Customer Management', desc: 'View order history and maintain restaurant relationships.', icon: Users, bg: 'bg-green-600/10', color: 'text-green-400' },
  { title: 'Revenue Analytics', desc: 'Track earnings, top customers, and product performance.', icon: TrendingUp, bg: 'bg-orange-600/10', color: 'text-orange-400' },
];

const supplierFlow = [
  { label: 'List your products', sub: 'Upload catalogue with pricing', icon: Package },
  { label: 'Receive digital orders', sub: 'Instant notifications on new orders', icon: Bell },
  { label: 'Manage customers', sub: 'View relationships and order history', icon: Users },
  { label: 'Track all payments', sub: 'Monitor dues, credits, and receipts', icon: CreditCard },
  { label: 'Grow your business', sub: 'Expand reach across the city', icon: TrendingUp },
];

const futureIndustries = [
  { label: 'Food & Beverage', emoji: '🍽️', desc: 'Restaurants, hotels, cafes, cloud kitchens', status: 'Live Now' },
  { label: 'Retail', emoji: '🛒', desc: 'Supermarkets, convenience stores, kirana shops', status: 'Coming Soon' },
  { label: 'Construction', emoji: '🏗️', desc: 'Materials, tools, contractor supplies', status: 'Planned' },
  { label: 'Events', emoji: '🎪', desc: 'Venues, catering, event equipment', status: 'Planned' },
  { label: 'Healthcare', emoji: '🏥', desc: 'Pharma, medical equipment, lab supplies', status: 'Planned' },
  { label: 'Manufacturing', emoji: '🏭', desc: 'Raw materials, industrial components', status: 'Planned' },
];
</script>
