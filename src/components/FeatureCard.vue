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
  <article class="flex flex-col rounded-xl border border-line bg-panel p-6 transition hover:-translate-y-0.5 hover:border-brand/50">
    <div class="flex items-start justify-between">
      <span class="grid h-10 w-10 place-items-center rounded-lg bg-brand/15 text-brand"><i :class="icon"></i></span>
      <span v-if="tag" class="text-[10px] font-semibold uppercase tracking-widest text-muted">{{ tag }}</span>
    </div>
    <h3 class="mt-5 font-bold">{{ title }}</h3>
    <p class="mt-2 text-sm leading-relaxed text-muted">{{ body }}</p>
    <p v-if="note" class="mt-auto pt-5 text-xs text-accent">{{ note }}</p>
  </article>
</template>
