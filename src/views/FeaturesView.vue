<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import FeatureCard from '../components/FeatureCard.vue'
import CtaBand from '../components/CtaBand.vue'
import MangaPanel from '../components/MangaPanel.vue'

const privacy = [
  'Bubble text dideteksi di laptopmu sendiri. Nggak ada yang dikirim ke server kami.',
  'Cuma crop bubble text yang dikirim keluar, bukan halaman penuh.',
  'API key disimpan di perangkat, bukan di akun kami.',
]

const features = [
  { icon: 'fa-solid fa-key', tag: 'Bawa key sendiri', title: 'Pilih provider AI favoritmu.', body: 'Pakai Gemini, OpenAI, atau provider Custom yang OpenAI-compatible (OpenRouter, Groq, LM Studio, Ollama). Atur gaya terjemahan atau tulis prompt sendiri.', note: 'Key tersimpan di perangkat; server lokal tanpa key.' },
  { icon: 'fa-regular fa-comment', tag: 'Typesetting', title: 'Pas di setiap bubble text.', body: 'Oval, kotak, atau teks vertikal. Font sistem ikut menyesuaikan ruang bubble, dan teks bisa diedit langsung di panel kanan (klik 2x).', note: 'Bisa digeser dan di-resize manual.' },
  { icon: 'fa-solid fa-layer-group', tag: 'Multi-page', title: 'Satu chapter, sekali jalan.', body: 'Semua halaman masuk antrean; halaman yang belum punya bubble dideteksi otomatis dulu. Tinggal ditinggal, balik-balik sudah selesai.', note: 'Mode Multi-Page untuk lebih dari satu halaman ada di Pro.' },
  { icon: 'fa-solid fa-file-export', tag: 'Export', title: 'Baca di mana saja.', body: 'Simpan per halaman sebagai PNG, JPEG, atau WebP, atau bungkus semua halaman jadi satu ZIP berisi PNG.', note: 'Export ZIP ada di Pro.' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:pt-16">
    <SectionHeading as="h1" eyebrow="Fitur" title="Dari buka chapter sampai export." sub="Ini yang bisa kamu pakai di DaikanTL, tanpa pindah aplikasi." />
  </section>

  <section class="border-y-2 border-ink bg-paper-2">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2">
      <div>
        <SectionHeading eyebrow="Privasi" title="Halamanmu tetap di laptop." />
        <ul class="mt-6 flex flex-col text-sm">
          <li v-for="p in privacy" :key="p" class="flex items-start gap-3 border-b border-ink/20 py-3">
            <i class="fa-solid fa-check mt-1 text-xs text-red"></i>{{ p }}
          </li>
        </ul>
      </div>
      <figure class="panel p-3">
        <figcaption class="label mb-2 flex justify-between">
          <span>deteksi lokal</span><span class="text-red">1 bubble text</span>
        </figcaption>
        <MangaPanel boxes class="border-2 border-ink" />
        <p class="mt-2 text-xs text-ink-2">Kotak merah = area yang dikirim keluar. Sisanya tetap di laptop.</p>
      </figure>
    </div>
  </section>

  <section class="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-2">
    <FeatureCard v-for="f in features" :key="f.title" v-bind="f" />
  </section>

  <CtaBand title="Coba dulu, gratis." sub="Versi Free sudah cukup buat terjemahan santai." to="/download" label="Download gratis" />
</template>
