<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { release } from '../data/download.js'

const links = [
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
  <header class="sticky top-0 z-40 border-b-2 border-ink bg-paper">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Navigasi utama">
      <RouterLink to="/" class="flex items-center gap-2.5">
        <img src="/logo.svg" alt="" class="h-7 w-7" />
        <span class="text-lg font-black tracking-tight">DaikanTL</span>
        <span class="label hidden sm:inline">v{{ release.version }}</span>
      </RouterLink>

      <ul class="hidden items-center gap-7 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="border-b-2 border-transparent py-1 text-sm font-medium hover:border-ink"
            exact-active-class="!border-red"
          >{{ link.label }}</RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <RouterLink to="/checkout" class="btn btn-ink hidden !py-2 text-sm sm:inline-flex">Beli Pro</RouterLink>
        <button
          class="grid h-10 w-10 place-items-center border-2 border-ink md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Tutup menu' : 'Buka menu'"
          @click="open = !open"
        >
          <i :class="open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
        </button>
      </div>
    </nav>

    <div v-show="open" id="mobile-menu" class="border-t-2 border-ink bg-paper md:hidden">
      <ul class="flex flex-col px-5 py-3">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to" class="block border-b border-ink/15 py-3 font-medium" exact-active-class="text-red">{{ link.label }}</RouterLink>
        </li>
        <li>
          <RouterLink to="/checkout" class="btn btn-ink mt-3 w-full">Beli Pro</RouterLink>
        </li>
      </ul>
    </div>
  </header>
</template>
