<script setup>
defineProps({
  title: { type: String, required: true },
  sub: String,
  to: { type: String, required: true },
  label: { type: String, required: true },
})
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-20">
    <div class="flex flex-col gap-6 rounded-2xl border border-brand/30 bg-gradient-to-r from-brand/20 to-panel p-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-2xl font-extrabold">{{ title }}</h2>
        <p v-if="sub" class="mt-2 text-muted">{{ sub }}</p>
      </div>
      <RouterLink :to="to" class="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold transition hover:bg-brand-dark">
        {{ label }} <i class="fa-solid fa-arrow-right text-xs"></i>
      </RouterLink>
    </div>
  </section>
</template>
