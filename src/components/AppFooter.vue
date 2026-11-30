<script setup>
import { release } from '../data/download.js'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/fitur', label: 'Fitur' },
  { to: '/harga', label: 'Harga' },
  { to: '/download', label: 'Download' },
  { to: '/faq', label: 'FAQ' },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-start md:justify-between">
      <div>
        <p class="font-bold">Daikan<span class="text-brand">TL</span></p>
        <p class="mt-1 text-sm text-muted">Beda bahasa. Tetap satu cerita.</p>
      </div>
      <nav aria-label="Navigasi footer" class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="hover:text-white">{{ link.label }}</RouterLink>
      </nav>
      <p class="flex items-center gap-2 text-sm text-accent">
        <i class="fa-brands fa-windows"></i> v{{ release.version }} untuk Windows
      </p>
    </div>
    <div class="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-5 text-xs text-muted sm:flex-row sm:justify-between">
      <p>© {{ year }} DaikanTL · Tugas Besar Desain Web</p>
      <div class="flex gap-4">
        <a href="https://github.com/gathan101/PriesstessTL" target="_blank" rel="noreferrer" class="hover:text-white">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
        <RouterLink to="/faq" class="hover:text-white">Bantuan</RouterLink>
      </div>
    </div>
  </footer>
</template>
