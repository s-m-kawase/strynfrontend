<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    :class="{ 'height-footer': heightFooter }"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" style="background-color: #f8f9fa">
      <HeaderMobile
        title="Sacola"
        :showButton="true"
        @click:close="close()"
        @click:limpar="handleClickRemoverTodosPedidos"
      />

      <SacolaResumo
        :sacola="sacola"
        @openModalPagamento="handleClickModalPagamento"
        @increment="handleClickIncrement"
        @decrement="handleClickDecrement"
        @remover_item="handleClickRemoverItemPedido"
      ></SacolaResumo>
    </q-layout>
  </q-dialog>
  <ModalProdutoClienteView
    :state="stateModalProdutoClienteView"
    :open="openModalProdutoClienteView"
    :close="closeModalProdutoClienteView"
    :heightFooter="false"
  
  />
</template>

<script setup>
import { inject, ref, onMounted, provide } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import SacolaResumo from 'src/components/Sacola/SacolaResumo.vue';
import OButton from 'components/Button/OButton.vue'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { storeToRefs } from 'pinia'
import ModalProdutoClienteView from 'src/components/ModaisVisaoCliente/ModalProdutoClienteView.vue';
import useModal from 'composables/useModal';

const {
  state: stateModalProdutoClienteView,
  open: openModalProdutoClienteView,
  close: closeModalProdutoClienteView,
  setState: setStateModalProdutoClienteView,
} = useModal()



const {
  removerTodosPedidos,
  decrementQuantidadeItemPedido,
  incrementQuantidadeItemPedido,
} = usePedidosClientesStore()

const {removerItemPedido} = usePedidosClientesStore();
const { pedidoAtual,sacola, isLoading} = storeToRefs(usePedidosClientesStore())

provide('pedidoAtual', pedidoAtual)
provide('isLoading', isLoading)

provide('modalProdutoClienteView', {
  modalProdutoClienteView: {
    state: stateModalProdutoClienteView,
    open: openModalProdutoClienteView,
    close: closeModalProdutoClienteView,
    setState: setStateModalProdutoClienteView,
  },
})

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
  heightFooter: { type: Boolean, default: true },
})

const { modalPagamento } = inject('modalPagamento')
console.log(props.state, 'state')


async function handleClickRemoverTodosPedidos() {
  console.log('removeu')
  

 
}

function handleClickModalPagamento() {
  modalPagamento.open()
}

function handleClickIncrement(id) {
  incrementQuantidadeItemPedido(id)
}

function handleClickDecrement(id) {
  decrementQuantidadeItemPedido(id)
}

function handleClickRemoverItemPedido(id) {
  removerItemPedido(id)
}
</script>

<style lang="sass" scoped>

.height-footer
  height: calc(100vh - var(--q-footer-height))
</style>
