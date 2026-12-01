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
    <div class="flex flex-col gap-6 bg-ink p-8 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-10">
      <div>
        <h2 class="text-2xl font-black sm:text-3xl">{{ title }}</h2>
        <p v-if="sub" class="mt-2 text-paper/65">{{ sub }}</p>
      </div>
      <RouterLink :to="to" class="btn btn-red shrink-0 !border-red">{{ label }}</RouterLink>
    </div>
  </section>
</template>
