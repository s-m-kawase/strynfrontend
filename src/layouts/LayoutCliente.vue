<template>
  <q-layout
    view="hHh Lpr fFf"
    class="layout-home_cliente lg:max-w-[350px] lg:mx-auto"
  >
    <router-view />
    <ModalSacola
      :state="stateModalSacola"
      :open="openModalSacola"
      :close="closeModalSacola"
    />

    <ModalPagamento
      :state="stateModalPagamento"
      :open="openModalPagamento"
      :close="closeModalPagamento"
    />

    <ModalProdutoCliente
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

    <ModalSelecaoMesa
      :state="stateModalSelecaoMesa"
      :open="openModalSelecaoMesa"
      :close="closeModalSelecaoMesa"
    />

    <ModalNotificacoes
      :state="stateModalNotificacoes"
      :open="openModalNotificacoes"
      :close="closeModalNotificacoes"
    />

    <ModalHistorico
      :state="stateModalHistorico"
      :open="openModalHistorico"
      :close="closeModalHistorico"
    />

    <ModalTermos
      :state="stateModalTermos"
      :open="openModalTermos"
      :close="closeModalTermos"
    />

    <ModalMeusDados
      :state="stateModalMeusDados"
      :open="openModalMeusDados"
      :close="closeModalMeusDados"
    />
    <ModalProdutoClienteView
      :state="stateModalProdutoClienteView"
      :open="openModalProdutoClienteView"
      :close="closeModalProdutoClienteView"
      :heightFooter="false"
    />

    <FooterMobile @openModalSacola="handleClickModalSacola" />
  </q-layout>
</template>

<script setup>
import { provide, ref, inject, onMounted } from 'vue'
import ModalProdutoCliente from 'src/components/ModaisVisaoCliente/ModalProdutoCliente.vue'
import ModalSacola from 'src/components/ModaisVisaoCliente/ModalSacola.vue'
import ModalPagamento from 'components/ModaisVisaoCliente/ModalPagamento.vue'
import ModalCategoriaBusca from 'src/components/ModaisVisaoCliente/ModalCategoriaBusca.vue'
import ModalSelecaoMesa from 'src/components/ModaisVisaoCliente/ModalSelecaoMesa.vue'
import ModalPedidoCliente from 'src/components/ModaisVisaoCliente/ModalPedidoCliente.vue'
import ModalNotificacoes from 'components/ModaisVisaoCliente/ModalNotificacoes.vue'
import ModalHistorico from 'components/ModaisVisaoCliente/ModalHistorico.vue'
import ModalTermos from 'components/ModaisVisaoCliente/ModalTermos.vue'
import ModalMeusDados from 'components/ModaisVisaoCliente/ModalMeusDados.vue'
import ModalProdutoClienteView from 'src/components/ModaisVisaoCliente/ModalProdutoClienteView.vue';
import FooterMobile from 'components/VisaoCliente/FooterMobile.vue'
import useModal from 'src/composables/useModal'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

const { getPedidoAtual } = usePedidosClientesStore()
const { idPedido, sacola, pedidoAtual } = storeToRefs(usePedidosClientesStore())

// const route = useRoute();
// const router = useRouter();

// console.log(router.currentRoute.value);
const { getCliente } = useUsuarioStore()
const { cliente } = storeToRefs(useUsuarioStore())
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



const {
  state: stateModalProdutoClienteView,
  open: openModalProdutoClienteView,
  close: closeModalProdutoClienteView,
  setState: setStateModalProdutoClienteView,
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


provide('modalProdutoClienteView', {
  modalProdutoClienteView: {
    state: stateModalProdutoClienteView,
    open: openModalProdutoClienteView,
    close: closeModalProdutoClienteView,
    setState: setStateModalProdutoClienteView,
  },
})

provide('sacola', { sacola })
provide('produtos', produtos)

function handleClickModalSacola(id) {
  openModalSacola({ id })
}

onMounted(async () => {
  await getCliente()
  const id = Number(localStorage.getItem('idPedido'))
  if (!id) return
  idPedido.value = id
  await getPedidoAtual(id)

})
</script>

<style lang="sass">


.layout-home_cliente
  @media (min-width: 599px)
    box-shadow: 0 2px 4px -1px #0003, 0 4px 5px #00000024, 0 1px 10px #0000001f

.q-dialog.modal-mobile
  .q-dialog__inner,.q-dialog__backdrop
    @media (min-width: 599px)
      max-width: 350px
      margin: 0 auto
</style>
