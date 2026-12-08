<!-- src/components/PanelAction.vue -->
<script setup>
import { computed } from 'vue'
import MetricBadge from './MetricBadge.vue'
import BarChart from './BarChart.vue'

const props = defineProps({
  accion: { type: Object, required: true },
  modo: { type: String, required: true }, // '2026' | '2027'
})

const datos = computed(() =>
  props.modo === '2026' ? props.accion.resultados2026 : props.accion.objetivo2027
)
const estadoVisible = computed(() =>
  props.modo === '2026' ? datos.value.estado : 'pendiente'
)
</script>

<template>
  <section class="panel action">
    <p class="kicker">{{ accion.titulo }}</p>
    <p class="desc">{{ accion.descripcion }}</p>
    <MetricBadge
      :valor="datos.valor"
      :unidad="accion.unidad"
      :estado="estadoVisible"
      :comparativa="modo === '2026' ? datos.comparativa : ''"
    />
    <BarChart
      v-if="accion.grafica"
      :serie="accion.grafica.serie"
      :anio-activo="modo"
      :unidad="accion.unidad"
    />
  </section>
</template>

<style scoped>
.action { gap: 12px; }
.action .desc { color: #94a3b8; font-size: 15px; line-height: 1.5; }
</style>
