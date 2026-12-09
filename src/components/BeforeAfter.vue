<script setup>
import { ref } from 'vue'
import MangaPanel from './MangaPanel.vue'

const mode = ref('translated')
const modes = [
  { id: 'original', label: 'Asli' },
  { id: 'translated', label: 'Terjemahan' },
]
</script>

<template>
  <figure class="panel flex flex-col">
    <div class="flex items-center justify-between gap-3 border-b-2 border-ink px-4 py-2.5">
      <figcaption class="label">
        {{ mode === 'original' ? 'teks asli, bubble text terdeteksi' : 'setelah lewat DaikanTL' }}
      </figcaption>
      <div role="radiogroup" aria-label="Tampilan panel" class="flex border-2 border-ink">
        <button
          v-for="m in modes"
          :key="m.id"
          role="radio"
          :aria-checked="mode === m.id"
          class="px-3.5 py-1.5 text-sm font-bold"
          :class="mode === m.id ? 'bg-ink text-paper' : 'hover:bg-paper-2'"
          @click="mode = m.id"
        >{{ m.label }}</button>
      </div>
    </div>
    <div class="tone grid flex-1 place-items-center p-5 sm:p-8">
      <MangaPanel :translated="mode === 'translated'" :boxes="mode === 'original'" class="w-full border-2 border-ink" />
    </div>
  </figure>
</template>
