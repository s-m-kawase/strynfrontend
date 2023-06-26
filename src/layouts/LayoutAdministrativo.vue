<template>
  <q-layout view="hHh Lpr fFf" class="layout-home">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container
      class="home-page-container"
      style="padding-top: var(--top-size)"
    >
      <router-view />
    </q-page-container>
  </q-layout>

  <ModalPhotoUpload
    :state="stateModalPhotoUpload"
    :open="openModalPhotoUpload"
    :close="closeModalPhotoUpload"
  />
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import useModal from 'src/composables/useModal'
import ModalPhotoUpload from 'components/ModaisVisaoAdm/ModalPhotoUpload.vue'


const { getCardapios } = useCardapioStore()

const { ultimoCardapio } = storeToRefs(useCardapioStore())

provide('ultimoCardapio', ultimoCardapio)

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
</script>
