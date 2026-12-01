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
  <div class="border-t-2 border-ink">
    <div v-for="(item, i) in items" :key="item.q" class="border-b border-ink/25">
      <h3>
        <button
          :id="`faq-btn-${i}`"
          class="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold"
          :aria-expanded="openIndex === i"
          :aria-controls="`faq-panel-${i}`"
          @click="toggle(i)"
        >
          {{ item.q }}
          <span class="shrink-0 font-mono text-xl text-red" aria-hidden="true">{{ openIndex === i ? '−' : '+' }}</span>
        </button>
      </h3>
      <div v-show="openIndex === i" :id="`faq-panel-${i}`" role="region" :aria-labelledby="`faq-btn-${i}`" class="max-w-2xl pb-6 leading-relaxed text-ink-2">
        {{ item.a }}
      </div>
    </div>
  </div>
</template>
