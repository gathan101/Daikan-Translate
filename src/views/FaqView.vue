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

const question = ref('')
const sending = ref(false)
const sent = ref(false)
const askError = ref('')
async function ask() {
  sending.value = true
  askError.value = ''
  sent.value = false
  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question.value }),
    })
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Gagal mengirim.')
    sent.value = true
    question.value = ''
  } catch (e) {
    askError.value = e.message
  }
  sending.value = false
}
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
      <p class="mt-1 text-sm text-paper/65">Tulis pertanyaanmu, langsung masuk ke Discord-ku.</p>
      <form class="mt-6 flex flex-col gap-3 sm:flex-row" @submit.prevent="ask">
        <label for="question" class="sr-only">Pertanyaan</label>
        <input id="question" v-model="question" required minlength="5" maxlength="1500" placeholder="Tulis pertanyaanmu..." class="field flex-1 !border-paper" @input="sent = false" />
        <button :disabled="sending" class="btn btn-red !border-red"><i v-if="sending" class="fa-solid fa-spinner fa-spin"></i> Kirim</button>
      </form>
      <p v-if="sent" class="mt-3 text-sm" role="status"><i class="fa-solid fa-check text-red"></i> Makasih, pertanyaanmu sudah masuk.</p>
      <p v-else-if="askError" class="mt-3 text-sm text-red" role="alert">{{ askError }}</p>
    </div>
  </section>
</template>
