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

  <ModalCategoriaBusca
    :state="stateModalCategoriaBusca"
    :open="openModalCategoriaBusca"
    :close="closeModalCategoriaBusca"
  />
</template>

<script setup>
import { provide, ref } from 'vue'
import ModalProduto from 'src/components/Modal/ModalProduto.vue'
import ModalSacola from 'src/components/Modal/ModalSacola.vue'
import ModalCategoriaBusca from 'src/components/Modal/ModalCategoriaBusca.vue'
import useModal from 'src/composables/useModal'
import { useSacolaStore } from 'src/stores/sacola/sacola.store'
import { storeToRefs } from 'pinia'

import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'

const {produtos} = storeToRefs(useHomeClienteStore());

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

const {
  state: stateModalCategoriaBusca,
  open: openModalCategoriaBusca,
  close: closeModalCategoriaBusca,
  setState: setModalCategoriaBusca,
} = useModal()

setModalCategoriaBusca({ name: 'modal_categoria_busca' })

provide('modalCategoriaBusca', {
  modalCategoriaBusca: {
    state: stateModalCategoriaBusca,
    open: openModalCategoriaBusca,
    close: closeModalCategoriaBusca,
    setState: setModalCategoriaBusca,
  },
})

provide('produtos', produtos)



</script>

<!-- <style scoped>
.cliente-page-container{
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

</style> -->
