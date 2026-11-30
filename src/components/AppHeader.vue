<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { release } from '../data/download.js'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/fitur', label: 'Fitur' },
  { to: '/harga', label: 'Harga' },
  { to: '/download', label: 'Download' },
  { to: '/faq', label: 'FAQ' },
]

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => (open.value = false))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Navigasi utama">
      <RouterLink to="/" class="flex items-center gap-2 font-bold">
        <img src="/logo.svg" alt="" class="h-7 w-7" />
        <span>Daikan<span class="text-brand">TL</span></span>
        <span class="rounded-full border border-line px-2 py-0.5 text-[10px] font-medium text-muted">v{{ release.version }}</span>
      </RouterLink>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-md px-3 py-2 text-sm text-muted transition hover:text-white"
            exact-active-class="!text-white bg-panel-2"
          >{{ link.label }}</RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <RouterLink
          to="/checkout"
          class="hidden items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold transition hover:bg-brand-dark sm:inline-flex"
        >Beli Pro <i class="fa-solid fa-arrow-right text-xs"></i></RouterLink>
        <button
          class="grid h-10 w-10 place-items-center rounded-lg bg-panel-2 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Tutup menu' : 'Buka menu'"
          @click="open = !open"
        >
          <i :class="open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
        </button>
      </div>
    </nav>

    <div v-show="open" id="mobile-menu" class="border-t border-line bg-ink md:hidden">
      <ul class="flex flex-col gap-1 px-5 py-4">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="block rounded-md px-3 py-3 text-muted"
            exact-active-class="!text-white bg-panel-2"
          >{{ link.label }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/checkout" class="mt-2 block rounded-lg bg-brand px-3 py-3 text-center font-semibold">Beli Pro</RouterLink>
        </li>
      </ul>
    </div>
  </header>
</template>
