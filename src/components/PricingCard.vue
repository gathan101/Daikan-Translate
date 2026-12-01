<script setup>
import { formatRupiah } from '../data/plans.js'

defineProps({
  plan: { type: Object, required: true },
  benefits: { type: Array, required: true },
  highlight: Boolean,
  cta: { type: String, required: true },
  to: { type: [String, Object], required: true },
})
</script>

<template>
  <article class="flex flex-col border-2 border-ink p-7" :class="highlight ? 'bg-ink text-paper' : 'bg-paper'">
    <div class="flex items-baseline justify-between gap-3">
      <h3 class="text-lg font-bold">{{ plan.name }}</h3>
      <span v-if="highlight" class="font-mono text-xs text-red">paling sering dibeli</span>
    </div>
    <p class="mt-1 text-sm" :class="highlight ? 'text-paper/65' : 'text-ink-2'">{{ plan.tagline }}</p>
    <p class="mt-6 text-5xl font-black tracking-tight">{{ formatRupiah(plan.price) }}</p>
    <p class="mt-1 mb-5 text-sm" :class="highlight ? 'text-paper/65' : 'text-ink-2'">
      {{ plan.months ? `untuk ${plan.months} bulan` : 'gratis, tanpa batas waktu' }}
    </p>
    <slot />
    <ul class="mt-5 flex flex-1 flex-col text-sm">
      <li v-for="b in benefits" :key="b" class="flex items-start gap-2.5 border-b py-2.5 last:border-0" :class="highlight ? 'border-paper/15' : 'border-ink/15'">
        <i class="fa-solid fa-check mt-1 text-xs text-red"></i>{{ b }}
      </li>
    </ul>
    <RouterLink :to="to" class="btn mt-7" :class="highlight ? 'btn-red !border-red' : 'btn-ink'">{{ cta }}</RouterLink>
  </article>
</template>
