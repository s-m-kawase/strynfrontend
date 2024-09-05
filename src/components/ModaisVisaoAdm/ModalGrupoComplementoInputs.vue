<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
      <div class="complementos-container pt-32 px-24">
        <section>
          <div class="titulo-secao-modal">
            <h3 class="text-title-4 leading-6 text-neutral-100">
              Complementos
            </h3>
            <p class="text-paragraph-2 text-neutral-75">
              Seu item tem complementos pra ficar ainda mais gostoso? Indique
              aqui.
            </p>
          </div>
        </section>

        <section class="border-b border-neutral-30 mt-24 pb-24">
          <q-item tag="label" v-ripple class="flex-col px-0">
            <o-radio
              size="md"
              :val="false"
              label="Não, este item não tem complementos"
              :model-value="props.opcao"
              @update:model-value="(value) => emit('update:opcao', value)"
            ></o-radio>
          </q-item>
          <q-item tag="label" v-ripple class="flex-col px-0">
            <o-radio
              size="md"
              :val="true"
              :model-value="props.opcao"
              @update:model-value="(value) => emit('update:opcao', value)"
              label="Sim, este item tem complementos"
            ></o-radio>
          </q-item>

          <div class="flex gap-6 items-center" v-if="props.opcao">
            <div
              class="select-box min-w-[320px] max-w-[320px] w-full flex flex-nowrap"
            >
      
              <o-select
                class="w-full pb-0"
                :model-value="grupo_complemento"
                @update:model-value="
                  (value) => emit('update:grupo_complemento', value)"
                :options="
                  gruposComplementos.map((gp) => ({
                    value: gp.id,
                    label: gp.nome,
                  }))
                "
                multiple
                map-options
                emit-value
                size="lg"
                label="Grupo de complemento*"
                :rules="[ruleSelectComplementos]"
                :reactive-rules="true"
                :dropdown-icon="`img: ${arrowSelect}`"
              ></o-select>
            </div>
            <OButton
              size="lg"
              primary
              icon="svguse:/icons.svg#icon-Plus"
              class="h-full w-48 botao-adicionar"
              @click="
                () => {
                  clearComplementos()
                  clearGpComplemento()
                  openComplementoCreateModal()
                }
              "
            >
            </OButton>
          </div>
        </section>
      </div>
    </q-scroll-area>
  </div>
</template>

<script setup>
import {inject } from 'vue'
import { storeToRefs } from 'pinia'
import OButton from 'src/components/Button/OButton.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import arrowSelect from 'src/assets/img/arrow.svg'
const { clearComplementos, clearGpComplemento } = useCardapioStore()
const { gruposComplementos } = storeToRefs(useCardapioStore())
const openComplementoCreateModal = inject('openComplementoCreateModal')

const props = defineProps({
  opcao: {
    type: Boolean,
    default: false,
  },

  grupo_complemento: {
    type: Array,
  },
})

function ruleSelectComplementos(val) {
  if (val === null) {
    return 'Você deve escolher uma categoria!'
  }
}



const emit = defineEmits(['update:opcao', 'update:grupo_complemento'])
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
.complementos-container
  .titulo-secao-modal
    h3
      font-weight: 300
    p
      font-weight: 300
</style>
