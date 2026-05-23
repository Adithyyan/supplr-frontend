<template>
  <div class="pt-24 pb-20 min-h-screen">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-14">
        <div class="tag-cyan mb-4 inline-block">Pricing</div>
        <h1 class="section-heading mb-4">Simple, transparent pricing</h1>
        <p class="section-subheading mx-auto">Start free, scale as you grow. No hidden fees.</p>

        <div class="flex items-center justify-center gap-3 mt-8">
          <span :class="!annual ? 'text-white' : 'text-slate-400'" class="text-sm font-medium">Monthly</span>
          <button
            class="relative w-12 h-6 rounded-full transition-colors"
            :class="annual ? 'bg-brand-600' : 'bg-dark-600'"
            @click="annual = !annual"
          >
            <span
              class="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform"
              :class="annual ? 'translate-x-6' : 'translate-x-0.5'"
            />
          </button>
          <span :class="annual ? 'text-white' : 'text-slate-400'" class="text-sm font-medium">
            Annual <span class="tag-blue ml-1">Save 20%</span>
          </span>
        </div>
      </div>

      <!-- Pricing cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="glass-card p-7 flex flex-col relative transition-all duration-300 hover:-translate-y-1"
          :class="plan.popular ? 'border-brand-500/50 shadow-neon' : 'hover:border-dark-400'"
        >
          <div v-if="plan.popular" class="absolute -top-3 left-1/2 -translate-x-1/2">
            <span class="tag-blue px-4 py-1 text-xs">Most Popular</span>
          </div>

          <div class="mb-6">
            <div :class="`w-10 h-10 rounded-xl ${plan.iconBg} flex items-center justify-center mb-4`">
              <component :is="plan.icon" class="w-5 h-5" :class="plan.iconColor" />
            </div>
            <h3 class="font-display text-xl font-bold text-white mb-1">{{ plan.name }}</h3>
            <p class="text-slate-400 text-sm">{{ plan.desc }}</p>
          </div>

          <div class="mb-6">
            <div class="flex items-end gap-1">
              <span class="font-display text-4xl font-bold text-white">
                {{ plan.price === 0 ? 'Free' : `₹${annual ? Math.round(plan.price * 0.8) : plan.price}` }}
              </span>
              <span v-if="plan.price > 0" class="text-slate-400 text-sm mb-1">/mo</span>
            </div>
            <p v-if="plan.price > 0 && annual" class="text-green-400 text-xs mt-1">Billed ₹{{ Math.round(plan.price * 0.8 * 12) }}/year</p>
          </div>

          <ul class="space-y-3 mb-8 flex-1">
            <li v-for="feature in plan.features" :key="feature.text" class="flex items-start gap-2.5 text-sm" :class="feature.included ? 'text-slate-300' : 'text-slate-500 line-through'">
              <CheckCircle2 v-if="feature.included" class="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
              <XCircle v-else class="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
              {{ feature.text }}
            </li>
          </ul>

          <RouterLink
            to="/register"
            class="text-center py-3 rounded-xl font-semibold text-sm transition-all"
            :class="plan.popular ? 'btn-primary justify-center' : 'btn-secondary justify-center'"
          >
            {{ plan.cta }}
          </RouterLink>
        </div>
      </div>

      <!-- Commission model -->
      <div class="glass-card p-8 mb-12 border-brand-500/20">
        <div class="text-center mb-8">
          <h2 class="font-display text-2xl font-bold text-white mb-2">Transaction Commission</h2>
          <p class="text-slate-400">A small fee on every successful transaction — only when you earn</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div v-for="tier in commissionTiers" :key="tier.label">
            <div class="font-display text-3xl font-bold text-brand-300 mb-1">{{ tier.rate }}</div>
            <div class="text-white font-medium mb-1">{{ tier.label }}</div>
            <div class="text-slate-400 text-sm">{{ tier.desc }}</div>
          </div>
        </div>
      </div>

      <!-- FAQ -->
      <div class="max-w-2xl mx-auto">
        <h2 class="font-display text-2xl font-bold text-white text-center mb-8">Frequently Asked</h2>
        <div class="space-y-4">
          <div v-for="faq in faqs" :key="faq.q" class="glass-card overflow-hidden">
            <button
              class="w-full flex items-center justify-between p-5 text-left hover:bg-dark-700/30 transition-colors"
              @click="faq.open = !faq.open"
            >
              <span class="font-medium text-white text-sm">{{ faq.q }}</span>
              <ChevronDown class="w-4 h-4 text-slate-400 transition-transform shrink-0 ml-3" :class="{ 'rotate-180': faq.open }" />
            </button>
            <Transition>
              <div v-if="faq.open" class="px-5 pb-5 text-slate-400 text-sm leading-relaxed border-t border-dark-600/50 pt-4">
                {{ faq.a }}
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import { CheckCircle2, XCircle, ChevronDown, Zap, Building2, Crown } from 'lucide-vue-next';

const annual = ref(false);

const plans = [
  {
    name: 'Starter',
    desc: 'Perfect for small restaurants and new distributors',
    price: 0,
    icon: Zap,
    iconBg: 'bg-slate-600/20',
    iconColor: 'text-slate-300',
    popular: false,
    cta: 'Get Started Free',
    features: [
      { text: 'Up to 3 active suppliers', included: true },
      { text: '50 orders/month', included: true },
      { text: 'Basic payment tracking', included: true },
      { text: 'Invoice generation', included: true },
      { text: 'Credit ledger', included: false },
      { text: 'Analytics dashboard', included: false },
      { text: 'Priority support', included: false },
    ],
  },
  {
    name: 'Professional',
    desc: 'For growing restaurants and active distributors',
    price: 1999,
    icon: Building2,
    iconBg: 'bg-brand-600/20',
    iconColor: 'text-brand-300',
    popular: true,
    cta: 'Start Free Trial',
    features: [
      { text: 'Unlimited suppliers', included: true },
      { text: 'Unlimited orders', included: true },
      { text: 'Full payment management', included: true },
      { text: 'Invoice management', included: true },
      { text: 'Credit ledger & tracking', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority support', included: false },
    ],
  },
  {
    name: 'Enterprise',
    desc: 'For large chains, hotel groups, and big distributors',
    price: 7999,
    icon: Crown,
    iconBg: 'bg-purple-600/20',
    iconColor: 'text-purple-300',
    popular: false,
    cta: 'Contact Sales',
    features: [
      { text: 'Everything in Professional', included: true },
      { text: 'Multi-location support', included: true },
      { text: 'Custom integrations', included: true },
      { text: 'White-label options', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'Custom SLA', included: true },
    ],
  },
];

const commissionTiers = [
  { rate: '1.5%', label: 'Standard Orders', desc: 'Applied on all transactions below ₹1 lakh' },
  { rate: '1.0%', label: 'High Volume', desc: 'For monthly transaction volume above ₹1 lakh' },
  { rate: '0.5%', label: 'Enterprise', desc: 'Custom rate for enterprise and bulk contracts' },
];

const faqs = reactive([
  { q: 'Is there a free trial?', a: 'Yes! The Starter plan is completely free forever. Professional and Enterprise plans include a 14-day free trial with full access.', open: false },
  { q: 'How does commission work?', a: 'We charge a small percentage on each successful transaction. This is in addition to your subscription plan. Distributors and restaurants share the commission equally.', open: false },
  { q: 'Can I cancel anytime?', a: 'Absolutely. Cancel your subscription anytime from your dashboard. No cancellation fees, ever.', open: false },
  { q: 'What payment methods are accepted?', a: 'We support all major payment methods including UPI, credit/debit cards, net banking via Razorpay and Cashfree.', open: false },
]);
</script>
