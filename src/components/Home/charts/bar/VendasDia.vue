<template>
  <apexchart
    type="line"
    height="166px"
    :options="chartOptions"
    :series="series"
  >
  </apexchart>
</template>

<script setup>
import { ref } from 'vue'

const colors = ['#3377FF']

const series = [
  {
    data: [10, 50, 200, 100, 155, 75],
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
    categories: ['25/11', '26/11', '27/11', '28/11', '29/11', '30/11'],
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
