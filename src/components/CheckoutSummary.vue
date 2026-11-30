<script setup>
import { formatRupiah } from '../data/plans.js'

defineProps({
  plan: { type: Object, required: true },
  totals: { type: Object, required: true },
})
</script>

<template>
  <aside class="rounded-2xl border border-line bg-panel p-6 lg:sticky lg:top-24">
    <h2 class="text-sm font-semibold text-muted">Ringkasan pesanan</h2>
    <p class="mt-4 text-xl font-bold">{{ plan.name }}</p>
    <p class="text-sm text-muted">Masa aktif {{ plan.months }} bulan · tanpa perpanjangan otomatis</p>
    <dl class="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-sm">
      <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd>{{ formatRupiah(totals.subtotal) }}</dd></div>
      <div class="flex justify-between"><dt class="text-muted">Promo</dt><dd :class="totals.discount ? 'text-accent' : ''">−{{ formatRupiah(totals.discount) }}</dd></div>
    </dl>
    <div class="mt-5 border-t border-line pt-5">
      <p class="text-sm text-muted">Total pembayaran</p>
      <p class="text-3xl font-extrabold">{{ formatRupiah(totals.total) }}</p>
      <p class="mt-1 text-xs text-muted">Harga sudah termasuk PPN.</p>
    </div>
    <slot />
  </aside>
</template>
