<script setup>
// Panel manga ilustrasi (SVG) supaya tidak memakai gambar manga berhak cipta.
defineProps({
  translated: Boolean,
  boxes: Boolean,
})
</script>

<template>
  <svg viewBox="0 0 320 220" class="block h-auto w-full bg-white" role="img" :aria-label="translated ? 'Panel manga setelah diterjemahkan' : 'Panel manga asli berbahasa Jepang'">
    <g fill="none" stroke="#111" stroke-width="2">
      <path d="M0 175h320" />
      <rect x="185" y="120" width="40" height="55" />
      <rect x="232" y="100" width="36" height="75" />
      <rect x="275" y="130" width="45" height="45" />
      <path d="M192 132h8M207 132h8M192 148h8M207 148h8M240 112h8M254 112h8M240 128h8M254 128h8" />
    </g>
    <g stroke="#111" stroke-width="2.5" stroke-linejoin="round">
      <path d="M40 220c4-34 22-52 52-52s48 18 52 52" fill="#fff" />
      <path d="M60 175c14 10 50 10 64 0l-6 22H66z" fill="#d9d9d9" />
      <ellipse cx="92" cy="112" rx="38" ry="44" fill="#fff" />
      <path d="M52 108c-2-38 20-58 42-58s44 18 40 58c-6-14-12-24-14-34-14 12-38 14-54 8-6 10-10 18-14 26z" fill="#1a1a1a" />
      <path d="M76 116v8M106 116v8" stroke-width="3.5" stroke-linecap="round" />
      <path d="M86 140q6 4 12 0" fill="none" />
    </g>
    <path d="M218 12c34 0 60 16 60 40s-26 40-60 40c-10 0-18-1-26-4l-22 14 8-20c-12-8-20-18-20-30 0-24 26-40 60-40z" fill="#fff" stroke="#111" stroke-width="2.5" />
    <g font-family="sans-serif" fill="#111" text-anchor="middle">
      <template v-if="translated">
        <text x="218" y="42" font-size="12" font-weight="700">BESOK KITA</text>
        <text x="218" y="58" font-size="12" font-weight="700">KETEMU LAGI,</text>
        <text x="218" y="74" font-size="12" font-weight="700">KAN?</text>
      </template>
      <template v-else>
        <text x="218" y="48" font-size="15">明日も、</text>
        <text x="218" y="68" font-size="15">会えるよね?</text>
      </template>
    </g>
    <rect v-if="boxes" x="160" y="14" width="116" height="78" fill="#ef354222" stroke="#ef3542" stroke-width="2" />
  </svg>
</template>
