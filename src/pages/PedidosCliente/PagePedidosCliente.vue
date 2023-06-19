<template>
  <HeaderMobilePedidosCliente
    title="Pedidos"
    @update_tab="(value) => (tab = value)"
    :tab="tab"
  />
  <q-page-container>
    <q-page :padding="false">
      <q-tab-panels v-model="tab" animated class="bg-transparent">
        <q-tab-panel name="historico">
          <TabHistorico
            :pedidosCliente="pedidosCliente"
            :pedidosPorMes="pedidosPorMes"
            :isLoading="isLoading"
          />
        </q-tab-panel>
        <q-tab-panel name="andamento">
          <TabAndamento @cancelar-pedido="alterarStatus" />
        </q-tab-panel>
      </q-tab-panels>
    </q-page>
    <q-inner-loading :showing="isLoading">
      <q-spinner color="primary" size="5rem" :thickness="3" />
    </q-inner-loading>
  </q-page-container>
  <ModalPedidoCliente
    v-if="stateModalPedidoCliente.id"
    :state="stateModalPedidoCliente"
    :open="openModalPedidoCliente"
    :close="closeModalPedidoCliente"
  />
</template>

<script setup>
import { ref, onMounted, provide, inject, computed, watchEffect } from 'vue'
import HeaderMobilePedidosCliente from 'src/components/PedidosCliente/HeaderMobilePedidosCliente.vue'
import TabAndamento from 'src/components/PedidosCliente/TabAndamento.vue'
import TabHistorico from 'src/components/PedidosCliente/TabHistorico.vue'
import ModalPedidoCliente from 'components/ModaisVisaoCliente/ModalPedidoCliente.vue'
import useModal from 'src/composables/useModal'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { usePedidosStore } from 'stores/pedidos/pedidos.store'
import { storeToRefs } from 'pinia'

import { useRouter, useRoute } from 'vue-router'

import GLOBAL from 'src/utils/GLOBAL'

//
const { URLSearch } = GLOBAL

const { getPedidosCliente, getSinglePedidoCliente, alterarStatusPedido } = usePedidosClientesStore()
const { pedidosPorMes, pedidosCliente, isLoading, singlePedidoCliente } = storeToRefs(
  usePedidosClientesStore()
)


console.log(URLSearch )


const router = useRouter();

const route = useRoute();


async function alterarStatus(id, status) {
  await alterarStatusPedido(id, status)
  
}


onMounted(async () => {
  await getPedidosCliente()
  console.log(route.params.tab)
  if (route.params.tab){
    tab.value = route.params.tab;
  }

})

const tab = ref('historico')

const {
  state: stateModalPedidoCliente,
  open: openModalPedidoCliente,
  close: closeModalPedidoCliente,
  setState: setStateModalPedidoCliente,
} = useModal()

provide('modalPedidoCliente', {
  modalPedidoCliente: {
    state: stateModalPedidoCliente,
    open: openModalPedidoCliente,
    close: closeModalPedidoCliente,
    setState: setStateModalPedidoCliente,
  },
})

provide('pedidosCliente', {
  pedidosCliente,
  isLoading,
  getPedidosCliente,
  getSinglePedidoCliente,
  singlePedidoCliente,

})

onMounted(async () => {
  await getPedidosCliente()
})


</script>

<style lang="sass" scoped>
.item-pedido
  margin-top: 12px
  &:first-child
    margin-top: 0
</style>
