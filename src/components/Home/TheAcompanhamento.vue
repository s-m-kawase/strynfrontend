<template>
  <OCard>
    <div class="flex items-center">
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-chart-analytics-curcor-user"
      ></q-icon>
      <h1 class="ml-12 titulo text-title-2">Acompanhamento</h1>
    </div>
    <div class="acompanhamento-wrapper">
      <div
        class="pedidos-hoje rounded-md grid lg:grid-cols-2 border-b-4 border-primary-pure w-full"
      >
        <div
          class="card rounded-tl-md flex flex-col border border-neutral-30 p-24"
        >
          <h3 class="text-neutral-80 text-title-5 !font-light">
            Pedidos de hoje
          </h3>
          <p class="text-title-6 text-neutral-75 !font-light mt-6">
            <span class="text-neutral-100 text-title-6">{{dadosHome?.pedidosHoje?.pedidos_hoje}}</span> Pedidos
          </p>
          <p class="text-neutral-100 text-title-3 pt-12 mt-auto">
            <span class="text-title-6 text-neutral-75">R$</span> {{FMoney(dadosHome?.pedidosHoje?.valor_hoje)}}
          </p>
        </div>
        <div
          class="card flex rounded-tr-md flex-col border border-neutral-30 p-24"
        >
          <h3 class="text-neutral-80 text-title-5 !font-light">
            Ticket médio de hoje
          </h3>

          <p class="text-neutral-100 text-title-3 pt-12 mt-auto">
            <span class="text-title-6 text-neutral-75">R$</span> {{FMoney(dadosHome?.ticketMedioHoje) }}
          </p>
        </div>
      </div>
      <div
        class="pedidos-mes rounded-md grid lg:grid-cols-2 border-b-4 border-primary-pure w-full sm:mt-16"
      >
        <div
          class="card rounded-tl-md flex flex-col border border-neutral-30 p-24"
        >
          <h3 class="text-neutral-80 text-title-5 !font-light">
            Pedidos de <span class="capitalize">{{mesAtual}}</span>
          </h3>
          <p class="text-title-6 text-neutral-75 !font-light mt-6">
            <span class="text-neutral-100 text-title-6">{{dadosHome?.pedidosMes?.pedidos_hoje}}</span> Pedidos
          </p>
          <p class="text-neutral-100 text-title-3 pt-12 mt-auto">
            <span class="text-title-6 text-neutral-75">R$</span> {{FMoney(dadosHome?.pedidosMes?.valor_hoje)}}
          </p>
        </div>
        <div
          class="card flex rounded-tr-md flex-col border border-neutral-30 p-24"
        >
          <h3 class="text-neutral-80 text-title-5 !font-light">
            Ticket médio de <span class="capitalize">{{mesAtual}}</span>
          </h3>
          <p class="text-neutral-100 text-title-3 pt-12 mt-auto">
            <span class="text-title-6 text-neutral-75">R$</span> {{FMoney(dadosHome?.ticketMedioMes) }}
          </p>
        </div>
      </div>
    </div>
  </OCard>
</template>

<script setup>
import { ref, inject, computed } from 'vue'
import OCard from 'src/components/Card/BaseCard.vue'
import GLOBAL from 'src/utils/GLOBAL'
import { format } from 'date-fns'
import { pt } from 'date-fns/locale';

const {FMoney} = GLOBAL
const dadosHome = inject('dadosHome')
const dataAtual = ref(new Date())


const mesAtual = computed(() => {
    return format(dataAtual.value, 'MMMM', { locale: pt });
})
</script>

<style lang="sass" scoped>
.titulo
  margin-left: .75rem
  color: rgb(var(--neutral-100))
  font-weight: 300 !important

.acompanhamento-wrapper
  display: grid
  grid-template-columns: 1fr 1fr
  gap: 1rem
  justify-content: space-between
  margin-top: 2rem

body.mobile
  .acompanhamento-wrapper
    grid-template-columns: 1fr
    gap: 0
</style>
