<!-- src/components/BarChart.vue -->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  serie: { type: Array, required: true }, // [{ anio, v }]
  anioActivo: { type: String, required: true },
  unidad: { type: String, default: '' },
})

const max = computed(() => Math.max(...props.serie.map((d) => d.v)))
const barras = computed(() =>
  props.serie.map((d) => ({
    ...d,
    altura: max.value ? (d.v / max.value) * 100 : 0,
    activa: String(d.anio) === String(props.anioActivo),
  }))
)
</script>

<template>
  <div class="bars" :aria-label="`Gráfica ${unidad}`">
    <div
      v-for="b in barras"
      :key="b.anio"
      class="bar"
      :class="{ activa: b.activa, pendiente: !b.activa }"
      :style="{ '--h': b.altura + '%' }"
    >
      <b class="val">{{ b.v }}</b>
      <span class="anio">{{ b.anio }}</span>
    </div>
  </div>
</template>

<style scoped>
.bars {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 170px;
  margin-top: 16px;
}
.bar {
  flex: 1;
  height: var(--h);
  min-height: 32px;
  border-radius: 10px 10px 0 0;
  background: #334155;
  color: #cbd5e1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 11px;
  transition: height 0.6s ease, background 0.3s ease, box-shadow 0.3s ease;
}
.bar.activa {
  background: var(--accent);
  color: #04121a;
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 40%, transparent);
}
.bar .val { font-size: 15px; font-weight: 700; }
.bar .anio { opacity: 0.8; }
</style>