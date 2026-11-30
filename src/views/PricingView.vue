<script setup>
import { ref, computed } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import PricingCard from '../components/PricingCard.vue'
import ComparisonRow from '../components/ComparisonRow.vue'
import { plans, freeBenefits, proBenefits, comparison } from '../data/plans.js'

const duration = ref('pro-1')
const pro = computed(() => plans[duration.value])
const options = [
  { id: 'pro-1', label: '1 bulan' },
  { id: 'pro-3', label: '3 bulan', badge: 'hemat Rp5.000' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
    <SectionHeading as="h1" center eyebrow="Harga" title="Bayar bulanan, berhenti kapan aja." sub="Nggak ada perpanjangan otomatis. Habis masa aktif, tinggal perpanjang kalau masih dipakai." />

    <div role="radiogroup" aria-label="Durasi Pro" class="mx-auto mt-8 flex w-fit gap-1 rounded-xl border border-line bg-panel p-1">
      <button
        v-for="o in options"
        :key="o.id"
        role="radio"
        :aria-checked="duration === o.id"
        class="rounded-lg px-4 py-2 text-sm font-semibold transition"
        :class="duration === o.id ? 'bg-panel-2 text-white' : 'text-muted hover:text-white'"
        @click="duration = o.id"
      >
        {{ o.label }} <span v-if="o.badge" class="ml-1 text-xs text-accent">{{ o.badge }}</span>
      </button>
    </div>
  </section>

  <section class="mx-auto grid max-w-3xl gap-6 px-5 pb-6 md:grid-cols-2">
    <PricingCard :plan="plans.free" :benefits="freeBenefits" cta="Download gratis" to="/download" />
    <PricingCard :plan="pro" :benefits="proBenefits" highlight cta="Pilih Pro" :to="{ path: '/checkout', query: { plan: pro.id } }" />
  </section>
  <p class="px-5 pb-20 text-center text-xs text-muted">Harga sudah termasuk PPN. Satu lisensi, satu perangkat.</p>

  <section class="mx-auto max-w-3xl px-5 pb-20">
    <SectionHeading title="Bandingkan sebelum memilih." />
    <div role="table" aria-label="Perbandingan Free dan Pro" class="mt-6 overflow-hidden rounded-xl border border-line bg-panel">
      <div role="row" class="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-b border-line bg-panel-2 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-muted">
        <span role="columnheader">Yang kamu dapat</span>
        <span role="columnheader">Free</span>
        <span role="columnheader" class="text-brand">Pro</span>
      </div>
      <ComparisonRow v-for="row in comparison" :key="row.label" v-bind="row" />
    </div>
  </section>
</template>
