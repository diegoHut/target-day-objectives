<!-- src/App.vue -->
<script setup>
import { ref } from 'vue'
import TopBar from './components/TopBar.vue'
import Scroller from './components/Scroller.vue'
import { categorias } from './data/objectives.js'

const modo = ref('2027')
</script>

<template>
  <div class="app" :class="`modo-${modo}`">
    <TopBar :modo="modo" @update:modo="modo = $event" />
    <Scroller :categorias="categorias" :modo="modo" />
  </div>
</template>