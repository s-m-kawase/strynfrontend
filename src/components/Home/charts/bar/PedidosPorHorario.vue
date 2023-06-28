<template>
  <apexchart type="bar" height="166" :options="chartOptions" :series="series" v-if="pedidosPorHorario.length">
  </apexchart>
  <NotFound v-else />
</template>

<script setup>
import { ref } from 'vue'
import NotFound from 'components/NaoEncontrado/NotFound.vue'

const colors = ['#3377FF']



const props = defineProps({
  pedidosPorHorario: Array,
})


const series = [
  {
    name: 'Pedidos',
    data: props.pedidosPorHorario.map((periodo) => periodo.pedidos_concluidos ),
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
    show: false,
  },
  xaxis: {
    categories: props.pedidosPorHorario.map((periodo) => periodo.intervalo ),
    labels: {
      
      style: {
        color: '#343840',
        fontSize: '.875rem',
      },
    },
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
