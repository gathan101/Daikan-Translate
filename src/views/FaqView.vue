<script setup>
import { ref, computed } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { faqs, faqCategories } from '../data/faq.js'

const active = ref('semua')
const items = computed(() => (active.value === 'semua' ? faqs : faqs.filter((f) => f.cat === active.value)))
const tabs = [{ id: 'semua', label: 'Semua' }, ...faqCategories]

const nav = ref(null)
const scrollTabs = (dir) => nav.value?.scrollBy({ left: dir * 160, behavior: 'smooth' })
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:pt-16">
    <SectionHeading as="h1" eyebrow="FAQ" title="Yang sering ditanya." sub="Kalau belum kejawab di sini, tanya langsung di bawah." />
  </section>

  <section class="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 pb-16 md:grid-cols-[220px_1fr]">
    <div class="flex items-center gap-2 md:block">
      <nav ref="nav" aria-label="Kategori FAQ" class="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-ink/10 [&::-webkit-scrollbar-thumb]:bg-ink/40 md:flex-col md:gap-0">
        <button
          v-for="t in tabs"
          :key="t.id"
          class="shrink-0 border-2 px-4 py-2 text-left text-sm md:border-0 md:border-l-4 md:py-2.5"
          :class="active === t.id ? 'border-ink font-bold md:border-red' : 'border-ink/20 text-ink-2 hover:text-ink md:border-ink/10'"
          :aria-pressed="active === t.id"
          @click="active = t.id"
        >{{ t.label }}</button>
      </nav>
      <div class="flex shrink-0 flex-col gap-1 md:hidden">
        <button type="button" aria-label="Geser kategori ke kiri" class="border-2 border-ink/25 p-1.5 hover:border-ink" @click="scrollTabs(-1)">
          <i class="fa-solid fa-chevron-left text-xs"></i>
        </button>
        <button type="button" aria-label="Geser kategori ke kanan" class="border-2 border-ink/25 p-1.5 hover:border-ink" @click="scrollTabs(1)">
          <i class="fa-solid fa-chevron-right text-xs"></i>
        </button>
      </div>
    </div>
    <FaqAccordion :items="items" />
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20">
    <div class="bg-ink p-8 text-paper sm:p-10">
      <h2 class="text-2xl font-black">Masih ada yang mengganjal?</h2>
      <p class="mt-1 text-sm text-paper/65">Mau tanya langsung? Klik, nanti kebuka profil Discord-ku.</p>
      <a
        href="https://discord.com/users/336445936865640449"
        target="_blank"
        rel="noreferrer"
        class="btn btn-red mt-6 !border-red"
      >
        <i class="fa-brands fa-discord"></i> Chat di Discord
      </a>
    </div>
  </section>
</template>
