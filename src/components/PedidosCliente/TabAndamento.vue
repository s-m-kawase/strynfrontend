<template>
  <div class="p-20">
    <div class="time border border-neutral-30 rounded-md">
      <div class="time-header">
        <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
        <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
      </div>
      <div class="time-content">
        <p class="text-neutral-80 text-paragraph-1 mt-4 inline-flex items-center">14:00 -14:15 <span class="text-paragraph-4 block text-neutral-60 mx-4">&#9632;</span>15min</p>
        <q-linear-progress :value="progress" color="progress-bar" class="rounded-md mt-12"/>
        <OButton size="md" secondary type="button" class="w-full mt-12 ">
          <span class="text-paragraph-3 !font-normal">
            Ver cardápio completo
          </span>
        </OButton>
      </div>
    </div>
    <div class="card-mesa border border-neutral-30 mt-12">
      <div class="flex items-center justify-between">
        <div class="col-1">
          <p class="text-neutral-75 text-paragraph-4">Você está na mesa</p>
          <p class="text-neutral-80 text-paragraph-1 inline-flex items-center">01</p>
        </div>
        <div class="col-2">
          <OButton tertiary size="md">
            <span class="text-paragraph-3 !font-normal">
            Trocar
          </span>
          </OButton>
        </div>

      </div>

    </div>

    <CardDetalhesPedido class="mt-6"/>
    <CardResumoValores/>
    <CardPagamento class="mt-6"/>
 
  </div>
</template>

<script setup>
import { ref } from 'vue';
import OButton from 'src/components/Button/OButton.vue';
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from './CardDetalhesPedido.vue';
import CardResumoValores from 'src/components/Card/CardResumoValores.vue';

const progress = ref(0.5)

</script>

<style lang="sass" scoped>
.time
  display: flex
  flex-direction: column
  padding: .75rem
  background: #fff
  &-header
    display: flex
    justify-content: space-between
    align-items: center

.card-mesa
  background-color: rgba(var(--white), 1)
  padding: .75rem


</style>
