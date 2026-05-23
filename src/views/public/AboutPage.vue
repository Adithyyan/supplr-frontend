<template>
  <div class="pt-24 pb-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Hero -->
      <div class="text-center mb-20">
        <div class="tag-cyan mb-4 inline-block">Our Story</div>
        <h1 class="section-heading mb-6">Built to connect<br /><span class="text-gradient">restaurants & distributors</span></h1>
        <p class="section-subheading mx-auto">
          Supplr was born from a simple observation: restaurant procurement is still stuck in the past. Phone calls, WhatsApp messages, and paper invoices create chaos daily. We're changing that.
        </p>
      </div>

      <!-- Mission -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div v-for="value in values" :key="value.title" class="glass-card p-7 text-center hover:border-brand-500/30 transition-all">
          <div class="text-4xl mb-4">{{ value.emoji }}</div>
          <h3 class="font-display text-xl font-bold text-white mb-3">{{ value.title }}</h3>
          <p class="text-slate-400 text-sm leading-relaxed">{{ value.desc }}</p>
        </div>
      </div>

      <!-- Story -->
      <div class="glass-card p-8 md:p-12 mb-16 neon-border">
        <div class="max-w-3xl mx-auto">
          <h2 class="font-display text-3xl font-bold text-white mb-6 text-center">Why We Built Supplr</h2>
          <div class="space-y-4 text-slate-300 leading-relaxed">
            <p>
              In 2024, we spent months visiting restaurants and distributors across Kerala. What we found was consistent: a broken, fragmented supply chain kept alive by habit and lack of alternatives.
            </p>
            <p>
              Chefs were managing 5–10 supplier relationships via phone calls and WhatsApp. Distributors had no visibility into which restaurants were their best customers. Payments were tracked in notebooks.
            </p>
            <p>
              We knew technology could fix this. Supplr brings the digital revolution to food procurement — starting with Kochi, scaling across India, and eventually expanding to other industries.
            </p>
            <p class="text-white font-medium">
              Our mission: Make procurement invisible so businesses can focus on what they do best.
            </p>
          </div>
        </div>
      </div>

      <!-- Team -->
      <div class="mb-16">
        <div class="text-center mb-10">
          <h2 class="font-display text-3xl font-bold text-white mb-2">The Team</h2>
          <p class="text-slate-400">A team driven by vision, passion, and execution</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
          <div v-for="member in team" :key="member.name" class="glass-card p-6 text-center hover:border-brand-500/30 transition-all group">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-display text-xl font-bold mx-auto mb-4 group-hover:shadow-neon transition-shadow">
              {{ member.initials }}
            </div>
            <div class="font-semibold text-white">{{ member.name }}</div>
            <div class="text-brand-400 text-sm mt-0.5">{{ member.role }}</div>
            <div v-if="member.desc" class="text-slate-500 text-xs mt-2">{{ member.desc }}</div>
          </div>
        </div>
      </div>

      <!-- Roadmap -->
      <div class="mb-16">
        <div class="text-center mb-10">
          <h2 class="font-display text-3xl font-bold text-white mb-2">Our Journey</h2>
        </div>
        <div class="relative">
          <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-dark-500 md:-translate-x-1/2" />
          <div class="space-y-8">
            <div
              v-for="(milestone, i) in milestones"
              :key="milestone.label"
              class="relative flex gap-6 md:gap-0"
              :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
            >
              <div class="md:w-1/2" :class="i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'" />
              <div class="absolute left-0 md:left-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 -translate-x-0 md:-translate-x-1/2 z-10"
                :class="milestone.done ? 'border-brand-500 bg-brand-600/20 text-brand-300' : 'border-dark-400 bg-dark-800 text-slate-500'"
              >
                {{ i + 1 }}
              </div>
              <div class="flex-1 md:w-1/2 pl-4 md:pl-0" :class="i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'">
                <div class="glass-card p-5" :class="milestone.done ? 'border-brand-500/20' : ''">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-xs font-mono text-slate-500">{{ milestone.date }}</span>
                    <span v-if="milestone.done" class="tag-blue text-[10px] py-0.5">Done</span>
                    <span v-else class="tag text-[10px] py-0.5 bg-dark-700 text-slate-400 border-dark-500">Planned</span>
                  </div>
                  <div class="font-semibold text-white">{{ milestone.label }}</div>
                  <div class="text-slate-400 text-sm mt-1">{{ milestone.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="glass-card p-10 text-center neon-border">
        <h2 class="font-display text-3xl font-bold text-white mb-4">Join us in building the future</h2>
        <p class="text-slate-400 mb-8 max-w-lg mx-auto">We're looking for partners, investors, and early adopters who believe procurement should be simple.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink to="/register" class="btn-primary px-8 py-3.5 justify-center">Get Early Access <ArrowRight class="w-5 h-5" /></RouterLink>
          <RouterLink to="/contact" class="btn-secondary px-8 py-3.5 justify-center">Partner With Us</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';

const values = [
  { emoji: '🎯', title: 'Focus on Value', desc: 'Every feature we build solves a real daily problem for restaurants and distributors.' },
  { emoji: '🤝', title: 'Build Trust', desc: 'Transparent pricing, honest communication, and consistent delivery builds lasting relationships.' },
  { emoji: '🚀', title: 'Grow Together', desc: 'When our customers win, we win. Supplr\'s success is measured by the businesses we empower.' },
];

const team = [
  { name: 'Suhail P', role: 'Founder & CEO', initials: 'SP', desc: 'Vision & strategy' },
  { name: 'Jithin J', role: 'Tech Lead', initials: 'JJ', desc: 'Engineering & architecture' },
  { name: 'Anjali K', role: 'Product Designer', initials: 'AK', desc: 'UX & design systems' },
  { name: 'Rohit M', role: 'Advisor', initials: 'RM', desc: 'Business & growth' },
];

const milestones = [
  { date: 'Q1 2025', label: 'MVP Development', desc: 'Core platform built — ordering, payments, credit tracking', done: true },
  { date: 'Q2 2025', label: 'Pilot Launch — Kochi', desc: 'Onboarded first restaurants and distributors in Kochi', done: true },
  { date: 'Q3 2025', label: 'Scaling Transactions', desc: 'Growing transaction volume, improving platform stability', done: false },
  { date: 'Q4 2025+', label: 'Multi-city Expansion', desc: 'Launch in Bangalore, Chennai, and Mumbai', done: false },
];
</script>
