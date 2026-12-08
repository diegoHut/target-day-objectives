<!-- src/components/CategoryIcon.vue -->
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

    <!-- Mantenimiento: llave -->
    <g v-else-if="name === 'wrench'">
      <path d="M14.5 4.5a4 4 0 105.5 5.5L10 20l-3 1 1-3L18.5 6.5" />
      <path d="M6 18l-2 2" />
    </g>

    <!-- Digitalización: grid -->
    <g v-else-if="name === 'grid'">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </g>
  </svg>
</template>