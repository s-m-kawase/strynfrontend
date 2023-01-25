<template>
  <h3 class="text-title-8 text-neutral-100">Visão geral de vendas</h3>
  <p class="text-neutral-75 text-paragraph-5">
    Aqui você encontra o total de vendas concluídas no período e o total de
    repasses de crédito para sua loja, descorrentes dos pedidos recebidos.
  </p>
  <div class="grid grid-cols-3 mt-16">
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Total de vendas</h3>
      <div class="info max-w-[7.8125rem]">
        <p class="text-neutral-75 text-paragraph-5 mt-12">
          Não houve vendas nesse período
        </p>
      </div>
    </base-card>
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Repasses para hoje</h3>
      <div class="info max-w-[7.8125rem]">
        <p class="text-neutral-75 text-paragraph-5 mt-12">
          Não houve repasses hoje
        </p>
      </div>
    </base-card>
    <base-card>
      <h3 class="text-title-7 text-neutral-80">Repasses agendados</h3>
      <div class="info max-w-[7.8125rem]">
        <p class="text-neutral-75 text-paragraph-5 mt-12">
          Não há repasses previstos
        </p>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import BaseCard from 'src/components/Card/BaseCard.vue'
</script>
