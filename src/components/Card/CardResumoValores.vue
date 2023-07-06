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

      <div class="flex justify-between items-center mt-6">
        <p class="text-neutral-75 text-paragraph-3">
          +{{ total_taxa_servico_no_pedido?.porcentagem }}% - Taxa de atendimento
        </p>
        <p class="text-neutral-100 text-title-9 ml-2">
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ FMoney(total_taxa_servico_no_pedido?.taxa_de_servico) }}
        </p>
      </div>
      <div class="flex justify-between items-center mt-6" v-if="cupom">
        <p class="text-neutral-75 text-paragraph-3">
          Cupom
        </p>
        <p class="text-alert-green text-title-9 ml-2">
          - <span class=" text-paragraph-4">R$</span>
          {{ FMoney(cupom) }}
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
import { ref, computed } from 'vue'

const { FMoney } = GLOBAL

const props = defineProps({
  total_taxa_servico_no_pedido: {
    type: Object,
  },

  subtotal: {
    type: Number,
  },

  cupom: {
    type: [Number, String],
  },

  total: {
    type: Number,
  },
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
