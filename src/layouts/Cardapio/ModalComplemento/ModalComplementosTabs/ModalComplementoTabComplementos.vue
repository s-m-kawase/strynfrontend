<template>
  <q-scroll-area>
    <section class="px-24 pb-24">
      <div
        class="p-24 border border-neutral-30 rounded-md mt-32 item-complemento"
        v-for="complemento in complementos"
        :key="complemento.id"
      >
        <div class="grid-item gap-24">
          <div class="col-1 p-8">
            <base-card-dashed class="w-full h-[123px]">
              <o-foto-upload @imageUrl="getFoto" />
            </base-card-dashed>
            <o-input
              class="w-full mt-16"
              label="Código*"
              size="lg"
              type="text"
              required
              counter
              maxlength="40"
              name="codigo_complemento"
              v-model="complemento.codigo_complemento"
            />
            <div>
              <h3 class="text-neutral-black text-title-9 mb-6">
                Status de venda
              </h3>
              <o-button-table
                size="sm"
                toggle-color="primary"
                toggle-text-color="white"
                text-color="neutral-60"
                v-model="complemento.status_complemento"
              />
            </div>
          </div>
          <div class="col-2">
            <o-input
              class="w-full"
              label="Nome do complemento*"
              size="lg"
              type="text"
              required
              name="nome_complemento"
              counter
              maxlength="40 "
              v-model="complemento.nome_complemento"
            >
            </o-input>
            <o-input
              class="w-full mt-16"
              label="Descrição"
              size="lg"
              type="textarea"
              name="descricao_complemento"
              counter
              maxlength="1000"
              v-model="complemento.descricao_complemento"
            ></o-input>

            <o-input
              class="w-full"
              label="Preço*"
              size="lg"
              type="text"
              required
              name="preco_complemento"
              v-model="complemento.preco_complemento"
            >
            </o-input>
          </div>
        </div>
      </div>
      <div class="btn-container flex justify-end mt-16">
        <o-button secondary size="lg" @click="newItem"
          >Novo complemento</o-button
        >
      </div>
    </section>
  </q-scroll-area>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

const props = defineProps(['nome'])
const emit = defineEmits([
  'update:nome_complemento',
  'update:codigo_complemento',
  'update:descricao_complemento',
])

const complementos = ref([
  {
    id: Number(Math.floor(Math.random() * 100)),
    nome_complemento: '',
    codigo_complemento: '',
    descricao_complemento: '',
    preco_complemento: null,
    foto_complemento: '',
    status_complemento: false,
  },
])

function newItem() {
  const obj = {
    id: Number(Math.floor(Math.random() * 100)),
    nome_complemento: '',
    codigo_complemento: '',
    descricao_complemento: '',
    preco_complemento: null,
    foto_complemento: '',
    status_complemento: false,
  }
  complementos.value = [...complementos.value, obj]
}

function ruleSelect(val) {
  if (val === null) {
    return 'Você deve escolher uma categoria!'
  }
}
</script>

<style lang="sass">

textarea
  resize: none !important

.item-complemento
  .grid-item
    display: grid
    grid-template-columns: .5fr 1fr

    .col-1
      border: 1px dashed #CED2DA
      border-radius: 6px
      .q-btn-group
        width: 100%
        .q-btn
          width: 100%
</style>
