<template>
  <q-header class="store-header static">
    <div class="flex items-center justify-between w-full py-40">
      <div class="main-container">
        <div class="flex items-center">
          <q-avatar @click="modalPhotoUpload.open()">
            <q-img
              v-if="restaurante"
              :src="restaurante.logo ? restaurante.logo : imgPlaceholder"
              alt="Foto do Restaurante"
            ></q-img>
            <q-img v-else :src="imgPlaceholder" alt="Foto provisória"></q-img>
          </q-avatar>

          <h1 class="ml-12 text-title-2 text-neutral-100 !font-light">
            {{ restaurante?.nome ? restaurante.nome : 'Nome do Restaurante' }}
          </h1>
        </div>
      </div>
    </div>
  </q-header>
</template>

<script setup>
import { ref, inject, computed } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
const emit = defineEmits(['tree-points-click'])
const tab = ref('quadro')

const restaurante = inject('restaurante')

const restaurante_logo = computed(() => {
  return restaurante.value.logo
})

const {modalPhotoUpload} = inject('modalPhotoUpload')
</script>

<style lang="sass">
:root
  --store-header-bg: linear-gradient(90.4deg, rgba(77, 29, 215, 0.1) -0.7%, rgba(51, 119, 255, 0.1) 100%)
  --header-color: rgb(var(--neutral-60))
  --header-kanban-height: 8.75rem

.store-header
  height: var(--header-kanban-height)
  top: 2.5rem
  display: flex
  align-items: center
  padding: .5625rem 1rem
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
