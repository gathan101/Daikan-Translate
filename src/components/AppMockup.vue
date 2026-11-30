<script setup>
import MangaPanel from './MangaPanel.vue'

const pages = ['chapter-01.png', 'chapter-02.png', 'chapter-03.png']
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-line bg-panel shadow-2xl shadow-black/50">
    <div class="flex items-center gap-2 border-b border-line px-4 py-3">
      <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span>
      <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span>
      <span class="mx-auto text-xs text-muted">DaikanTL — chapter-01.png</span>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-[160px_1fr]">
      <aside class="hidden flex-col gap-1 border-r border-line p-3 text-xs md:flex">
        <p class="mb-2 text-[10px] uppercase tracking-widest text-muted">Halaman</p>
        <p v-for="(page, i) in pages" :key="page" class="truncate rounded-md px-2 py-1.5" :class="i === 0 ? 'bg-brand/15 text-white' : 'text-muted'">
          <i class="fa-regular fa-image mr-1.5"></i>{{ page }}
        </p>
      </aside>
      <div class="p-3">
        <div class="grid grid-cols-2 gap-3">
          <figure>
            <figcaption class="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted">Original</figcaption>
            <MangaPanel boxes class="overflow-hidden rounded-md" />
          </figure>
          <figure>
            <figcaption class="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-accent">Translated</figcaption>
            <MangaPanel translated class="overflow-hidden rounded-md" />
          </figure>
        </div>
        <div class="mt-3 flex justify-end">
          <span class="rounded-md bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Export <i class="fa-solid fa-download ml-1"></i></span>
        </div>
      </div>
    </div>
  </div>
</template>
