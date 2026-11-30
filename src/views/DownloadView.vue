<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import DownloadCard from '../components/DownloadCard.vue'
import LicenseActivate from '../components/LicenseActivate.vue'
import { requirements } from '../data/download.js'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
    <SectionHeading as="h1" center eyebrow="Download" title="Download, lalu langsung coba." sub="Installer Windows. Nggak perlu install Python atau Node." />
  </section>

  <section class="mx-auto grid max-w-4xl gap-6 px-5 pb-6 md:grid-cols-[1.2fr_1fr]">
    <DownloadCard />
    <div class="rounded-2xl border border-line bg-panel p-7">
      <h2 class="font-bold">Yang kamu butuhkan</h2>
      <dl class="mt-5 flex flex-col gap-3 text-sm">
        <div v-for="r in requirements" :key="r.label" class="flex justify-between gap-4 border-b border-line pb-3 last:border-0">
          <dt class="text-muted">{{ r.label }}</dt>
          <dd class="text-right">{{ r.value }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="mx-auto max-w-4xl px-5 pt-6 pb-20">
    <LicenseActivate />
    <p class="mt-4 text-xs text-muted">
      Belum punya lisensi? <RouterLink to="/harga" class="text-accent hover:underline">Lihat harga Pro</RouterLink>
    </p>
  </section>
</template>
