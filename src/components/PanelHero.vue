<!-- src/components/PanelHero.vue -->
<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  titulo: { type: String, required: true },
  subtitulo: { type: String, default: '' },
  hint: { type: String, default: '' },
})
</script>

<template>
  <section class="panel hero">
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <h1 v-html="titulo" />
    <p v-if="subtitulo" class="sub">{{ subtitulo }}</p>
    <div v-if="hint" class="hint">↓ {{ hint }}</div>
  </section>
</template>

<style scoped>
.hero { gap: 14px; }
.hero h1 { font-size: 50px; line-height: 1.05; letter-spacing: -0.02em; }
.hero .accent { color: var(--accent); }
.hero .sub { color: #94a3b8; font-size: 15px; max-width: 26ch; }
.hint {
  margin-top: 28px;
  font-size: 25px;
  color: #94a3b8;
  animation: bounce 1.8s infinite;
}
@keyframes bounce { 50% { transform: translateY(6px); } }
</style>