<template>
  <q-header class="mobile-header static">
    <q-img :src="BackgroundHeader" class="w-full h-full object-cover" />
  </q-header>
</template>

<script setup>
import { ref } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import BackgroundHeader from 'src/assets/img/background-mobile.png'

const emit = defineEmits(['tree-points-click'])
const tab = ref('quadro')
</script>

<style lang="sass">
:root
  --store-header-bg: linear-gradient(90.4deg, rgba(77, 29, 215, 0.1) -0.7%, rgba(51, 119, 255, 0.1) 100%)
  --header-color: rgb(var(--neutral-60))
  --header-kanban-height: 10rem

.mobile-header
  height: var(--header-kanban-height)
  // top: 2.5rem
  display: flex
  align-items: center
  // padding: 0 1.25rem
  background: var(--store-header-bg)
  // width: calc(100% - var(--Nv0-sidebar-width))
  // margin-left: auto
  color: var(--header-color)
  border-bottom: 1px solid rgba(var(--white),0.1) !important



  .q-breadcrumbs
    .q-breadcrumbs__separator
      color: var(--breadcrumb-color)
    .q-breadcrumbs__el
      color: var(--breadcrumb-color)
</style>
