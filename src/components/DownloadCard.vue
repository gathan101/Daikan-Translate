<script setup>
import { release } from '../data/download.js'
</script>

<template>
  <article class="flex flex-col bg-ink p-7 text-paper">
    <p class="font-mono text-xs text-paper/60">v{{ release.version }} · {{ release.size }} · 64-bit</p>
    <h2 class="mt-3 text-3xl font-black">DaikanTL untuk Windows</h2>
    <p class="mt-2 text-sm text-paper/65">Jalan di Windows 10 dan 11.</p>
    <a :href="release.installer" class="btn btn-red mt-8 !border-red text-lg">
      <i class="fa-solid fa-download"></i> Download installer (.exe)
    </a>
    <div class="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <a :href="release.msi" class="text-paper/70 underline underline-offset-4 hover:text-paper">Versi .msi</a>
      <a :href="release.all" target="_blank" rel="noreferrer" class="text-paper/70 underline underline-offset-4 hover:text-paper">Semua rilis di GitHub</a>
    </div>
  </article>
</template>
