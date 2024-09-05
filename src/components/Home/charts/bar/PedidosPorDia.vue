<template>

  <apexchart type="bar" height="166px" :options="chartOptions" :series="series" >
  </apexchart>

  
</template>

<script setup>
import { ref, inject } from 'vue'
import { format } from 'date-fns'
import NotFound from 'components/NaoEncontrado/NotFound.vue'

const props = defineProps({
  periodosPorDia: Array,
})


const colors = ['#1D5BD7']

const series = [
  {
    name: 'Pedidos',
    data: props.periodosPorDia.map((periodo) => Math.floor(periodo.contagem)  ),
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
    categories: props.periodosPorDia.map((periodo) => periodo.intervalo ),
    labels: {
      formatter: function (val) {
        const data = new Date(val);
        const dataFormatada = format(data, 'dd/MM');
        return dataFormatada;
      },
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

<style lang="sass">
.vue-apexcharts
  min-height: auto !important
</style>
