<template>
  <div class="flex justify-between mt-32">
    <div class="select-box flex items-center">
      <p class="mr-6">Período de vendas</p>
      <o-select
        v-model="modelSingle"
        :options="options"
        size="sm"
        behavior="menu"
        class="secondary"
        standout
        :dropdown-icon="`img: ${arrowSelect}`"
      >
      </o-select>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OSelect from 'src/components/Select/OSelect.vue'
import arrowSelect from 'src/assets/img/arrow.svg'

const options = ref(['Outubro de 2022'])
const modelSingle = ref(options.value[0])
</script>
