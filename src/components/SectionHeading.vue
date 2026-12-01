<script setup>
defineProps({
  eyebrow: String,
  title: String,
  sub: String,
  as: { type: String, default: 'h2' },
})
</script>

<template>
  <div class="max-w-2xl">
    <p v-if="eyebrow" class="label mb-3">{{ eyebrow }}</p>
    <component :is="as" class="font-black tracking-tight" :class="as === 'h1' ? 'text-4xl leading-tight sm:text-5xl' : 'text-2xl sm:text-3xl'">
      <slot>{{ title }}</slot>
    </component>
    <p v-if="sub" class="mt-4 text-ink-2" :class="as === 'h1' ? 'text-lg' : ''">{{ sub }}</p>
  </div>
</template>
