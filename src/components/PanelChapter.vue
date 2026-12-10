<script setup>
import { computed } from 'vue'
import CategoryIcon from './CategoryIcon.vue'

const props = defineProps({ categoria: { type: Object, required: true } })

const tieneImpacto = computed(
  () => Boolean(props.categoria.metricaImpacto?.valor || props.categoria.metricaImpacto?.etiqueta)
)
</script>

<template>
  <section class="panel chapter">
    <div class="icon-wrap">
      <CategoryIcon :name="categoria.icono" :size="40" />
    </div>

    <p class="kicker">Capítulo</p>
    <h2>{{ categoria.nombre }}</h2>

    <div v-if="tieneImpacto" class="impacto">
      <span class="valor">{{ categoria.metricaImpacto.valor }}</span>
      <span class="etiqueta">{{ categoria.metricaImpacto.etiqueta }}</span>
    </div>

    <p class="conteo">
      {{ categoria.acciones.length }}
      {{ categoria.acciones.length === 1 ? 'acción' : 'acciones' }}
    </p>

    <ul class="acciones">
      <li v-for="accion in categoria.acciones" :key="accion.id">
        {{ accion.titulo }}
      </li>
    </ul>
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

.chapter h2 {
  font-size: 30px;
  line-height: 1.1;
  letter-spacing: -0.01em;
  max-width: 100%;
  overflow-wrap: break-word;
}

.impacto {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
}
.impacto .valor {
  font-size: 52px;
  font-weight: 700;
  color: var(--accent);
}
.impacto .etiqueta {
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.2;
}

.conteo {
  margin-top: 18px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--accent);
  font-weight: 600;
}

.acciones {
  list-style: none;
  padding: 0;
  margin: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #94a3b8;
  line-height: 1.4;
  text-align: left;
  max-width: 32ch;
}
.acciones li {
  position: relative;
  padding-left: 14px;
  text-align: left;
}
.acciones li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.7;
}
</style>