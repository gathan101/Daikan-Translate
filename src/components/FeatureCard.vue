<script setup>
defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  tag: String,
  note: String,
})
</script>

<template>
  <article class="panel flex flex-col p-6">
    <div class="flex items-center gap-3">
      <i :class="icon" class="text-red" aria-hidden="true"></i>
      <span v-if="tag" class="label">{{ tag }}</span>
    </div>
    <h3 class="mt-4 text-lg font-bold">{{ title }}</h3>
    <p class="mt-2 text-sm leading-relaxed text-ink-2">{{ body }}</p>
    <p v-if="note" class="mt-auto border-t border-ink/20 pt-3 text-xs text-ink-2">{{ note }}</p>
  </article>
</template>
