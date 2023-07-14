<template>
  <q-pull-to-refresh @refresh="refresh">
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
            <TabAndamento />
          </q-tab-panel>
        </q-tab-panels>
      </q-page>
    </q-page-container>
    <ModalPedidoCliente
      v-if="stateModalPedidoCliente.id"
      :state="stateModalPedidoCliente"
      :open="openModalPedidoCliente"
      :close="closeModalPedidoCliente"
    />
  </q-pull-to-refresh>
</template>

<script setup>
import { ref, onMounted, provide, inject, computed, watchEffect } from 'vue'
import HeaderMobilePedidosCliente from 'src/components/PedidosCliente/HeaderMobilePedidosCliente.vue'
import TabAndamento from 'src/components/PedidosCliente/TabAndamento.vue'
import TabHistorico from 'src/components/PedidosCliente/TabHistorico.vue'
import ModalPedidoCliente from 'components/ModaisVisaoCliente/ModalPedidoCliente.vue'
import useModal from 'src/composables/useModal'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { storeToRefs } from 'pinia'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'

import { useRouter, useRoute } from 'vue-router'

import GLOBAL from 'src/utils/GLOBAL'

//
const { URLSearch } = GLOBAL

const { getPedidosCliente, getSinglePedidoCliente } = usePedidosClientesStore()
const { pedidosPorMes, pedidosCliente, isLoading, singlePedidoCliente, hashCliente } =
  storeToRefs(usePedidosClientesStore())

const {cliente} = storeToRefs(useUsuarioStore())

console.log(URLSearch)

const router = useRouter()

const route = useRoute()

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
  const url = new URL(window.location.href)
  const tabInURL = url.searchParams.get('tab')
  if (route.params.tab || tabInURL) {
    tab.value = 'andamento'
    await getPedidosCliente()

    
  }
})

function refresh(done) {
  setTimeout(() => {
    getPedidosCliente()
    done()
  }, 1000)
}
</script>

<style lang="sass" scoped>
.item-pedido
  margin-top: 12px
  &:first-child
    margin-top: 0
</style>
