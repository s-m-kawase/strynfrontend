<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
      <section class="px-24 pb-24 border-b border-neutral-30">
        <o-input
          class="w-full mt-32"
          label="Nome do grupo de complementos*"
          size="lg"
          type="text"
          required
          name="nome_grupo_complementos"
          counter
          maxlength="90"
          v-model="inputGrupoComplemento.nome"
        >
        </o-input>
      </section>
      <section class="px-24 py-24 border-b border-neutral-30">
        <h3 class="text-title-7 text-neutral-100">Obrigatoriedade</h3>
        <div class="mt-24">
          <q-item tag="label" v-ripple class="flex-col px-0">
            <q-item-section>
              <o-radio
                size="md"
                :val="false"
                label="Opcional"
                class="flex gap-4"
                v-model="inputGrupoComplemento.obrigatoriedade"
              ></o-radio>
            </q-item-section>
            <q-item-section>
              <q-item-label
                caption
                class="mt-6 text-neutral-75 text-paragraph-2 !font-light"
                >O cliente pode ou não selecionar os itens</q-item-label
              >
            </q-item-section>
          </q-item>
          <q-item tag="label" v-ripple class="flex-col mt-16 px-0">
            <q-item-section>
              <o-radio
                size="md"
                :val="true"
                label="Obrigatório"
                class="flex gap-4"
                v-model="inputGrupoComplemento.obrigatoriedade"
              ></o-radio>
            </q-item-section>
            <q-item-section>
              <q-item-label
                caption
                class="mt-6 text-neutral-75 text-paragraph-2 !font-light"
                >O cliente deve selecionar 1 ou mais itens para adicionar o
                pedido ao carrinho
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </section>
      <section class="px-24 py-24 border-b border-neutral-30">
        <h3 class="text-title-8 text-neutral-100">Quantidade</h3>
        <p class="text-neutral-75 text-paragraph-2 !font-light mt-6">
          O cliente pode ou não selecionar os itens
        </p>
        <div class="flex">
          <div class="flex gap-8 counter-container mt-24 mr-24">
            <label class="text-paragraph-3 ml-10 select-none">Mínimo</label>
            <o-button
              color="--neutral-100"
              class="h-full w-48"
              @click="
                inputGrupoComplemento.quantidade_minima > 0
                  ? inputGrupoComplemento.quantidade_minima--
                  : inputGrupoComplemento.quantidade_minima
              "
            >
              <q-icon size=".5rem" name="svguse:/icons.svg#icon-minus"></q-icon>
            </o-button>

            <p class="counter-value text-paragraph-1 select-none">
              {{ inputGrupoComplemento.quantidade_minima }}
            </p>
            <o-button
              class="h-full w-48"
              color="--neutral-100"
              @click="inputGrupoComplemento.quantidade_minima++"
            >
              <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
            </o-button>
          </div>
          <div class="flex gap-8 counter-container mt-24">
            <label class="text-paragraph-3 ml-10 select-none">Máximo</label>
            <o-button
              color="--neutral-100"
              class="h-full w-48"
              @click="
                inputGrupoComplemento.quantidade_maxima > 0
                  ? inputGrupoComplemento.quantidade_maxima--
                  : inputGrupoComplemento.quantidade_maxima
              "
            >
              <q-icon size=".5rem" name="svguse:/icons.svg#icon-minus"></q-icon>
            </o-button>

            <p class="counter-value text-paragraph-1 select-none">
              {{ inputGrupoComplemento.quantidade_maxima }}
            </p>
            <o-button
              color="--neutral-100"
              class="h-full w-48"
              @click="inputGrupoComplemento.quantidade_maxima++"
            >
              <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
            </o-button>
          </div>
        </div>
      </section>
    </q-scroll-area>
  </div>
</template>

<script setup>
import { ref, nextTick, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import OCounter from 'src/components/Counter/OCounter.vue'

const { inputGrupoComplemento } = storeToRefs(useCardapioStore())

// const props = defineProps(['nome_grupo', 'obrigatoriedade'])
// const emit = defineEmits(['update:nome_grupo', 'update:obrigatoriedade'])
console.log('DETALHES', inputGrupoComplemento.value)
function ruleSelect(val) {
  if (val === null) {
    return 'Você deve escolher uma categoria!'
  }
}
</script>

<style lang="sass" scoped>

.counter-container
  width: max-content
  border: 1px solid rgba(1, 7, 27, 0.1)

  align-items: center
  justify-content: space-between
  min-width:10rem
  border-radius:.1875rem
  position: relative
  height: 3rem
  label
    position: absolute
    top: -8px
    background: white
    color: rgba(var(--neutral-100), 1) !important
    font-weight: 400
  .counter-value
    font-weight: 300
    color: rgba(var(--neutral-80), 1) !important

textarea
  resize: none
</style>
