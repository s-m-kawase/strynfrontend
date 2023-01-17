<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Novo item ao cardápio</h1>
          <button
            type="button"
            class="cursor-pointer"
            @click="modal.dialogRef.hide()"
          >
            <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
          </button>
        </div>
        <div class="border-b border-neutral-30 mt-16">
          <q-tabs
            v-model="tab"
            class="text-neutral-75 dark:text-white/90 h-40 text-paragraph-1 w-max"
            dense
            active-color="primary-pure"
          >
            <q-tab name="detalhes" label="Detalhes"></q-tab>
            <q-tab name="complementos" label="Complementos"></q-tab>
          </q-tabs>
        </div>
      </div>
      <q-form
        ref="form"
        class="flex flex-col h-full flex-nowrap"
        @submit.prevent="submitNewItem"
      >
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="detalhes">
            <ModalCardapioDetalhes
              v-model:categoria="itemCardapio.categoria"
              v-model:nome="itemCardapio.nome"
              v-model:descricao="itemCardapio.descricao"
              v-model:preco="itemCardapio.preco"
              v-model:codigo_item="itemCardapio.codigo_item"
              v-model:foto="itemCardapio.foto"
            />
          </q-tab-panel>
          <q-tab-panel name="complementos">
            <ModalCardapioComplementos />
          </q-tab-panel>
        </q-tab-panels>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" primary type="submit">Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import ModalCardapioDetalhes from './ModalCardapioDetalhes.vue'
import ModalCardapioComplementos from 'src/components/Cardapio/ModalCardapio/ModalCardapioComplementos.vue'
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
const { setItem, handleCategoria } = useCardapioStore()
const tab = ref('detalhes')

const itemCardapio = ref({
  categoria: null,
  nome: '',
  descricao: '',
  preco: null,
  status_venda: false,
  foto: null,
  codigo_item: '',
})

const modal = ref(null)

defineProps({
  position: String,
})

function submitNewItem() {
  handleCategoria(itemCardapio.value.categoria)
  modal.value.dialogRef.hide()
  // setItem(itemCardapio.value, itemCardapio.value.categoria.id)
}
</script>

<style lang="sass">
.q-dialog__inner
  padding: 0 !important

.modal-content
  max-width: 850px
  width: 55vw
  height: 100%
  border-radius: none
  max-height: 100vh !important
  padding-left: 0
  padding-right: 0
  display: flex
  flex-direction: column
  flex-wrap: nowrap
</style>
