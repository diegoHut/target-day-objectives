<!-- src/components/PanelChapter.vue -->
<script setup>
import CategoryIcon from './CategoryIcon.vue'
defineProps({ categoria: { type: Object, required: true } })
</script>

<template>
  <section class="panel chapter">
    <div class="icon-wrap">
      <CategoryIcon :name="categoria.icono" :size="40" />
    </div>
    <p class="kicker">Capítulo</p>
    <h2>{{ categoria.nombre }}</h2>
    <div class="impacto">
      <span class="valor">{{ categoria.metricaImpacto.valor }}</span>
      <span class="etiqueta">{{ categoria.metricaImpacto.etiqueta }}</span>
    </div>
    <p class="acciones">
      {{ categoria.acciones.length }} acciones ·
      {{ categoria.acciones.map((a) => a.titulo).join(' · ') }}
    </p>
  </section>
</template>

<style scoped>
.icon-wrap {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background: #1e293b;
  color: var(--accent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 30%, transparent);
}
.chapter h2 { font-size: 34px; letter-spacing: -0.01em; }
.impacto { display: flex; align-items: baseline; gap: 10px; margin-top: 8px; }
.impacto .valor { font-size: 52px; font-weight: 700; color: var(--accent); }
.impacto .etiqueta { font-size: 13px; color: #94a3b8; }
.acciones { font-size: 13px; color: #94a3b8; margin-top: 14px; line-height: 1.5; }
</style>
