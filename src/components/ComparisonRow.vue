<script setup>
defineProps({
  label: { type: String, required: true },
  free: { type: [String, Boolean], required: true },
  pro: { type: [String, Boolean], required: true },
})
</script>

<template>
  <div role="row" class="grid grid-cols-[1.4fr_1fr_1fr] gap-3 border-b border-line px-4 py-3 text-sm last:border-0">
    <span role="rowheader" class="text-muted">{{ label }}</span>
    <span v-for="(v, i) in [free, pro]" :key="i" role="cell" :class="i ? 'font-medium' : ''">
      <i v-if="v === true" class="fa-solid fa-check text-accent" aria-label="Ada"></i>
      <span v-else-if="v === false" class="text-muted" aria-label="Tidak ada">—</span>
      <template v-else>{{ v }}</template>
    </span>
  </div>
</template>
