<script setup>
import { formatRupiah } from '../data/plans.js'

defineProps({
  plan: { type: Object, required: true },
  totals: { type: Object, required: true },
})
</script>

<template>
  <aside class="self-start bg-ink p-6 text-paper lg:sticky lg:top-24">
    <h2 class="font-mono text-xs text-paper/60">Ringkasan pesanan</h2>
    <p class="mt-3 text-xl font-bold">{{ plan.name }}</p>
    <p class="text-sm text-paper/65">Masa aktif {{ plan.months }} bulan · tanpa perpanjangan otomatis</p>
    <dl class="mt-6 flex flex-col gap-3 border-t border-paper/20 pt-5 text-sm">
      <div class="flex justify-between"><dt class="text-paper/65">Subtotal</dt><dd>{{ formatRupiah(totals.subtotal) }}</dd></div>
      <div class="flex justify-between"><dt class="text-paper/65">Promo</dt><dd :class="totals.discount ? 'text-red' : ''">−{{ formatRupiah(totals.discount) }}</dd></div>
    </dl>
    <div class="mt-5 border-t border-paper/20 pt-5">
      <p class="text-sm text-paper/65">Total pembayaran</p>
      <p class="text-4xl font-black">{{ formatRupiah(totals.total) }}</p>
      <p class="mt-1 text-xs text-paper/50">Harga sudah termasuk PPN.</p>
    </div>
    <slot />
  </aside>
</template>
