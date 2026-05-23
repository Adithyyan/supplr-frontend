<template>
  <div class="metric-card animate-fade-in">
    <div class="flex items-start justify-between mb-4">
      <div :class="`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`">
        <component :is="icon" class="w-5 h-5" :class="iconColor" />
      </div>
      <div v-if="trend !== undefined" class="flex items-center gap-1 text-xs font-medium" :class="trend >= 0 ? 'text-green-400' : 'text-red-400'">
        <TrendingUp v-if="trend >= 0" class="w-3.5 h-3.5" />
        <TrendingDown v-else class="w-3.5 h-3.5" />
        {{ Math.abs(trend) }}%
      </div>
    </div>
    <div class="font-display text-2xl md:text-3xl font-bold text-white mb-1">{{ value }}</div>
    <div class="text-slate-400 text-sm">{{ label }}</div>
    <div v-if="sub" class="text-slate-500 text-xs mt-1">{{ sub }}</div>
  </div>
</template>

<script setup>
import { TrendingUp, TrendingDown } from 'lucide-vue-next';

defineProps({
  icon: { type: Object, required: true },
  iconBg: { type: String, default: 'bg-brand-600/10' },
  iconColor: { type: String, default: 'text-brand-400' },
  value: { type: [String, Number], required: true },
  label: { type: String, required: true },
  sub: { type: String, default: '' },
  trend: { type: Number, default: undefined },
});
</script>
