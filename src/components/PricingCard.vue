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
  <article
    class="relative flex flex-col rounded-2xl border p-7"
    :class="highlight ? 'border-brand bg-gradient-to-b from-brand/10 to-panel' : 'border-line bg-panel'"
  >
    <span v-if="highlight" class="absolute -top-3 right-6 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold">Paling sering dipilih</span>
    <h3 class="text-lg font-bold">{{ plan.name }}</h3>
    <p class="mt-1 text-sm text-muted">{{ plan.tagline }}</p>
    <p class="mt-6 text-4xl font-extrabold">{{ formatRupiah(plan.price) }}</p>
    <p class="mt-1 text-sm text-muted">{{ plan.months ? `untuk ${plan.months} bulan` : 'gratis, tanpa batas waktu' }}</p>
    <ul class="mt-6 flex flex-1 flex-col gap-3 text-sm">
      <li v-for="b in benefits" :key="b" class="flex items-start gap-2">
        <i class="fa-solid fa-check mt-1 text-xs" :class="highlight ? 'text-brand' : 'text-muted'"></i>{{ b }}
      </li>
    </ul>
    <RouterLink
      :to="to"
      class="mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition"
      :class="highlight ? 'bg-brand hover:bg-brand-dark' : 'bg-panel-2 hover:bg-line'"
    >{{ cta }} <i class="fa-solid fa-arrow-right text-xs"></i></RouterLink>
  </article>
</template>
