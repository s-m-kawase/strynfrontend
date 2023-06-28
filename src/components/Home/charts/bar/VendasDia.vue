<template>
  
  <apexchart
    v-if="vendasPorDia.length"
    type="line"
    height="166px"
    :options="chartOptions"
    :series="series"
  >
  </apexchart>
  <NotFound v-else />
</template>

<script setup>
import { ref } from 'vue'
import NotFound from 'components/NaoEncontrado/NotFound.vue'

const props = defineProps({
  vendasPorDia: Array,
})

const colors = ['#3377FF']

const series = [
  {
    name: 'Vendas',
    data: props.vendasPorDia.map((periodo) => periodo.pedidos_concluidos),
  },
]
const chartOptions = {
  chart: {
    toolbar: {
      show: false,
    },
    events: {
      click: function (chart, w, e) {
        // console.log(chart, w, e)
      },
    },
  },
  colors,
  stroke: {
    curve: 'smooth',
    width: 2,
  },

  plotOptions: {
    bar: {
      columnWidth: '45%',
      distributed: true,
    },
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: true,
  },
  xaxis: {
    categories: props.vendasPorDia.map((periodo) => periodo.intervalo),
    labels: {
      style: {
        color: '#343840',
        fontSize: '.875rem',
      },
    },
  },
  markers: {
    size: 4,
  },

  yaxis: {
    labels: {
      formatter: function (val) {
        return Math.floor(val);
      },
      style: {
        color: '#343840',
        fontSize: '.875rem',
      },
    },
  },
}
</script>

<style lang="sass">
.vue-apexcharts
  min-height: auto !important
</style>
