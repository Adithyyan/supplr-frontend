<template>
  <div class="overflow-hidden">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center pt-20 pb-16 bg-mesh">
      <!-- Background grid -->
      <div class="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />
      <!-- Glow orbs -->
      <div class="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div class="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-neon-purple/8 rounded-full blur-3xl pointer-events-none" />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 tag-cyan mb-6 animate-fade-in">
          <span class="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse" />
          B2B Procurement Platform · Now in Kochi
        </div>

        <h1 class="section-heading text-5xl md:text-6xl lg:text-7xl mb-6 animate-slide-up">
          Procurement<br />
          <span class="text-gradient">Made Simple</span>
        </h1>

        <p class="section-subheading mx-auto mb-10 animate-slide-up animate-delay-100">
          Connect businesses with suppliers through digital ordering,<br class="hidden md:block" />
          payments, and credit tracking — all in one platform.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up animate-delay-200">
          <RouterLink to="/register" class="btn-primary text-base px-8 py-4 w-full sm:w-auto justify-center">
            Start Free Trial
            <ArrowRight class="w-5 h-5" />
          </RouterLink>
          <RouterLink to="/features" class="btn-secondary text-base px-8 py-4 w-full sm:w-auto justify-center">
            <Play class="w-5 h-5" />
            See How It Works
          </RouterLink>
        </div>

        <!-- Stats bar -->
        <div class="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto animate-slide-up animate-delay-300">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div class="font-display text-2xl md:text-3xl font-bold text-white mb-1">{{ stat.value }}</div>
            <div class="text-slate-400 text-xs md:text-sm">{{ stat.label }}</div>
          </div>
        </div>

        <!-- Dashboard preview -->
        <div class="mt-16 relative max-w-5xl mx-auto animate-slide-up animate-delay-400">
          <div class="glass-card neon-border p-2 md:p-3 shadow-neon-lg">
            <div class="bg-dark-800 rounded-xl overflow-hidden">
              <!-- Fake browser bar -->
              <div class="flex items-center gap-2 px-4 py-3 border-b border-dark-600/50 bg-dark-900/50">
                <div class="flex gap-1.5">
                  <div class="w-3 h-3 rounded-full bg-red-500/60" />
                  <div class="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div class="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div class="flex-1 bg-dark-700 rounded-md h-6 max-w-xs mx-auto flex items-center justify-center">
                  <span class="text-slate-500 text-xs font-mono">app.supplr.in/restaurant/dashboard</span>
                </div>
              </div>
              <!-- Dashboard mockup -->
              <DashboardPreview />
            </div>
          </div>
          <div class="absolute -inset-4 bg-brand-600/5 rounded-3xl blur-xl -z-10" />
        </div>
      </div>
    </section>

    <!-- Problem Section -->
    <section class="py-20 md:py-28 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="tag-blue mb-4 inline-block">The Problem</div>
          <h2 class="section-heading mb-4">Restaurant procurement<br />is still stuck in the past</h2>
          <p class="section-subheading mx-auto">
            Manual, fragmented, and error-prone — costing restaurants time and money every single day.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-for="(problem, i) in problems"
            :key="problem.title"
            class="glass-card p-6 text-center hover:border-red-500/30 transition-all group"
            :style="{ animationDelay: `${i * 0.1}s` }"
          >
            <div class="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <component :is="problem.icon" class="w-6 h-6 text-red-400" />
            </div>
            <h3 class="font-semibold text-white mb-2">{{ problem.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">{{ problem.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Solution / How it works -->
    <section id="how-it-works" class="py-20 md:py-28 bg-dark-800/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="tag-cyan mb-4 inline-block">The Solution</div>
          <h2 class="section-heading mb-4">One platform.<br /><span class="text-gradient">Everything connected.</span></h2>
        </div>

        <!-- Flow steps -->
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          <div
            v-for="(step, i) in solutionSteps"
            :key="step.label"
            class="relative text-center"
          >
            <div class="glass-card neon-border p-5 mx-auto mb-3 hover:shadow-neon transition-all group">
              <div class="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-600/40 transition-colors">
                <component :is="step.icon" class="w-5 h-5 text-brand-300" />
              </div>
              <div class="font-semibold text-white text-sm">{{ step.label }}</div>
              <div class="text-slate-400 text-xs mt-1">{{ step.desc }}</div>
            </div>
            <div v-if="i < solutionSteps.length - 1" class="hidden md:block absolute top-8 -right-2 text-dark-400 z-10">
              <ChevronRight class="w-5 h-5 text-brand-500" />
            </div>
          </div>
        </div>

        <!-- Dual user cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="glass-card p-7 border-brand-500/20 hover:border-brand-500/40 transition-all">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center">
                <UtensilsCrossed class="w-5 h-5 text-brand-300" />
              </div>
              <div>
                <div class="font-semibold text-white">For Restaurants</div>
                <div class="text-slate-400 text-xs">Hotels, Cafes, Cloud Kitchens</div>
              </div>
            </div>
            <ul class="space-y-3">
              <li v-for="item in restaurantBenefits" :key="item" class="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 class="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                {{ item }}
              </li>
            </ul>
          </div>

          <div class="glass-card p-7 border-purple-500/20 hover:border-purple-500/40 transition-all">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center">
                <Truck class="w-5 h-5 text-purple-300" />
              </div>
              <div>
                <div class="font-semibold text-white">For Distributors</div>
                <div class="text-slate-400 text-xs">Wholesalers, Suppliers, Vendors</div>
              </div>
            </div>
            <ul class="space-y-3">
              <li v-for="item in supplierBenefits" :key="item" class="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 class="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Features section -->
    <section class="py-20 md:py-28">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="tag-blue mb-4 inline-block">Features</div>
          <h2 class="section-heading mb-4">Built for real <span class="text-gradient">daily workflows</span></h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="(feature, i) in features"
            :key="feature.title"
            class="glass-card p-6 hover:border-brand-500/30 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div :class="`w-11 h-11 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`">
              <component :is="feature.icon" class="w-5 h-5" :class="feature.color" />
            </div>
            <h3 class="font-semibold text-white mb-2">{{ feature.title }}</h3>
            <p class="text-slate-400 text-sm leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Target Users -->
    <section class="py-20 md:py-28 bg-dark-800/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="tag-cyan mb-4 inline-block">Who It's For</div>
          <h2 class="section-heading mb-4">Built for the <span class="text-gradient">entire ecosystem</span></h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div
            v-for="user in targetUsers"
            :key="user.label"
            class="glass-card p-5 text-center hover:border-brand-500/30 hover:-translate-y-1 transition-all group"
          >
            <div class="text-3xl mb-3">{{ user.emoji }}</div>
            <div class="font-medium text-white text-sm">{{ user.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Growth loop / Network effect -->
    <section class="py-20 md:py-28">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="tag-blue mb-6 inline-block">Network Effect</div>
            <h2 class="section-heading mb-6">The more businesses join,<br /><span class="text-gradient">the better it gets</span></h2>
            <p class="text-slate-400 text-lg leading-relaxed mb-8">
              Supplr creates a self-reinforcing growth loop. More distributors bring more restaurants, and more restaurants attract more distributors — creating a thriving ecosystem.
            </p>
            <ul class="space-y-4">
              <li v-for="point in networkPoints" :key="point" class="flex items-start gap-3 text-slate-300">
                <div class="w-5 h-5 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Check class="w-3 h-3 text-brand-400" />
                </div>
                {{ point }}
              </li>
            </ul>
          </div>
          <div class="glass-card p-8 neon-border">
            <div class="flex flex-col items-center gap-6">
              <div class="w-32 h-32 rounded-full bg-brand-600/10 border-2 border-brand-500/30 flex flex-col items-center justify-center text-center animate-float">
                <Truck class="w-8 h-8 text-brand-400 mb-1" />
                <span class="text-white font-semibold text-sm">Distributors</span>
                <span class="text-brand-400 text-xs">bring restaurants</span>
              </div>
              <div class="flex items-center gap-4 text-brand-400">
                <ArrowDown class="w-5 h-5" />
                <div class="flex-1 h-px bg-brand-500/30" />
                <ArrowDown class="w-5 h-5 rotate-180" />
              </div>
              <div class="w-32 h-32 rounded-full bg-purple-600/10 border-2 border-purple-500/30 flex flex-col items-center justify-center text-center animate-float" style="animation-delay: 1s;">
                <UtensilsCrossed class="w-8 h-8 text-purple-400 mb-1" />
                <span class="text-white font-semibold text-sm">Restaurants</span>
                <span class="text-purple-400 text-xs">bring distributors</span>
              </div>
              <div class="glass-card p-4 w-full text-center">
                <div class="text-neon-blue font-semibold mb-1">Network Effect</div>
                <div class="text-slate-400 text-sm">More transactions → More value → Faster growth</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 md:py-28 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-dark-900 to-purple-900/30 pointer-events-none" />
      <div class="relative max-w-4xl mx-auto px-4 text-center">
        <div class="tag-cyan mb-6 inline-block">Get Started Today</div>
        <h2 class="section-heading mb-6">Ready to simplify<br /><span class="text-gradient">your procurement?</span></h2>
        <p class="section-subheading mx-auto mb-10">
          Join hundreds of restaurants and distributors already using Supplr to streamline their operations.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <RouterLink to="/register" class="btn-primary text-base px-10 py-4 w-full sm:w-auto justify-center">
            Start Free — No Credit Card Needed
            <ArrowRight class="w-5 h-5" />
          </RouterLink>
          <RouterLink to="/contact" class="btn-secondary text-base px-8 py-4 w-full sm:w-auto justify-center">
            Talk to Sales
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import {
  ArrowRight, Play, ChevronRight, CheckCircle2, Check, ArrowDown,
  Phone, MessageSquare, FileText, AlertCircle, TrendingUp,
  Search, ShoppingCart, CreditCard, FileCheck, BarChart3,
  UtensilsCrossed, Truck, Package, Wallet, Bell, Users,
} from 'lucide-vue-next';

// Inline mini dashboard preview component
import { defineComponent, h } from 'vue';

const DashboardPreview = defineComponent({
  name: 'DashboardPreview',
  setup() {
    return () => h('div', { class: 'p-4 md:p-6' }, [
      h('div', { class: 'flex gap-4 mb-4' }, [
        h('div', { class: 'w-1/4 hidden md:block' }, [
          h('div', { class: 'space-y-2' }, [
            ['Dashboard', true], ['Orders', false], ['Suppliers', false], ['Payments', false],
          ].map(([label, active]) => h('div', {
            class: `flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${active ? 'bg-brand-600/20 text-brand-300' : 'text-slate-500'}`,
          }, [h('div', { class: 'w-3 h-3 rounded bg-current opacity-50' }), label]))),
        ]),
        h('div', { class: 'flex-1 space-y-3' }, [
          h('div', { class: 'grid grid-cols-3 gap-3' }, [
            ['₹2.4L', 'Revenue', 'text-brand-300'],
            ['48', 'Orders', 'text-green-400'],
            ['12', 'Suppliers', 'text-purple-400'],
          ].map(([val, label, color]) => h('div', { class: 'bg-dark-700/60 rounded-xl p-3' }, [
            h('div', { class: `font-display font-bold text-lg ${color}` }, val),
            h('div', { class: 'text-slate-500 text-xs' }, label),
          ]))),
          h('div', { class: 'bg-dark-700/60 rounded-xl p-3 h-24 flex items-end gap-1' },
            [40, 65, 45, 80, 60, 90, 75].map((h2) => h('div', {
              class: 'flex-1 bg-brand-600/40 rounded-sm',
              style: { height: `${h2}%` },
            }))),
        ]),
      ]),
    ]);
  },
});

const stats = [
  { value: '3B+', label: 'Global Market' },
  { value: '2B+', label: 'Annual Transactions' },
  { value: '1B+', label: 'Restaurants Worldwide' },
];

const problems = [
  { title: 'Phone Calls', desc: 'Orders placed via calls get lost, misunderstood, or forgotten entirely.', icon: Phone },
  { title: 'WhatsApp Orders', desc: 'No record, no tracking, no accountability for informal orders.', icon: MessageSquare },
  { title: 'Invoice Confusion', desc: 'Manual bills and paper invoices lead to accounting nightmares.', icon: FileText },
  { title: 'Credit Chaos', desc: 'No centralized ledger means disputes and unpaid balances pile up.', icon: AlertCircle },
];

const solutionSteps = [
  { label: 'Search', desc: 'Find suppliers', icon: Search },
  { label: 'Compare', desc: 'Check prices', icon: TrendingUp },
  { label: 'Order', desc: 'Place digitally', icon: ShoppingCart },
  { label: 'Pay', desc: 'Secure payments', icon: CreditCard },
  { label: 'Track', desc: 'Full visibility', icon: BarChart3 },
];

const restaurantBenefits = [
  'Browse and compare suppliers by product and price',
  'Place orders digitally — no more calls or WhatsApp',
  'Track all payments and outstanding balances',
  'View complete invoice and order history',
  'Get real-time notifications on order status',
];

const supplierBenefits = [
  'List products with pricing and availability',
  'Receive and manage orders from one dashboard',
  'Track payments, pending dues, and credit',
  'Build recurring relationships with restaurants',
  'Expand reach across your city digitally',
];

const features = [
  { title: 'Supplier Discovery', desc: 'Search and discover verified suppliers near you, filtered by category and rating.', icon: Search, bg: 'bg-brand-600/10', color: 'text-brand-400' },
  { title: 'Product Comparison', desc: 'Compare pricing, quality, and availability across multiple suppliers side by side.', icon: TrendingUp, bg: 'bg-cyan-600/10', color: 'text-cyan-400' },
  { title: 'Digital Ordering', desc: 'Place, track, and manage all orders from a single streamlined dashboard.', icon: ShoppingCart, bg: 'bg-purple-600/10', color: 'text-purple-400' },
  { title: 'Secure Payments', desc: 'Pay via Razorpay or Cashfree. All transactions are encrypted and verified.', icon: CreditCard, bg: 'bg-green-600/10', color: 'text-green-400' },
  { title: 'Credit Ledger', desc: 'Automatically track outstanding balances, credit limits, and payment history.', icon: Wallet, bg: 'bg-yellow-600/10', color: 'text-yellow-400' },
  { title: 'Invoice Management', desc: 'Auto-generate, store, and share digital invoices for every transaction.', icon: FileCheck, bg: 'bg-orange-600/10', color: 'text-orange-400' },
  { title: 'Analytics & Reports', desc: 'Understand spending patterns, top suppliers, and cost-saving opportunities.', icon: BarChart3, bg: 'bg-rose-600/10', color: 'text-rose-400' },
  { title: 'Smart Notifications', desc: 'Get notified on order updates, payment reminders, and new supplier offers.', icon: Bell, bg: 'bg-indigo-600/10', color: 'text-indigo-400' },
  { title: 'Team Management', desc: 'Add staff with role-based access to manage ordering and approvals.', icon: Users, bg: 'bg-teal-600/10', color: 'text-teal-400' },
];

const targetUsers = [
  { label: 'Restaurants', emoji: '🍽️' },
  { label: 'Hotels', emoji: '🏨' },
  { label: 'Cafes', emoji: '☕' },
  { label: 'Cloud Kitchens', emoji: '📦' },
  { label: 'Distributors', emoji: '🚚' },
  { label: 'Wholesalers', emoji: '🏭' },
];

const networkPoints = [
  'More distributors = better product selection for restaurants',
  'More restaurants = higher revenue for distributors',
  'More transactions = better analytics and insights for all',
  'Strong data creates long-term switching costs and retention',
];
</script>
