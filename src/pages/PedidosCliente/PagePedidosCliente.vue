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
          <TabHistorico  />
        </q-tab-panel>
        <q-tab-panel name="andamento">
          <TabAndamento />
        </q-tab-panel>
      </q-tab-panels>
    </q-page>
  </q-page-container>
  <FooterMobile @openModalSacola="modalSacola.open()" />
</template>

<script setup>
import { ref, onMounted, provide, inject } from 'vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import HeaderMobilePedidosCliente from 'src/components/PedidosCliente/HeaderMobilePedidosCliente.vue'
import TabAndamento from 'src/components/PedidosCliente/TabAndamento.vue'
import TabHistorico from 'src/components/PedidosCliente/TabHistorico.vue'

const { modalSacola } = inject('modalSacola')


const tab = ref('historico')

const pedidos = ref([
  {
    id: 0,
    mes_ano: 'Janeiro',
    pedidos_mes: [
      {
        id: 0,
        dia_semana: 'Segunda-feira',
        data: '01/01/2021',
        horario: '12:00',
        num_pedido: '000000',
      },
    ],
  },
  {
    id: 1,
    mes_ano: 'Fevereiro',
    pedidos_mes: [
      {
        id: 0,
        dia_semana: 'Segunda-feira',
        data: '01/01/2021',
        horario: '12:00',
        num_pedido: '000000',
      },
      {
        id: 1,
        dia_semana: 'Quinta-feira',
        data: '20/04/2023',
        horario: '12:00',
        num_pedido: '000000',
      },
      {
        id: 2,
        dia_semana: 'Segunda-feira',
        data: '17/04/2023',
        horario: '12:00',
        num_pedido: '000000',
      },
    ],
  },
])



provide('pedidos', pedidos)


</script>

<style lang="sass" scoped>
.item-pedido
  margin-top: 12px
  &:first-child
    margin-top: 0
</style>
