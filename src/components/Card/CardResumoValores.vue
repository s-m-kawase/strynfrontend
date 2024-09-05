<template>
  <q-card class="card-resumo" :flat="true">
    <p
      class="text-neutral-100 text-title-6 p-12 border-b border-b-neutral-30 border-dashed"
    >
      Resumo de valores
    </p>

    <div class="flex flex-col p-12">
      <div class="flex justify-between items-center">
        <p class="text-neutral-75 text-title-9">Subtotal</p>
        <p class="text-neutral-100 text-title-9 ml-2">
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ FMoney(subtotal) }}
        </p>
      </div>

      <div class="flex justify-between items-center mt-6" v-if="taxa_atendimento">
        <p class="text-neutral-75 text-paragraph-3">
          + Gorjeta Garçom
        </p>
        <p class="text-neutral-100 text-title-9 ml-2">
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ taxa_atendimento }}

        </p>
      </div>
      <div class="flex justify-between items-center mt-6" v-if="cupom">
        <p class="text-neutral-75 text-paragraph-3">
          Cupom
        </p>
        <p class="text-alert-green text-title-9 ml-2">
          {{ formattedCupom }}
        </p>
      </div>

      <div class="flex justify-between items-center text-neutral-100 mt-14">
        <p class="text-title-9">Total</p>
        <p class="text-title-9 ml-2">
          <span class="text-paragraph-4">R$</span>
          {{ FMoney(total) }}
        </p>
      </div>
    </div>
  </q-card>
</template>

<script setup>
import GLOBAL from 'src/utils/GLOBAL'
import { computed } from 'vue'

const { FMoney } = GLOBAL

const props = defineProps({
  subtotal: {
    type: Number,
  },

  cupom: {
    type: Object,
  },

  total: {
    type: Number,
  },
  taxa_atendimento: {
    type: [Number, String],
  },
})

const formattedCupom = computed(() => {
  return props.cupom.valor_fixo
    ? `R$ ${props.cupom.porcentagem}`
    : `${props.cupom.porcentagem} %`
})


</script>

<style lang="sass" scoped>

.card-resumo
  border-radius: 6px
  display: flex
  flex-direction: column
  background: white
  border: 1px solid rgba(var(--neutral-30), 1)
</style>
