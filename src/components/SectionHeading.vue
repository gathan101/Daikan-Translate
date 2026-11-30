<script setup>
defineProps({
  eyebrow: String,
  title: String,
  sub: String,
  center: Boolean,
  as: { type: String, default: 'h2' },
})
</script>

<template>
  <div :class="center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p v-if="eyebrow" class="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">{{ eyebrow }}</p>
    <component :is="as" class="font-extrabold tracking-tight" :class="as === 'h1' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'">
      <slot>{{ title }}</slot>
    </component>
    <p v-if="sub" class="mt-3 text-muted">{{ sub }}</p>
  </div>
</template>
