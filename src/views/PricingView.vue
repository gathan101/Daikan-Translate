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
  <section class="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:pt-16">
    <SectionHeading as="h1" eyebrow="Harga" title="Bayar per bulan, berhenti kapan aja." sub="Nggak ada perpanjangan otomatis. Habis masa aktif, beli lagi kalau masih dipakai." />
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-6">
    <div class="grid gap-4 md:grid-cols-2">
      <PricingCard :plan="plans.free" :benefits="freeBenefits" cta="Download gratis" to="/download" />
      <PricingCard :plan="pro" :benefits="proBenefits" highlight cta="Pilih Pro" :to="{ path: '/checkout', query: { plan: pro.id } }">
        <div role="radiogroup" aria-label="Durasi Pro" class="flex border-2 border-paper/40">
          <button
            v-for="o in options"
            :key="o.id"
            role="radio"
            :aria-checked="duration === o.id"
            class="flex-1 px-3 py-2 text-sm font-bold"
            :class="duration === o.id ? 'bg-paper text-ink' : 'text-paper/70 hover:text-paper'"
            @click="duration = o.id"
          >
            {{ o.label }} <span v-if="o.badge" class="ml-1 font-mono text-xs font-normal" :class="duration === o.id ? 'text-red' : ''">{{ o.badge }}</span>
          </button>
        </div>
      </PricingCard>
    </div>
    <p class="label mt-4">Harga sudah termasuk PPN. Satu lisensi, satu perangkat.</p>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-16">
    <SectionHeading title="Bandingkan sebelum memilih." />
    <div role="table" aria-label="Perbandingan Free dan Pro" class="mt-6 border-2 border-ink">
      <div role="row" class="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-b-2 border-ink bg-ink px-4 py-3 text-sm font-bold text-paper">
        <span role="columnheader">Yang kamu dapat</span>
        <span role="columnheader">Free</span>
        <span role="columnheader">Pro</span>
      </div>
      <ComparisonRow v-for="row in comparison" :key="row.label" v-bind="row" />
    </div>
  </section>
</template>
