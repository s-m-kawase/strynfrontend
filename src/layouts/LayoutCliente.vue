<template>
  <q-layout view="hHh Lpr fFf" class="layout-home">
    <q-page-container class="cliente-page-container !pt-0">
      <router-view />
    </q-page-container>
  </q-layout>

  <ModalSacola
    :state="stateModalSacola"
    :open="openModalSacola"
    :close="closeModalSacola"
  />

  <ModalProduto
    v-if="stateModalProduto.id"
    :state="stateModalProduto"
    :open="openModalProduto"
    :close="closeModalProduto"
  />
</template>

<script setup>
import { provide, ref } from 'vue'
import ModalProduto from 'src/components/Modal/ModalProduto.vue'
import ModalSacola from 'src/components/Modal/ModalSacola.vue'
import useModal from 'src/composables/useModal'
import { useSacolaStore } from 'src/stores/sacola/sacola.store'

const { sacola } = useSacolaStore()

const {
  state: stateModalProduto,
  open: openModalProduto,
  close: closeModalProduto,
  setState: setStateModalProduto,
} = useModal()

setStateModalProduto({ name: 'modal_produto' })

const {
  state: stateModalSacola,
  open: openModalSacola,
  close: closeModalSacola,
  setState: setStateModalSacola,
} = useModal()

setStateModalSacola({ name: 'modal_sacola' })

provide('modalProduto', {
  modalProduto: {
    state: stateModalProduto,
    open: openModalProduto,
    close: closeModalProduto,
    setState: setStateModalProduto,
  },
})

provide('modalSacola', {
  modalSacola: {
    state: stateModalSacola,
    open: openModalSacola,
    close: closeModalSacola,
    setState: setStateModalSacola,
  },
})
provide('sacola', { sacola })
</script>
