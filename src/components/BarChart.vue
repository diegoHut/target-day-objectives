<script setup>
import { computed } from 'vue'

const props = defineProps({
  serie: { type: Array, required: true }, // [{ anio, v }]
  anioActivo: { type: String, required: true },
  unidad: { type: String, default: '' },
  scale: { type: Number, default: null }, // máximo manual de la gráfica
})

const max = computed(() => {
  if (props.scale !== null && props.scale > 0) return props.scale
  return Math.max(...props.serie.map((d) => Math.abs(d.v)), 0)
})

const barras = computed(() =>
  props.serie.map((d) => ({
    ...d,
    altura: max.value > 0 ? (Math.abs(d.v) / max.value) * 100 : 0,
    activa: String(d.anio) === String(props.anioActivo),
  }))
)
</script>

<template>
  <div class="chart" :aria-label="`Gráfica ${unidad}`">
    <div class="bars">
      <div
        v-for="b in barras"
        :key="b.anio"
        class="bar-wrap"
      >
        <div
          class="bar"
          :class="{ activa: b.activa, pendiente: !b.activa, cero: b.v === 0 }"
          :style="{ '--h': b.altura + '%' }"
        >
          <b class="val">{{ b.v }}</b>
        </div>
      </div>
    </div>
    <div class="eje">
      <span
        v-for="b in barras"
        :key="b.anio"
        class="anio"
        :class="{ activa: b.activa }"
      >{{ b.anio }}</span>
    </div>
  </div>
</template>

<style scoped>
.chart {
  width: 100%;
  max-width: 320px;
  margin: 12px auto 0;
  display: flex;
  flex-direction: column;
}

.bars {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 160px;         /* altura fija del área de barras */
  padding-top: 22px;      /* espacio reservado para el valor numérico */
  position: relative;
}

.bar-wrap {
  flex: 1;
  height: 100%;
  display: flex;
  align-items: flex-end;
  position: relative;
}

.bar {
  position: relative;
  width: 100%;
  height: var(--h);
  min-height: 2px;        /* solo una línea visible cuando es 0 */
  border-radius: 8px 8px 0 0;
  background: #334155;
  transition: height 0.6s ease, background 0.3s ease, box-shadow 0.3s ease;
}
.bar.activa {
  background: var(--accent);
  box-shadow: 0 0 24px color-mix(in srgb, var(--accent) 40%, transparent);
}
.bar.cero {
  min-height: 2px;
}

/* Valor numérico flotando arriba de cada barra, sin afectar el layout */
.bar .val {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translate(-50%, -6px);
  font-size: 13px;
  font-weight: 700;
  color: #cbd5e1;
  white-space: nowrap;
}
.bar.activa .val {
  color: var(--accent);
}

/* Eje de años, debajo y alineado con cada barra */
.eje {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
.eje .anio {
  flex: 1;
  text-align: center;
  font-size: 11px;
  color: #64748b;
}
.eje .anio.activa {
  color: var(--accent);
  font-weight: 600;
}
</style>