<template>
  <q-scroll-area>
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
        v-model="nome_grupo_complementos"
      >
      </o-input>
    </section>
    <section class="px-24 py-24 border-b border-neutral-30">
      <h3 class="text-title-7 text-neutral-100">Obrigatoriedade</h3>
      <div class="mt-24">
        <q-item tag="label" v-ripple class="flex-col px-0">
          <q-item-section avatar>
            <o-radio
              size="md"
              :val="false"
              v-model="obrigatoriedade"
              label="Opcional"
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
          <q-item-section avatar>
            <o-radio
              size="md"
              :val="true"
              v-model="obrigatoriedade"
              label="Obrigatório"
            ></o-radio>
          </q-item-section>
          <q-item-section>
            <q-item-label
              caption
              class="mt-6 text-neutral-75 text-paragraph-2 !font-light"
              >O cliente deve selecionar 1 ou mais itens para adicionar o pedido
              ao carrinho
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
    </section>
  </q-scroll-area>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

const props = defineProps(['nome'])
const emit = defineEmits(['update:nome'])

const obrigatoriedade = ref(false)

const categoriaSelecionada = ref('')

function ruleSelect(val) {
  if (val === null) {
    return 'Você deve escolher uma categoria!'
  }
}
</script>

<style lang="sass">

textarea
  resize: none
</style>
