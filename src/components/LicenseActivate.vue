<script setup>
import { ref } from 'vue'
import { checkLicense, formatDate } from '../composables/useLicense.js'

const key = ref('')
const result = ref(null)

const messages = {
  invalid: 'Formatnya belum pas. Contoh: DAIKAN-AB12-CD34-EF56.',
  unknown: 'Key nggak dikenali. Cek lagi, ya.',
}

function activate() {
  result.value = checkLicense(key.value)
}
</script>

<template>
  <section class="rounded-2xl border border-line bg-panel p-7">
    <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Sudah punya lisensi?</p>
    <h2 class="mt-2 text-xl font-bold">Aktifkan Pro.</h2>
    <p class="mt-1 text-sm text-muted">Tempel key yang dikirim ke emailmu setelah bayar.</p>
    <form class="mt-5 flex flex-col gap-3 sm:flex-row" @submit.prevent="activate">
      <label for="license-key" class="sr-only">License key</label>
      <input
        id="license-key"
        v-model="key"
        required
        placeholder="DAIKAN-XXXX-XXXX-XXXX"
        autocomplete="off"
        class="flex-1 rounded-lg border border-line bg-panel-2 px-4 py-3 font-mono text-sm uppercase outline-none focus:border-accent"
      />
      <button class="rounded-lg bg-panel-2 px-5 py-3 text-sm font-semibold transition hover:bg-line">Aktifkan lisensi</button>
    </form>
    <p v-if="result" class="mt-4 flex items-start gap-2 text-sm" role="status">
      <template v-if="result.status === 'active'">
        <i class="fa-solid fa-circle-check mt-0.5 text-accent"></i>
        <span>Pro aktif sampai <b>{{ formatDate(result.license.expiresAt) }}</b>. Selamat menerjemahkan.</span>
      </template>
      <template v-else-if="result.status === 'expired'">
        <i class="fa-solid fa-clock mt-0.5 text-brand"></i>
        <span>Masa aktif habis {{ formatDate(result.license.expiresAt) }}. <RouterLink to="/harga" class="text-accent hover:underline">Perpanjang di halaman harga.</RouterLink></span>
      </template>
      <template v-else>
        <i class="fa-solid fa-circle-exclamation mt-0.5 text-brand"></i>
        <span>{{ messages[result.status] }}</span>
      </template>
    </p>
  </section>
</template>
