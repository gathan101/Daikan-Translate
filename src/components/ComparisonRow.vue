<script setup>
defineProps({
  label: { type: String, required: true },
  free: { type: [String, Boolean], required: true },
  pro: { type: [String, Boolean], required: true },
})
</script>

<template>
  <div role="row" class="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-b border-ink/20 px-4 py-3 text-sm last:border-0 odd:bg-paper-2/60">
    <span role="rowheader">{{ label }}</span>
    <span v-for="(v, i) in [free, pro]" :key="i" role="cell" :class="i ? 'font-bold' : 'text-ink-2'">
      <i v-if="v === true" class="fa-solid fa-check text-red" aria-label="Ada"></i>
      <span v-else-if="v === false" class="text-ink-2" aria-label="Tidak ada">—</span>
      <template v-else>{{ v }}</template>
    </span>
  </div>
</template>
