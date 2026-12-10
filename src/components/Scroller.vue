<!-- src/components/Scroller.vue -->
<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import PanelHero from './PanelHero.vue'
import PanelChapter from './PanelChapter.vue'
import PanelAction from './PanelAction.vue'

const props = defineProps({
  categorias: { type: Array, required: true },
  modo: { type: String, required: true },
})

const tituloHero = computed(() =>
  props.modo === '2026'
    ? 'Resultados <span class="accent">2026</span>'
    : 'Objetivos <span class="accent">2027</span>'
)

const subtituloHero = computed(() =>
  props.modo === '2026'
    ? 'Desliza para recorrer los resultados del año.'
    : 'Desliza para recorrer los objetivos del año.'
)
const scroller = ref(null)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting))
    },
    { root: scroller.value, threshold: 0.35 }
  )
  scroller.value?.querySelectorAll('.panel').forEach((p) => observer.observe(p))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="scroller" ref="scroller">
    <PanelHero
      eyebrow="Cierre de año"
      :titulo=tituloHero
      :subtitulo=subtituloHero
      hint="Ver más"
    />

    <template v-for="cat in categorias" :key="cat.id">
      <PanelChapter :categoria="cat" />
      <PanelAction
        v-for="accion in cat.acciones"
        :key="accion.id"
        :accion="accion"
        :modo="modo"
      />
    </template>

    <PanelHero
      eyebrow="2027"
      titulo='Vamos por <span class="accent">más</span>.'
      subtitulo="Toca el toggle para ver las metas del próximo año."
    />
  </div>
</template>

<style scoped>
.scroller {
  height: 100dvh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  padding-top: 56px;
}
.scroller :deep(.panel) {
  min-height: calc(100dvh - 56px);
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 32px 22px;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.scroller :deep(.panel.visible) {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .scroller :deep(.panel) { opacity: 1; transform: none; transition: none; }
}
</style>