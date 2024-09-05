<template>
  <OCard>
    <div class="flex items-center">
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-home-house-price-chart-analytics"
      ></q-icon>
      <h1 class="ml-12 text-title-2 titulo">Desempenho</h1>
    </div>
    <div class="graficos-wrapper mt-32 grid grid-cols-2 sm:grid-cols-1 gap-16">
      <CardCharts title="Pedidos por Horário" :dados="dados">
        <PedidosPorHorario :pedidosPorHorario="dadosHome.pedidosPorHorario" v-if="dadosHome.pedidosPorHorario.length" />
        <NotFound v-else />
      </CardCharts>
      <CardCharts title="Pedidos por Dia">
        <PedidosPorDia :periodosPorDia="dadosHome.periodosPorDia" v-if="dadosHome.periodosPorDia.length" />
        <NotFound v-else />
      </CardCharts>
      <CardCharts title="Vendas do Dia">
        <VendasDoDia :vendasPorDia="dadosHome.vendasPorDia" v-if="dadosHome.vendasPorDia.length"  />
        <NotFound v-else />
      </CardCharts>
      <CardCharts title="Vendas do Mês">
        <VendasDoMes :vendasPorMes="dadosHome.vendasPorMes" v-if="dadosHome.vendasPorMes.length" />
        <NotFound v-else />
      </CardCharts>
    </div>
  </OCard>
</template>

<script setup>
import { ref, defineAsyncComponent, inject } from 'vue'
import CardCharts from './CardCharts.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import NotFound from 'components/NaoEncontrado/NotFound.vue'


const dadosHome = inject('dadosHome')

const PedidosPorHorario = defineAsyncComponent(() =>
  import('src/components/Home/charts/bar/PedidosPorHorario.vue')
)

const PedidosPorDia = defineAsyncComponent(() =>
  import('src/components/Home/charts/bar/PedidosPorDia.vue')
)

const VendasDoMes = defineAsyncComponent(() =>
  import('src/components/Home/charts/bar/VendasMes.vue')
)

const VendasDoDia = defineAsyncComponent(() =>
  import('src/components/Home/charts/bar/VendasDia.vue')
)

const dados = [
  {
    id: 1,
    numero_pedido: 5,
    data_criacao: '2022-11-18',
    horario: '09:00',
    numero_mesa: 15,
    sub_total: '10.00',
    total: '15.00',
    tempo_estimado: 1,
    itens: null,
    cliente: 2,
  },
  {
    id: 2,
    numero_pedido: 5,
    data_criacao: '2022-11-18',
    horario: '10:00',
    numero_mesa: 15,
    sub_total: '10.00',
    total: '15.00',
    tempo_estimado: 1,
    itens: null,
    cliente: 2,
  },
]



</script>

<style lang="sass" scoped>
.titulo
  margin-left: .75rem
  color: rgb(var(--neutral-100))
  font-weight: 300 !important
</style>
