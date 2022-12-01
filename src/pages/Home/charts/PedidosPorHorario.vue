<template>
  <apexchart type="bar" height="166" :options="chartOptions" :series="series">
  </apexchart>
</template>

<script setup>
import { ref, defineProps } from 'vue'
const props = defineProps({
  dados: String,
})

const colors = ['#3377FF']

const series = [
  {
    data: [10, 50, 200, 100, 155, 75],
  },
]
const chartOptions = {
  chart: {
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
    categories: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
    labels: {
      style: {
        color: '#343840',
        fontSize: '.875rem',
      },
    },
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
