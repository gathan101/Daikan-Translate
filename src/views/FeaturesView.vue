<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import FeatureCard from '../components/FeatureCard.vue'
import CtaBand from '../components/CtaBand.vue'
import MangaPanel from '../components/MangaPanel.vue'

const privacy = [
  'Deteksi balon jalan di laptop, bukan di server orang.',
  'Cuma crop balon yang dikirim keluar, bukan halaman penuh.',
  'API key disimpan di perangkat, bukan di akun kami.',
]

const features = [
  { icon: 'fa-solid fa-key', tag: 'Bawa key sendiri', title: 'Kualitas AI, kunci sendiri.', body: 'Mau hasilnya lebih natural? Pilih gaya terjemahan atau tulis prompt sendiri.', note: 'Key cuma disimpan di perangkat.' },
  { icon: 'fa-regular fa-comment', tag: 'Typesetting', title: 'Pas di setiap balon.', body: 'Oval, kotak, atau teks vertikal. Font menyesuaikan ruang yang ada.', note: 'Bisa digeser dan di-resize manual.' },
  { icon: 'fa-solid fa-layer-group', tag: 'Multi-page', title: 'Satu chapter, sekali jalan.', body: 'Semua halaman diantre, kamu bisa ninggalin sambil ngerjain hal lain.', note: 'Batch satu chapter ada di Pro.' },
  { icon: 'fa-solid fa-file-export', tag: 'Export', title: 'Baca di mana saja.', body: 'Export PNG, JPEG, atau WebP, lalu unggah ke tempat biasamu.', note: 'JPEG & WebP ada di Pro.' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:pt-24">
    <SectionHeading as="h1" center eyebrow="Fitur" title="Semua alatnya. Satu alur kerja." sub="Ini yang bisa dipakai, dari buka chapter sampai export." />
  </section>

  <section class="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 md:grid-cols-2">
    <div>
      <SectionHeading eyebrow="Privasi" title="Halamanmu, tetap milikmu." />
      <ul class="mt-6 flex flex-col gap-3 text-sm">
        <li v-for="p in privacy" :key="p" class="flex items-start gap-3">
          <i class="fa-solid fa-check mt-1 text-xs text-accent"></i>{{ p }}
        </li>
      </ul>
    </div>
    <figure class="rounded-xl border border-line bg-panel p-3">
      <figcaption class="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-widest">
        <span class="text-muted">Deteksi lokal</span><span class="text-accent">1 balon</span>
      </figcaption>
      <MangaPanel boxes class="overflow-hidden rounded-md" />
      <p class="mt-2 text-xs text-muted">Kotak merah = area yang dikirim keluar. Sisanya tetap di laptop.</p>
    </figure>
  </section>

  <section class="mx-auto grid max-w-6xl gap-5 px-5 pb-20 sm:grid-cols-2">
    <FeatureCard v-for="f in features" :key="f.title" v-bind="f" />
  </section>

  <CtaBand title="Coba dulu, gratis." sub="Versi Free sudah cukup buat terjemahan santai." to="/download" label="Download gratis" />
</template>
