<script setup>
import SectionHeading from '../components/SectionHeading.vue'
import AppMockup from '../components/AppMockup.vue'
import FeatureCard from '../components/FeatureCard.vue'
import StepCard from '../components/StepCard.vue'
import CtaBand from '../components/CtaBand.vue'
import MangaPanel from '../components/MangaPanel.vue'

const highlights = [
  { icon: 'fa-solid fa-shield-halved', tag: '01', title: 'Privat, bukan tontonan.', body: 'Deteksi balon jalan lokal di laptop. Yang keluar cuma crop balon kecil, bukan halaman utuh.' },
  { icon: 'fa-solid fa-key', tag: '02', title: 'API milikmu, kendali penuh.', body: 'Key Gemini kamu sendiri, disimpan di perangkat. Jadi nggak ada kuota bareng atau tagihan kejutan.' },
  { icon: 'fa-solid fa-wand-magic-sparkles', tag: '03', title: 'Rapi tanpa ngedit satu-satu.', body: 'Teks otomatis masuk ke balon dan ukurannya nyesuai ruang. Kalau kurang pas, tinggal geser.' },
]

const steps = [
  { num: '01', title: 'Unggah', body: 'Tarik gambar, atau satu folder chapter sekaligus.' },
  { num: '02', title: 'Deteksi', body: 'Balon ketemu otomatis. Yang meleset aja yang dikoreksi.' },
  { num: '03', title: 'Translate & Export', body: 'Teks masuk, hasilnya bisa langsung di-export.' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-20 text-center sm:pt-24">
    <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Penerjemah manga Jepang → Indonesia</p>
    <h1 class="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
      Beda bahasa.<br /><span class="text-brand">Tetap satu cerita.</span>
    </h1>
    <p class="mx-auto mt-5 max-w-xl text-muted">
      DaikanTL nerjemahin manga Jepang ke Bahasa Indonesia. Semua jalan di laptop, dan yang dikirim ke Gemini cuma potongan balonnya.
    </p>
    <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <RouterLink to="/download" class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-semibold transition hover:bg-brand-dark">
        <i class="fa-solid fa-download"></i> Download untuk Windows
      </RouterLink>
      <RouterLink to="/harga" class="inline-flex items-center justify-center gap-2 rounded-lg bg-panel-2 px-6 py-3 font-semibold transition hover:bg-line">
        Beli Pro <i class="fa-solid fa-arrow-right text-xs"></i>
      </RouterLink>
    </div>
    <p class="mt-4 text-xs text-muted">Windows 10/11 · pakai API key Gemini sendiri · gambar nggak diunggah ke mana-mana</p>
    <div class="mt-14 text-left">
      <AppMockup />
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20">
    <SectionHeading eyebrow="Kenapa dibuat begini" title="Fokus ke cerita, bukan prosesnya." />
    <div class="mt-10 grid gap-5 md:grid-cols-3">
      <FeatureCard v-for="h in highlights" :key="h.title" v-bind="h" />
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20">
    <SectionHeading eyebrow="Cara pakainya" title="Tiga langkah. Selesai." />
    <ol class="mt-10 flex flex-col gap-8 md:flex-row md:gap-6">
      <StepCard v-for="(s, i) in steps" :key="s.num" v-bind="s" :last="i === steps.length - 1" />
    </ol>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20">
    <SectionHeading eyebrow="Ruang kerja" title="Dua panel, biar gampang bandingin." sub="Asli di kiri, terjemahan di kanan. Zoom dan geser tanpa buka aplikasi lain." />
    <div class="mt-10 grid gap-5 sm:grid-cols-2">
      <figure class="rounded-xl border border-line bg-panel p-3">
        <figcaption class="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted">01 · Original</figcaption>
        <MangaPanel class="overflow-hidden rounded-md" />
      </figure>
      <figure class="rounded-xl border border-line bg-panel p-3">
        <figcaption class="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accent">02 · Translated</figcaption>
        <MangaPanel translated class="overflow-hidden rounded-md" />
      </figure>
    </div>
  </section>

  <CtaBand title="Belum yakin? Coba versi gratisnya dulu." sub="Versi Free bisa dipakai tanpa batas waktu." to="/download" label="Download gratis" />
</template>
