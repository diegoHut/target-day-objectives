<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 28 },
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- Sustentabilidad: hoja -->
    <g v-if="name === 'leaf'">
      <path d="M4 20c0-8 6-14 16-14 0 10-6 16-14 16" />
      <path d="M4 20c4-4 8-6 12-8" />
    </g>

    <!-- Seguridad: escudo -->
    <g v-else-if="name === 'shield'">
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </g>

    <!-- Mantenimiento: llave inglesa -->
    <g v-else-if="name === 'wrench'">
      <path d="M15.5 3.5a4.5 4.5 0 00-4.1 6.4L4 17.3V21h3.7l7.4-7.4a4.5 4.5 0 006.4-4.1l-2.7 2.7-2.3-2.3 2.7-2.7a4.5 4.5 0 00-3.7-2.7z" />
    </g>

    <!-- Digitalización: grid -->
    <g v-else-if="name === 'grid'">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </g>

    <!-- Ergonomía: persona con postura -->
    <g v-else-if="name === 'ergonomia'">
      <circle cx="12" cy="4.5" r="1.8" />
      <path d="M12 7v5" />
      <path d="M12 9l-4 2" />
      <path d="M12 9l4 2" />
      <path d="M12 12l-3 6" />
      <path d="M12 12l3 6" />
    </g>
  </svg>
</template>