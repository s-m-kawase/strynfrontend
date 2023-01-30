<template>
  <h3 class="text-title-8 text-neutral-100">Lançamentos do período</h3>
  <p class="text-neutral-75 text-paragraph-5">
    Aqui você encontra o histórico de repasses e outras transações entre as
    operadoras de cartão e a sua loja, decorrentes dos pedidos recebidos no
    período.
  </p>
  <div class="mt-16">
    <base-card v-if="temRepasse">
      <h3 class="text-title-7 text-neutral-80">Repasses em 4 semanas</h3>
      <div class="info">
        <p class="text-neutral-75 text-paragraph-5 mt-12">Último repasse</p>
        <p class="text-paragraph-1 text-alert-green mt-6">
          <span class="text-paragraph-3">R$ </span>1002,00 - Pago
        </p>
      </div>
    </base-card>
    <base-card v-else>
      <h3 class="text-title-7 text-neutral-80">Repasses semanais</h3>
      <div class="info">
        <p class="text-neutral-75 text-paragraph-5 mt-12">
          Sem repasses no período
        </p>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import BaseCard from 'src/components/Card/BaseCard.vue'
import { storeToRefs } from 'pinia'
import { useFinanceiroStore } from 'src/stores/financeiro/financeiro.store'

const { temRepasse } = storeToRefs(useFinanceiroStore())
</script>
