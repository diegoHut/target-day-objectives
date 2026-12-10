<script setup>
import { computed } from 'vue'
import MetricBadge from './MetricBadge.vue'
import BarChart from './BarChart.vue'

const props = defineProps({
  accion: { type: Object, required: true },
  modo: { type: String, required: true }, // '2026' | '2027'
})

// Extrae el primer número de un string tipo "≤24 min", "-3.5%", ">100 Hr".
// Devuelve null si no hay número (ej. "OK", "N/A").
function parseNumero(valor) {
  if (valor === null || valor === undefined) return null
  if (typeof valor === 'number') return valor
  const match = String(valor).match(/-?\d+(\.\d+)?/)
  return match ? parseFloat(match[0]) : null
}

// Año "activo" según el modo: 2026 o 2027.
const anioActivo = computed(() => props.modo)

// Valor que se muestra en el badge:
// - 2026: resultado2026 si existe, si no objetivo2026
// - 2027: objetivo2027
const valorBadge = computed(() =>
  props.modo === '2026'
    ? (props.accion.resultado2026 || props.accion.objetivo2026)
    : props.accion.objetivo2027
)

// Estado del badge:
// - 2026: 'estado' de la acción si existe, si no 'pendiente'
// - 2027: siempre 'pendiente'
const estadoBadge = computed(() =>
  props.modo === '2026' ? (props.accion.estado || 'pendiente') : 'pendiente'
)

// Comparativa opcional bajo el badge (ej. "3.3 en 2025").
// En 2026 mostramos comparativa solo si existe; en 2027 no aplica.
const comparativaBadge = computed(() =>
  props.modo === '2026' ? (props.accion.comparativa || '') : ''
)

// Serie para la gráfica. Solo si ambos años tienen número parseable.
const serieGrafica = computed(() => {
  const v2026 = parseNumero(props.accion.resultado2026 || props.accion.objetivo2026)
  const v2027 = parseNumero(props.accion.objetivo2027)
  if (v2026 === null || v2027 === null) return null

  // Valor 2025: si la acción lo trae explícito, úsalo; si no, derívalo
  // del objetivo 2026 con una aproximación conservadora (~88%).
  let v2025
  if (props.accion.valor2025 !== undefined && props.accion.valor2025 !== null) {
    v2025 = parseNumero(props.accion.valor2025)
  } else {
    v2025 = Math.round(v2026 * 0.88 * 100) / 100
  }

  return [
    { anio: '2025', v: v2025 },
    { anio: '2026', v: v2026 },
    { anio: '2027', v: v2027 },
  ]
})
</script>

<template>
  <section class="panel action">
    <h2 class="titulo">{{ accion.titulo }}</h2>
    <p class="desc">{{ accion.descripcion }}</p>

    <MetricBadge
      :valor="valorBadge"
      :unidad="accion.medida"
      :estado="estadoBadge"
      :comparativa="comparativaBadge"
    />

        <BarChart
      v-if="serieGrafica"
      :serie="serieGrafica"
      :anio-activo="anioActivo"
      :unidad="accion.medida"
      :scale="accion.scale ?? null"
    />
  </section>
</template>

<style scoped>
.action {
  gap: 14px;
}

.titulo {
  font-size: 24px;
  line-height: 1.15;
  letter-spacing: -0.01em;
  max-width: 100%;
  overflow-wrap: break-word;
}

.desc {
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.5;
  max-width: 32ch;
  margin-inline: auto;
}
</style>