<template>

  <apexchart type="bar" height="166px" :options="chartOptions" :series="series">
  </apexchart>
</template>

<script setup>
import { ref, inject } from 'vue'

const props = defineProps({
  periodosPorDia: Array,
})


const colors = ['#1D5BD7']

const series = [
  {
    name: 'Contagem',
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
