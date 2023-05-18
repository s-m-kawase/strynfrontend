<template>
  <q-layout view="hHh Lpr fFf" class="layout-home lg:max-w-[350px] lg:mx-auto">
    <router-view />
  </q-layout>

  <ModalSacola
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalSacola"
    :open="openModalSacola"
    :close="closeModalSacola"
  />

  <ModalPagamento
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalPagamento"
    :open="openModalPagamento"
    :close="closeModalPagamento"
  />

  <ModalProduto
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    v-if="stateModalProduto.id"
    :state="stateModalProduto"
    :open="openModalProduto"
    :close="closeModalProduto"
  />

  <ModalCategoriaBusca
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalCategoriaBusca"
    :open="openModalCategoriaBusca"
    :close="closeModalCategoriaBusca"
  />

  <ModalPedidoCliente
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalPedidoCliente"
    :open="openModalPedidoCliente"
    :close="closeModalPedidoCliente"
  />

  <ModalSelecaoMesa
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalSelecaoMesa"
    :open="openModalSelecaoMesa"
    :close="closeModalSelecaoMesa"
  />

  <ModalNotificacoes
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalNotificacoes"
    :open="openModalNotificacoes"
    :close="closeModalNotificacoes"
  />

  <ModalHistorico
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalHistorico"
    :open="openModalHistorico"
    :close="closeModalHistorico"
  />

  <ModalTermos
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalTermos"
    :open="openModalTermos"
    :close="closeModalTermos"
  />


  <ModalMeusDados
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalMeusDados"
    :open="openModalMeusDados"
    :close="closeModalMeusDados"
  />
</template>

<script setup>
import { provide, ref } from 'vue'
import ModalProduto from 'src/components/Modal/ModalProduto.vue'
import ModalSacola from 'src/components/Modal/ModalSacola.vue'
import ModalPagamento from 'components/Modal/ModalPagamento.vue'
import ModalCategoriaBusca from 'src/components/Modal/ModalCategoriaBusca.vue'
import ModalSelecaoMesa from 'src/components/Modal/ModalSelecaoMesa.vue'
import ModalPedidoCliente from 'src/components/Modal/ModalPedidoCliente.vue'
import ModalNotificacoes from 'components/Modal/ModalNotificacoes.vue'
import ModalHistorico from 'components/Modal/ModalHistorico.vue'
import ModalTermos from 'components/Modal/ModalTermos.vue'
import ModalMeusDados from 'components/Modal/ModalMeusDados.vue'
import useModal from 'src/composables/useModal'
import { useSacolaStore } from 'src/stores/sacola/sacola.store'
import { storeToRefs } from 'pinia'

import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'

const mesas = ref([
  {
    id: 0,
    nome: 'Mesa 1',
    numero: 1,
  },
  {
    id: 1,
    nome: 'Mesa 2',
    numero: 2,
  },
  {
    id: 2,
    nome: 'Mesa 3',
    numero: 3,
  },
])

const { produtos } = storeToRefs(useHomeClienteStore())

const { sacola } = useSacolaStore()

const {
  state: stateModalProduto,
  open: openModalProduto,
  close: closeModalProduto,
  setState: setStateModalProduto,
} = useModal()

const {
  state: stateModalSacola,
  open: openModalSacola,
  close: closeModalSacola,
  setState: setStateModalSacola,
} = useModal()

const {
  state: stateModalPagamento,
  open: openModalPagamento,
  close: closeModalPagamento,
  setState: setStateModalPagamento,
} = useModal()

const {
  state: stateModalCategoriaBusca,
  open: openModalCategoriaBusca,
  close: closeModalCategoriaBusca,
  setState: setModalCategoriaBusca,
} = useModal()

const {
  state: stateModalSelecaoMesa,
  open: openModalSelecaoMesa,
  close: closeModalSelecaoMesa,
  setState: setStateModalSelecaoMesa,
} = useModal()

const {
  state: stateModalPedidoCliente,
  open: openModalPedidoCliente,
  close: closeModalPedidoCliente,
  setState: setStateModalPedidoCliente,
} = useModal()

const {
  state: stateModalNotificacoes,
  open: openModalNotificacoes,
  close: closeModalNotificacoes,
  setState: setStateModalNotificacoes,
} = useModal()

const {
  state: stateModalTermos,
  open: openModalTermos,
  close: closeModalTermos,
  setState: setStateModalTermos,
} = useModal()

const {
  state: stateModalHistorico,
  open: openModalHistorico,
  close: closeModalHistorico,
  setState: setStateModalHistorico,
} = useModal()

const {
  state: stateModalMeusDados,
  open: openModalMeusDados,
  close: closeModalMeusDados,
  setState: setStateModalMeusDados,
} = useModal()

setStateModalProduto({ name: 'modal_produto' })
setStateModalSacola({ name: 'modal_sacola', data: { sacola } })
setStateModalPagamento({ data: { sacola } })
setModalCategoriaBusca({ name: 'modal_categoria_busca' })
setStateModalSelecaoMesa({ data: { mesas: mesas.value } })
setStateModalHistorico({ name: 'modal_historico' })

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

provide('modalCategoriaBusca', {
  modalCategoriaBusca: {
    state: stateModalCategoriaBusca,
    open: openModalCategoriaBusca,
    close: closeModalCategoriaBusca,
    setState: setModalCategoriaBusca,
  },
})

provide('modalSelecaoMesa', {
  modalSelecaoMesa: {
    state: stateModalSelecaoMesa,
    open: openModalSelecaoMesa,
    close: closeModalSelecaoMesa,
    setState: setStateModalSelecaoMesa,
  },
})

provide('modalPedidoCliente', {
  modalPedidoCliente: {
    state: stateModalPedidoCliente,
    open: openModalPedidoCliente,
    close: closeModalPedidoCliente,
    setState: setStateModalPedidoCliente,
  },
})

provide('modalNotificacoes', {
  modalNotificacoes: {
    state: stateModalNotificacoes,
    open: openModalNotificacoes,
    close: closeModalNotificacoes,
    setState: setStateModalNotificacoes,
  },
})

provide('modalTermos', {
  modalTermos: {
    state: stateModalTermos,
    open: openModalTermos,
    close: closeModalTermos,
    setState: setStateModalTermos,
  },
})

provide('ModalHistorico', {
  ModalHistorico: {
    state: stateModalHistorico,
    open: openModalHistorico,
    close: closeModalHistorico,
    setState: setStateModalHistorico,
  },
})

provide('modalPagamento', {
  modalPagamento: {
    state: stateModalPagamento,
    open: openModalPagamento,
    close: closeModalPagamento,
    setState: setStateModalPagamento,
  },
})


provide('modalMeusDados', {
  modalMeusDados: {
    state: stateModalMeusDados,
    open: openModalMeusDados,
    close: closeModalMeusDados,
    setState: setStateModalMeusDados,
  },
})

provide('sacola', { sacola })
provide('produtos', produtos)
</script>

<style scoped lang="sass">


.layout-home
  @media (min-width: 599px)
    box-shadow: 0 2px 4px -1px #0003, 0 4px 5px #00000024, 0 1px 10px #0000001f
</style>
