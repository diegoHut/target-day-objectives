<!-- src/components/MetricBadge.vue -->
<script setup>
defineProps({
  valor: { type: [Number, String], required: true },
  unidad: { type: String, default: '' },
  estado: { type: String, default: 'pendiente' }, // cumplido | en-progreso | pendiente
  comparativa: { type: String, default: '' },
})
</script>

<template>
  <div class="metric" :class="`is-${estado}`">
    <span class="valor">{{ valor }}</span>
    <span class="unidad">{{ unidad }}</span>
    <span v-if="comparativa" class="comparativa">{{ comparativa }}</span>
  </div>
</template>

<style scoped>
.metric {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 10px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1.5px solid #334155;
  background: #111c33;
}
.metric .valor { font-size: 40px; font-weight: 700; line-height: 1; }
.metric .unidad { font-size: 13px; color: #94a3b8; }
.metric .comparativa {
  flex-basis: 100%;
  font-size: 12px;
  color: #94a3b8;
}
.metric.is-cumplido { border-color: #4ade80; }
.metric.is-cumplido .valor { color: #4ade80; }
.metric.is-en-progreso { border-color: #f59e0b; }
.metric.is-en-progreso .valor { color: #f59e0b; }
.metric.is-pendiente { border-color: #475569; }
.metric.is-pendiente .valor { color: #e2e8f0; }
</style>