<script setup>
defineProps({
  num: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  last: Boolean,
})
</script>

<template>
  <li class="flex flex-1 items-start gap-4">
    <span class="text-4xl font-extrabold text-brand">{{ num }}</span>
    <div class="flex-1">
      <h3 class="font-bold">{{ title }}</h3>
      <p class="mt-1 text-sm text-muted">{{ body }}</p>
    </div>
    <i v-if="!last" class="fa-solid fa-arrow-right mt-3 hidden text-muted md:block" aria-hidden="true"></i>
  </li>
</template>
