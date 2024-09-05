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
    <q-pull-to-refresh @refresh="refresh">
      <q-layout view="hHh lpr lFf" style="background-color: #f8f9fa">
        <HeaderMobile
          title="Sacola"
          :showButton="true"
          @click:close="close()"
          @click:limpar="handleClickRemoverTodosPedidos"
        />
       
        <SacolaResumo
          v-if="sacola?.itens_read?.length"
          @openModalPagamento="handleClickModalPagamento"
          @increment="handleClickIncrement"
          @decrement="handleClickDecrement"
          @remover_item="handleClickRemoverItemPedido"
          @fechar-modal="close"
        ></SacolaResumo>
        <q-page-container v-else-if="!sacola?.itens_read?.length && !isLoading">
          <NaoEncontrado
            class="h-screen"
            text="Sua sacola está vazia"
            description="Adicione itens para continuar"
          />
        </q-page-container>
      </q-layout>
    </q-pull-to-refresh>
  </q-dialog>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { inject, ref, onMounted, provide } from 'vue'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import OButton from 'components/Button/OButton.vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import SacolaResumo from 'src/components/Sacola/SacolaResumo.vue'
import NaoEncontrado from 'src/components/NaoEncontrado/NaoEncontrado.vue'


const {
  removerPedidoAtual,
  decrementQuantidadeItemPedido,
  incrementQuantidadeItemPedido,
  removerItemPedido,
} = useSacolaStore()
const { getPedidoAtual } = usePedidosClientesStore()
const { pedidoAtual, isLoading } = storeToRefs(usePedidosClientesStore())
const {restauranteAtual} = storeToRefs(useHomeClienteStore())
const { sacola } = storeToRefs(useSacolaStore())

provide('pedidoAtual', pedidoAtual)
provide('isLoading', isLoading)
provide('sacola', sacola)
provide ('restauranteAtual', restauranteAtual)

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

async function handleClickRemoverTodosPedidos() {
  if (!pedidoAtual.value) return
  await removerPedidoAtual(pedidoAtual.value.id)
  await props.close()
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

function refresh(done) {
  setTimeout(() => {
    getPedidoAtual(pedidoAtual.value.id)
    done()
  }, 1000)
}
</script>

<style lang="sass" scoped>

.height-footer
  height: calc(100vh - var(--q-footer-height))
</style>
