<template>
  <div class="flex justify-between mt-32">
    <div class="select-box">
      <p class="label-text text-paragraph-5 text-neutral-100">
        Período de vendas
      </p>

      <o-select
        :model-value="mesAtual"
        :options="mesesArr"
        @update:model-value="(value) => $emit('update:mesAtual', value)"
        option-value="id"
        option-label="periodo"
        size="sm"
        behavior="menu"
        class="secondary xs:w-full min-w-[162px]"
        standout
        :dropdown-icon="`img: ${arrowSelect}`"
      >
      </o-select>
    </div>
  </div>
</template>

<script setup>
import { ref, inject, computed, watch } from 'vue'
import OSelect from 'src/components/Select/OSelect.vue'
import arrowSelect from 'src/assets/img/arrow.svg'
import { parse, format } from 'date-fns'

const mesesCorreto = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

const emits = defineEmits(['update:mesAtual'])

const meses = inject('meses')

const mesesArr = computed(() => {
  const placeholder = {
    id: 0,
    periodo: 'Selecione um período',
  }

  const mapMeses = meses.value.map((mes) => ({
    id: crypto.randomUUID(),
    periodo: mes.to_char,
  }))

  const arr = [placeholder, ...mapMeses]

  return arr
})


const props = defineProps(['mesAtual'])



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
