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
          :hide-bottom-space="true"
          :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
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
      <section class="px-24 py-24 border-b border-neutral-30 btns-complemento">
        <h3 class="text-title-8 text-neutral-100">Quantidade</h3>
        <p class="text-neutral-75 text-paragraph-2 !font-light mt-6">
          O cliente pode ou não selecionar os itens
        </p>
        <div class="flex">
          <div
            class="counter-wrapper !w-[160px] mt-24 mr-24 h-48 border border-neutral-30 bg-white"
          >
            <label
              class="text-paragraph-3 ml-10 px-2 !bg-white select-none title-desc"
              >Mínimo</label
            >
            <o-button
              color="--neutral-100"
              class="w-48 h-full px-12 flex justify-center items-center"
              @click="
                inputGrupoComplemento.quantidade_minima > 0
                  ? inputGrupoComplemento.quantidade_minima--
                  : inputGrupoComplemento.quantidade_minima
              "
            >
              <q-icon
                size="0.5rem"
                name="svguse:/icons.svg#icon-minus"
              ></q-icon>
            </o-button>

            <q-input
              v-model="inputGrupoComplemento.quantidade_minima"
              class="text-neutral-100 w-max" readonly
            ></q-input>
            <o-button
              color="--neutral-100"
              class="w-48 h-full px-12 flex justify-center items-center"
              @click="
                inputGrupoComplemento.quantidade_minima < 10
                  ? inputGrupoComplemento.quantidade_minima++
                  : inputGrupoComplemento.quantidade_minima
              "
            >
              <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
            </o-button>
          </div>
          <div
            class="counter-wrapper !w-[160px] mt-24 mr-24 h-48 border border-neutral-30 bg-white"
          >
            <label
              class="text-paragraph-3 ml-10 px-2 !bg-white select-none title-desc"
              >Máximo</label
            >
            <o-button
              color="--neutral-100"
              class="w-48 h-full px-12 flex justify-center items-center"
              @click="
                inputGrupoComplemento.quantidade_maxima > 0
                  ? inputGrupoComplemento.quantidade_maxima--
                  : inputGrupoComplemento.quantidade_maxima
              "
            >
              <q-icon
                size="0.5rem"
                name="svguse:/icons.svg#icon-minus"
              ></q-icon>
            </o-button>

            <q-input
              type="text"
              v-model="inputGrupoComplemento.quantidade_maxima"
              class="text-neutral-100 w-max"
              readonly
            ></q-input>
            <o-button
              color="--neutral-100"
              class="w-48 h-full px-12 flex justify-center items-center"
              @click="
                inputGrupoComplemento.quantidade_maxima < 10
                  ? inputGrupoComplemento.quantidade_maxima++
                  : inputGrupoComplemento.quantidade_maxima
              "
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
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'

import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

const { inputGrupoComplemento } = storeToRefs(useCardapioStore())
</script>

<style lang="sass" scoped>
.counter-wrapper
  position: relative

  .q-btn--actionable.q-btn--standard:active:before, .q-btn--actionable.q-btn--standard.q-btn--active:before
    box-shadow: none !important
  display: flex
  align-items: center
  border-radius: 6px
  width: max-content
  box-shadow: 0px 4px 6px rgba(33, 36, 41, 0.15), 0px 0px 2px rgba(33, 36, 41, 0.1)

  :deep(.q-field)
    --input-size: 32px

  :deep(.q-field__native)
    text-align: center
  label.title-desc
    position: absolute
    top: -8px

    font-weight: 400

.counter-container
  .q-btn--actionable.q-btn--standard:active:before, .q-btn--actionable.q-btn--standard.q-btn--active:before
    box-shadow: none !important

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
