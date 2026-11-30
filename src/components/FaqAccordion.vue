<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
})

const openIndex = ref(0)
watch(() => props.items, () => (openIndex.value = 0))

const toggle = (i) => (openIndex.value = openIndex.value === i ? -1 : i)
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-for="(item, i) in items" :key="item.q" class="rounded-xl border border-line bg-panel">
      <h3>
        <button
          :id="`faq-btn-${i}`"
          class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
          :aria-expanded="openIndex === i"
          :aria-controls="`faq-panel-${i}`"
          @click="toggle(i)"
        >
          {{ item.q }}
          <i class="fa-solid fa-chevron-down text-xs text-muted transition" :class="openIndex === i ? 'rotate-180' : ''"></i>
        </button>
      </h3>
      <div v-show="openIndex === i" :id="`faq-panel-${i}`" role="region" :aria-labelledby="`faq-btn-${i}`" class="px-5 pb-5 text-sm leading-relaxed text-muted">
        {{ item.a }}
      </div>
    </div>
  </div>
</template>
