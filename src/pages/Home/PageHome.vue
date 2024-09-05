<template>
  <div v-if="!loading.inicial">
    <StoreHeader></StoreHeader>
    <div class="main-container">
      <TabLink class="md:mt-48 mt-0" />
      <TheAcompanhamento class="mt-16"></TheAcompanhamento>
      <TheDesempenho :dadosHome="dadosHome" class="mt-16"></TheDesempenho>
    </div>
  </div>
  <LottieCozinha v-else />

  <ModalPhotoUpload
    :state="stateModalPhotoUpload"
    :open="openModalPhotoUpload"
    :close="closeModalPhotoUpload"
  />
</template>

<script setup>
import { onMounted, ref,provide, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useRestauranteStore } from 'src/stores/restaurante/restaurante.store.js'
import { useHomeAdministrativaStore } from 'stores/homeAdministrativa/homeAdministrativa.store.js'
import StoreHeader from 'src/components/Home/StoreHeader.vue'
import TabLink from 'src/components/Home/TabLinks.vue'
import TheAcompanhamento from 'src/components/Home/TheAcompanhamento.vue'
import TheDesempenho from 'src/components/Home/TheDesempenho.vue'
import useModal from 'src/composables/useModal'
import ModalPhotoUpload from 'components/ModaisVisaoAdm/ModalPhotoUpload.vue'
import GLOBAL from 'utils/GLOBAL.js'
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'
import Emitter from 'boot/emitter'


const {getRestaurante} = useRestauranteStore();
const {restaurante } = storeToRefs(useRestauranteStore())
const {dadosHome, loading} = storeToRefs(useHomeAdministrativaStore())
const {pegarDadosHome } = useHomeAdministrativaStore()


const foto = ref(null);

provide('restaurante', restaurante)

provide('dadosHome', dadosHome)



const {
  state: stateModalPhotoUpload,
  open: openModalPhotoUpload,
  close: closeModalPhotoUpload,
  setState: setStateModalPhotoUpload,
} = useModal()

provide('modalPhotoUpload', {
  modalPhotoUpload: {
    state: stateModalPhotoUpload,
    open: openModalPhotoUpload,
    close: closeModalPhotoUpload,
    setState: setStateModalPhotoUpload,
  },
})


setStateModalPhotoUpload({data: {foto: foto.value}})


onMounted(async()=>{
  loading.value.inicial = true
  await Promise.all([
    getRestaurante(),
    pegarDadosHome()
  ])
  loading.value.inicial = false


})
</script>

<style lang="sass">

body
  --top-size: calc(var(--header-base-height))
  --bottom-size: 3rem


.home-page-container
  margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
</style>
