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

    <ModalNotificacoes
      :state="stateModalNotificacoes"
      :open="openModalNotificacoes"
      :close="closeModalNotificacoes"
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

    <ModalHistorico
      :state="stateModalHistorico"
      :open="openModalHistorico"
      :close="closeModalHistorico"
    />
  
    <FooterMobile @openModalSacola="handleClickModalSacola" v-if="route.name !== 'cliente-login'" />
  </q-layout>
</template>

<script setup>
import { provide, onMounted, onBeforeUnmount, ref } from 'vue'
import ModalProdutoCliente from 'src/components/ModaisVisaoCliente/ModalProdutoCliente.vue'
import ModalSacola from 'src/components/ModaisVisaoCliente/ModalSacola.vue'
import ModalPagamento from 'components/ModaisVisaoCliente/ModalPagamento.vue'
import ModalCategoriaBusca from 'src/components/ModaisVisaoCliente/ModalCategoriaBusca.vue'
import ModalPedidoCliente from 'src/components/ModaisVisaoCliente/ModalPedidoCliente.vue'
import ModalNotificacoes from 'components/ModaisVisaoCliente/ModalNotificacoes.vue'
import ModalHistorico from 'components/ModaisVisaoCliente/ModalHistorico.vue'
import ModalTermos from 'components/ModaisVisaoCliente/ModalTermos.vue'
import ModalMeusDados from 'components/ModaisVisaoCliente/ModalMeusDados.vue'
import ModalProdutoClienteView from 'src/components/ModaisVisaoCliente/ModalProdutoClienteView.vue'
import FooterMobile from 'components/VisaoCliente/FooterMobile.vue'
import useModal from 'src/composables/useModal'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
import { Cookies, useQuasar } from 'quasar'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import useUrlParams from 'composables/useUrlParams'

const route = useRoute()

const { getSearchParam } = useUrlParams()
const { getPedidoAtual, getPedidosCliente } = usePedidosClientesStore()
const { idPedido, sacola, hashCliente } = storeToRefs(usePedidosClientesStore())
const { getUsuarioLogado } = useUsuarioStore()
const { getRestaurante } = useRestauranteStore()
const { getCardapios } = useCardapioStore()

const { restaurante } = storeToRefs(useRestauranteStore())
const { produtos, idCardapio, idRestaurante } = storeToRefs(useHomeClienteStore())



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

setStateModalProduto({ name: 'modal_produto', data: { restaurante } })
setStateModalSacola({ name: 'modal_sacola', data: { sacola } })
setStateModalPagamento({ data: { sacola } })
setModalCategoriaBusca({ name: 'modal_categoria_busca' })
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

provide('sacola', sacola )
provide('produtos', produtos)

function handleClickModalSacola(id) {
  openModalSacola({ id })
}

onMounted(async () => {
  const hash = Cookies.get('cliente_nao_identificado')
  hashCliente.value = hash
  await getUsuarioLogado()
  await getPedidosCliente()
  const id = Number(Cookies.get('id_pedido'))
  if (!id) return
  idPedido.value = id

  await getPedidoAtual(id)
})
</script>

<style lang="sass">


.layout-home_cliente
  @media (min-width: 1023px)
    box-shadow: 0 2px 4px -1px #0003, 0 4px 5px #00000024, 0 1px 10px #0000001f

.q-dialog.modal-mobile
  .q-dialog__inner,.q-dialog__backdrop
    @media (min-width: 1023px)
      max-width: 350px
      margin: 0 auto
</style>
