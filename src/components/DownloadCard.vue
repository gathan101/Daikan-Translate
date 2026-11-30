<script setup>
import { release } from '../data/download.js'
</script>

<template>
  <article class="flex flex-col rounded-2xl border border-line bg-panel p-7">
    <i class="fa-brands fa-windows text-4xl text-accent" aria-hidden="true"></i>
    <h2 class="mt-5 text-xl font-bold">DaikanTL untuk Windows</h2>
    <p class="mt-1 text-sm text-muted">Windows 10/11 64-bit · v{{ release.version }} · {{ release.size }}</p>
    <a
      :href="release.installer"
      class="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold transition hover:bg-brand-dark"
    ><i class="fa-solid fa-download"></i> Download untuk Windows</a>
    <p class="mt-3 text-xs text-muted">
      Lebih suka installer MSI?
      <a :href="release.msi" class="text-accent hover:underline">Download .msi</a>
    </p>
    <a :href="release.all" target="_blank" rel="noreferrer" class="mt-5 text-sm text-muted hover:text-white">
      Lihat semua versi <i class="fa-solid fa-arrow-up-right-from-square ml-1 text-xs"></i>
    </a>
  </article>
</template>
