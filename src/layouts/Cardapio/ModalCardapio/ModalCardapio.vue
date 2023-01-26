<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">{{ itemProduto.nome }}</h1>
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
            <ModalCardapioTabDetalhesCreate
              v-if="situationModal == 'novo-item'"
              v-model:categoria="inputModels.categoria"
              v-model:nome="inputModels.nome"
              v-model:descricao="inputModels.descricao"
              v-model:preco="inputModels.preco"
              v-model:codigo_item="inputModels.codigo_item"
              v-model:foto="inputModels.foto"
            />
            <ModalCardapioTabDetalhesEdit
              v-else-if="situationModal == 'visualizar-produto' && itemProduto"
              v-model:categoria="itemProduto.categoria"
              v-model:nome="itemProduto.nome"
              v-model:descricao="itemProduto.descricao"
              v-model:preco="itemProduto.preco"
              v-model:codigo_item="itemProduto.codigo_item"
              v-model:foto="itemProduto.foto"
            />
          </q-tab-panel>
          <q-tab-panel name="complementos">
            <div class="complementos-container">
              <div class="titulo-secao-modal">
                <h3 class="text-title-4 leading-6 text-neutral-100">
                  Complementos
                </h3>
                <p class="text-paragraph-2 text-neutral-75">
                  Seu item tem complementos pra ficar ainda mais gostoso?
                  Indique aqui.
                </p>
              </div>
              <div class="mt-12">
                <o-button
                  secondary
                  size="lg"
                  @click="$emit('openModal', 'right', 'novo-complemento')"
                  >Novo grupo de complementos</o-button
                >
              </div>
            </div>
            <!-- <ModalCardapioTabComplementos @openModal="openModal" /> -->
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
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import useModal from 'src/composables/useModal'
import ModalCardapioTabDetalhesCreate from './ModalCardapioTabs/ModalCardapioTabDetalhesCreate.vue'
import ModalCardapioTabComplementosCreate from 'src/layouts/Cardapio/ModalCardapio/ModalCardapioTabs/ModalCardapioTabComplementosCreate.vue'
import ModalCardapioTabDetalhesEdit from './ModalCardapioTabs/ModalCardapioTabDetalhesEdit.vue'
import ModalCardapioTabComplementosEdit from 'src/layouts/Cardapio/ModalCardapio/ModalCardapioTabs/ModalCardapioTabComplementosEdit.vue'
const { situationModal } = useModal()
const { itemProduto } = storeToRefs(useCardapioStore())
const { setNovoPrato, handleCategoria } = useCardapioStore()
const tab = ref('detalhes')

console.log(situationModal)

const inputModels = ref({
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
  handleCategoria(inputModels.value.categoria)
  modal.value.dialogRef.hide()
  // setNovoPrato(itemCardapio.value, itemCardapio.value.categoria.id)
}
</script>

<style lang="sass"></style>
