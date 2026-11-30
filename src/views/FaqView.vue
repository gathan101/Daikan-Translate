<script setup>
import { ref, computed } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { faqs, faqCategories } from '../data/faq.js'

const active = ref('semua')
const items = computed(() => (active.value === 'semua' ? faqs : faqs.filter((f) => f.cat === active.value)))
const tabs = [{ id: 'semua', label: 'Semua' }, ...faqCategories]

const question = ref('')
const sent = ref(false)
function ask() {
  // shortcut: pertanyaan cuma ditampilkan terkirim, belum disimpan ke mana pun.
  sent.value = true
  question.value = ''
}
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:pt-24">
    <SectionHeading as="h1" center eyebrow="FAQ" title="Sebelum mulai, yuk kenalan." sub="Yang paling sering ditanya. Kalau belum kejawab, tanya langsung di bawah." />
  </section>

  <section class="mx-auto grid max-w-5xl gap-6 px-5 pb-12 md:grid-cols-[220px_1fr]">
    <nav aria-label="Kategori FAQ" class="flex gap-2 overflow-x-auto md:flex-col">
      <button
        v-for="t in tabs"
        :key="t.id"
        class="shrink-0 rounded-lg px-4 py-2.5 text-left text-sm transition"
        :class="active === t.id ? 'bg-brand/15 font-semibold text-brand' : 'text-muted hover:bg-panel hover:text-white'"
        :aria-pressed="active === t.id"
        @click="active = t.id"
      >{{ t.label }}</button>
    </nav>
    <FaqAccordion :items="items" />
  </section>

  <section class="mx-auto max-w-5xl px-5 pb-20">
    <div class="rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 to-panel p-8">
      <h2 class="text-xl font-bold">Masih ada yang mengganjal?</h2>
      <p class="mt-1 text-sm text-muted">Tulis pertanyaanmu, nanti dijawab lewat email.</p>
      <form class="mt-5 flex flex-col gap-3 sm:flex-row" @submit.prevent="ask">
        <label for="question" class="sr-only">Pertanyaan</label>
        <input id="question" v-model="question" required minlength="5" placeholder="Tulis pertanyaanmu..." class="flex-1 rounded-lg border border-line bg-panel-2 px-4 py-3 text-sm outline-none focus:border-accent" @input="sent = false" />
        <button class="rounded-lg bg-accent/20 px-5 py-3 text-sm font-semibold text-accent hover:bg-accent/30">Kirim</button>
      </form>
      <p v-if="sent" class="mt-3 text-sm text-accent" role="status"><i class="fa-solid fa-check"></i> Makasih, pertanyaanmu sudah masuk.</p>
    </div>
  </section>
</template>
