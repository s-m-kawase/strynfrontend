<template>
  <HeaderMobilePedidosCliente
    title="Pedidos"
    @update_tab="(value) => (tab = value)"
    :tab="tab"
  />
  <q-page-container>
    <q-page>
      <q-tab-panels v-model="tab" animated class="bg-transparent">
        <q-tab-panel name="historico">
          <ItemPedidoCliente
            dia_semana="Segunda-feira"
            quantidade_pedidos="1"
          />
          <ItemPedidoCliente
            dia_semana="Segunda-feira"
            quantidade_pedidos="1"
          />
          <ItemPedidoCliente
            dia_semana="Segunda-feira"
            quantidade_pedidos="1"
          />
        </q-tab-panel>
        <q-tab-panel name="andamento">
          <TabAndamento/>
        </q-tab-panel>

      </q-tab-panels>
    </q-page>
  </q-page-container>
  <FooterMobile @openModalSacola="modalSacola.open()" />
</template>

<script setup>
import { ref, onMounted, provide, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import SelecaoCategoria from 'src/components/Busca/SelecaoCategoria.vue'
import HeaderMobilePedidosCliente from 'src/components/PedidosCliente/HeaderMobilePedidosCliente.vue'
import ItemPedidoCliente from 'src/components/PedidosCliente/ItemPedidoCliente.vue'
import TabAndamento from 'src/components/PedidosCliente/TabAndamento.vue'

const { modalCategoriaBusca } = inject('modalCategoriaBusca')



const { modalSacola } = inject('modalSacola')

const tab = ref('andamento')
</script>

<style lang="sass" scoped>
.item-pedido
  margin-top: 12px
  &:first-child
    margin-top: 0



</style>
