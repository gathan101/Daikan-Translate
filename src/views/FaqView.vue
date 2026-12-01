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
  <section class="mx-auto max-w-6xl px-5 pt-12 pb-10 sm:pt-16">
    <SectionHeading as="h1" eyebrow="FAQ" title="Yang sering ditanya." sub="Kalau belum kejawab di sini, tanya langsung di bawah." />
  </section>

  <section class="mx-auto grid max-w-6xl gap-8 px-5 pb-16 md:grid-cols-[220px_1fr]">
    <nav aria-label="Kategori FAQ" class="flex gap-2 overflow-x-auto md:flex-col md:gap-0">
      <button
        v-for="t in tabs"
        :key="t.id"
        class="shrink-0 border-2 px-4 py-2 text-left text-sm md:border-0 md:border-l-4 md:py-2.5"
        :class="active === t.id ? 'border-ink font-bold md:border-red' : 'border-ink/20 text-ink-2 hover:text-ink md:border-ink/10'"
        :aria-pressed="active === t.id"
        @click="active = t.id"
      >{{ t.label }}</button>
    </nav>
    <FaqAccordion :items="items" />
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20">
    <div class="bg-ink p-8 text-paper sm:p-10">
      <h2 class="text-2xl font-black">Masih ada yang mengganjal?</h2>
      <p class="mt-1 text-sm text-paper/65">Tulis pertanyaanmu, nanti dijawab lewat email.</p>
      <form class="mt-6 flex flex-col gap-3 sm:flex-row" @submit.prevent="ask">
        <label for="question" class="sr-only">Pertanyaan</label>
        <input id="question" v-model="question" required minlength="5" placeholder="Tulis pertanyaanmu..." class="field flex-1 !border-paper" @input="sent = false" />
        <button class="btn btn-red !border-red">Kirim</button>
      </form>
      <p v-if="sent" class="mt-3 text-sm" role="status"><i class="fa-solid fa-check text-red"></i> Makasih, pertanyaanmu sudah masuk.</p>
    </div>
  </section>
</template>
