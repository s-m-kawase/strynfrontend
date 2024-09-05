<template>
  <h3 class="text-title-8 text-neutral-100">Visão geral de vendas</h3>
  <p class="text-neutral-75 text-paragraph-5">
    Aqui você encontra o total de vendas concluídas no período e o total de
    repasses de crédito para sua loja, descorrentes dos pedidos recebidos.
  </p>
  <div class="wrapper mt-16">
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Total de vendas</h3>
      <div class="info">
        <p class="text-title-10 text-neutral-100 mt-12" v-if="totalVendas">
          <span class="text-paragraph-5 text-neutral-75">R$ </span>{{FMoney(totalVendas)}}
        </p>
        <p
          class="text-neutral-75 text-paragraph-5 mt-12 max-w-[7.8125rem]"
          v-else
        >
          Não houve vendas nesse período
        </p>
      </div>
    </base-card>
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Quantidade de vendas</h3>
      <div class="info">
        <p class="text-title-10 text-neutral-100 mt-12" v-if="quantidadeVendasDoMes">
       {{quantidadeVendasDoMes}}
        
        </p>
        <p
          class="text-neutral-75 text-paragraph-5 mt-12 max-w-[7.8125rem]"
          v-else
        >
          Não houve repasses hoje
        </p>
      </div>
    </base-card>
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Ticket médio indicador</h3>
      <div class="info">
        <p class="text-title-10 text-neutral-100 mt-12" v-if="ticketMedioIndicador">
          <span class="text-paragraph-5 text-neutral-75">R$ </span>{{FMoney(ticketMedioIndicador)}}
        </p>
        <p
          class="text-neutral-75 text-paragraph-5 mt-12 max-w-[7.8125rem]"
          v-else
        >
          Não há repasses previstos
        </p>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import BaseCard from 'src/components/Card/BaseCard.vue'
import { storeToRefs } from 'pinia'
import { useFinanceiroStore } from 'src/stores/financeiro/financeiro.store'
import GLOBAL from 'src/utils/GLOBAL'


const { FMoney } = GLOBAL
const temRepasse = inject('temRepasse')
const totalVendas = inject('totalVendas')
const quantidadeVendasDoMes = inject('quantidadeVendasDoMes')
const ticketMedioIndicador = inject('ticketMedioIndicador')
</script>


<style scoped lang="sass">

.wrapper
  display: grid
  grid-template-columns: repeat(3, 1fr)
  @media (max-width: 599px)
    grid-template-columns: 1fr
 

</style>
