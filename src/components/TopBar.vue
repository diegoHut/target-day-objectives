<!-- src/components/TopBar.vue -->
<script setup>
import logoUrl from '../assets/hutchinson-logo.png'

defineProps({ modo: { type: String, required: true } })
const emit = defineEmits(['update:modo'])
</script>

<template>
  <header class="topbar">
    <img :src="logoUrl" alt="Logo" class="brand-logo" />
    <!-- <span class="brand">Cierre de año</span> -->
    <div class="toggle" role="tablist" aria-label="Cambiar año">
      <button
        role="tab"
        :aria-selected="modo === '2026'"
        :class="{ active: modo === '2026' }"
        @click="emit('update:modo', '2026')"
      >Resultados 2026</button>
      <button
        role="tab"
        :aria-selected="modo === '2027'"
        :class="{ active: modo === '2027' }"
        @click="emit('update:modo', '2027')"
      >Objetivos 2027</button>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: color-mix(in srgb, var(--bg) 80%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #1e293b;
}
.brand { font-weight: 600; font-size: 13px; letter-spacing: 0.02em; }
.brand-logo { height: 28px; width: auto; display: block; }
.toggle {
  display: inline-flex;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 999px;
  padding: 3px;
}
.toggle button {
  border: 0;
  background: transparent;
  color: #94a3b8;
  font: inherit;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.25s, color 0.25s;
}
.toggle button.active {
  background: var(--accent);
  color: #04121a;
  font-weight: 600;
}
</style>