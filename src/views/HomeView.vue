<script setup>
import BeforeAfter from '../components/BeforeAfter.vue'
import CtaBand from '../components/CtaBand.vue'
import { release } from '../data/download.js'

const steps = [
  { num: '1', title: 'Masukkan halaman', body: 'Tarik satu gambar, atau satu folder chapter sekaligus.', span: 'md:col-span-3' },
  { num: '2', title: 'Bubble text ketemu sendiri', body: 'Deteksi jalan di laptop. Kalau ada yang meleset, tinggal geser kotaknya.', span: 'md:col-span-4' },
  { num: '3', title: 'Terjemah, lalu export', body: 'Teks Indonesianya masuk ke bubble text, ukuran font menyesuaikan, lalu disimpan jadi gambar.', span: 'md:col-span-5' },
]

const points = [
  { title: 'Halamanmu nggak diunggah.', body: 'Yang keluar dari laptop cuma potongan bubble text kecil, langsung ke layanan AI. Nggak lewat server kami.' },
  { title: 'Pakai API key sendiri.', body: 'Pilih Gemini, OpenAI, atau provider Custom OpenAI-compatible. Key disimpan di perangkatmu, nggak ada kuota rebutan atau tagihan dari kami.' },
  { title: 'Teks dirapikan otomatis.', body: 'Font menyesuaikan bentuk bubble text: oval, kotak, atau vertikal. Yang kurang pas bisa diedit manual.' },
]
</script>

<template>
  <section class="mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:items-center">
    <div>
      <p class="label">日本語 → Bahasa Indonesia</p>
      <h1 class="mt-4 text-5xl leading-[1.02] font-black tracking-tight sm:text-6xl">
        Baca manga Jepang dalam <span class="text-red">Bahasa Indonesia.</span>
      </h1>
      <p class="mt-6 max-w-md text-lg text-ink-2">
        DaikanTL menemukan bubble text, menerjemahkan isinya, lalu menulis ulang ke dalam bubble text-nya. Semua dari laptopmu.
      </p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <RouterLink to="/download" class="btn btn-red">
          <i class="fa-brands fa-windows"></i> Download gratis
        </RouterLink>
        <RouterLink to="/harga" class="btn">Lihat harga Pro</RouterLink>
      </div>
      <p class="label mt-5">Windows 10/11 · {{ release.size }} · versi Free tanpa batas waktu</p>
    </div>
    <BeforeAfter />
  </section>

  <section class="border-y-2 border-ink bg-paper-2">
    <div class="mx-auto max-w-6xl px-5 py-16">
      <h2 class="text-3xl font-black tracking-tight">Cara pakainya</h2>
      <ol class="mt-8 grid gap-3 md:grid-cols-12">
        <li v-for="s in steps" :key="s.num" class="panel relative flex min-h-44 flex-col justify-end p-5" :class="s.span">
          <span class="absolute top-3 left-4 text-5xl font-black text-red">{{ s.num }}</span>
          <h3 class="mt-14 font-bold">{{ s.title }}</h3>
          <p class="mt-1 text-sm text-ink-2">{{ s.body }}</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-16">
    <h2 class="max-w-md text-3xl font-black tracking-tight">Kenapa dibuat begini</h2>
    <dl class="mt-8 border-t-2 border-ink">
      <div v-for="p in points" :key="p.title" class="grid gap-2 border-b border-ink/20 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10">
        <dt class="text-lg font-bold">{{ p.title }}</dt>
        <dd class="text-ink-2">{{ p.body }}</dd>
      </div>
    </dl>
  </section>

  <CtaBand title="Coba versi gratisnya dulu." sub="Free cukup buat terjemahan santai. Upgrade kalau sudah rutin." to="/download" label="Download gratis" />
</template>
