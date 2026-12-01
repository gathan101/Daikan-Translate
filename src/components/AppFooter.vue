<script setup>
import { release } from '../data/download.js'

const links = [
  { to: '/fitur', label: 'Fitur' },
  { to: '/harga', label: 'Harga' },
  { to: '/download', label: 'Download' },
  { to: '/faq', label: 'FAQ' },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink text-paper">
    <div class="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1fr_auto_auto] md:gap-16">
      <div>
        <p class="text-2xl font-black">DaikanTL</p>
        <p class="mt-2 max-w-xs text-sm text-paper/60">Penerjemah manga Jepang ke Bahasa Indonesia, jalan di laptop Windows.</p>
      </div>
      <nav aria-label="Navigasi footer" class="flex flex-col gap-2 text-sm">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="text-paper/70 hover:text-paper">{{ link.label }}</RouterLink>
      </nav>
      <div class="flex flex-col gap-2 text-sm">
        <a href="https://github.com/gathan101/PriesstessTL" target="_blank" rel="noreferrer" class="text-paper/70 hover:text-paper">
          <i class="fa-brands fa-github"></i> Source di GitHub
        </a>
        <span class="font-mono text-xs text-paper/50">v{{ release.version }} · Windows 10/11</span>
      </div>
    </div>
    <div class="border-t border-paper/15">
      <p class="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-paper/50">© {{ year }} DaikanTL · Tugas Besar Desain Web</p>
    </div>
  </footer>
</template>
