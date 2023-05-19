<template>
  <div class="flex justify-between mt-32">
    <div class="select-box ">
      <p class="label-text text-paragraph-5 text-neutral-100">Período de vendas</p>
      <o-select
        v-model="modelSingle"
        :options="options"
        size="sm"
        behavior="menu"
        class="secondary xs:w-full"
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


<style scoped lang="sass">
.select-box
  display: flex
  align-items: center
  @media (max-width: 599px)
    align-items: flex-start
    flex-direction: column
    width: 100%
  .label-text
    margin-right: .375rem
    @media (max-width: 599px)
      margin-right: 0
      margin-bottom: .375rem


.q-field--standout.q-field--highlighted .q-field__control
  background: red !important

</style>
