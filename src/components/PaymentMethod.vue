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
    class="flex cursor-pointer flex-col gap-1.5 border-2 p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red"
    :class="model === value ? 'border-ink bg-ink text-paper' : 'border-ink/25 bg-white hover:border-ink'"
  >
    <input v-model="model" type="radio" name="method" :value="value" class="sr-only" />
    <i :class="icon" class="text-lg" aria-hidden="true"></i>
    <span class="text-sm font-bold">{{ label }}</span>
    <span v-if="hint" class="text-xs" :class="model === value ? 'text-paper/65' : 'text-ink-2'">{{ hint }}</span>
  </label>
</template>
