<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import DownloadCard from '../components/DownloadCard.vue'
import { requirements } from '../data/download.js'

const install = [
  'Jalankan file .exe yang sudah ke-download.',
  'Kalau muncul SmartScreen, klik "More info" lalu "Run anyway".',
  'Buka DaikanTL, tempel API key di Pengaturan.',
  'Punya lisensi Pro? Masukkan key-nya di aplikasi.',
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:pt-16">
    <SectionHeading as="h1" eyebrow="Download" title="Download, lalu langsung coba." sub="Installer Windows biasa. Nggak perlu install Python atau Node." />
  </section>

  <section class="mx-auto grid max-w-6xl gap-4 px-5 pb-16 md:grid-cols-[1.2fr_1fr]">
    <DownloadCard />
    <div class="panel p-7">
      <h2 class="font-bold">Yang kamu butuhkan</h2>
      <dl class="mt-4 flex flex-col text-sm">
        <div v-for="r in requirements" :key="r.label" class="flex justify-between gap-4 border-b border-ink/20 py-3 last:border-0">
          <dt class="text-ink-2">{{ r.label }}</dt>
          <dd class="text-right font-medium">{{ r.value }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="border-t-2 border-ink bg-paper-2">
    <div class="mx-auto max-w-6xl px-5 py-14">
      <h2 class="text-2xl font-black">Setelah download</h2>
      <ol class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(s, i) in install" :key="s" class="panel p-5 text-sm">
          <span class="block text-3xl font-black text-red">{{ i + 1 }}</span>
          <span class="mt-2 block">{{ s }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
