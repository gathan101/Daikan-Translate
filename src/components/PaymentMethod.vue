<script setup>
defineProps({
  value: { type: String, required: true },
  icon: { type: String, required: true },
  label: { type: String, required: true },
  hint: String,
})
const model = defineModel()
</script>

<template>
  <label
    class="flex cursor-pointer flex-col gap-2 rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
    :class="model === value ? 'border-accent bg-accent/10' : 'border-line bg-panel-2 hover:border-muted'"
  >
    <input v-model="model" type="radio" name="method" :value="value" class="sr-only" />
    <span class="flex items-center justify-between">
      <i :class="[icon, model === value ? 'text-accent' : '']" class="text-lg"></i>
      <i v-if="model === value" class="fa-solid fa-circle-check text-accent"></i>
    </span>
    <span class="text-sm font-semibold">{{ label }}</span>
    <span v-if="hint" class="text-xs text-muted">{{ hint }}</span>
  </label>
</template>
