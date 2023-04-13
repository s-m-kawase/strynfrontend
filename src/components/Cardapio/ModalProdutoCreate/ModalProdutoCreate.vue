<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Novo item ao cardápio</h1>
          <button type="button" class="cursor-pointer" @click="closeModal">
            <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
          </button>
        </div>
        <!-- <div class="border-b border-neutral-30 mt-16">
          <q-tabs
            v-model="tab"
            class="text-neutral-75 dark:text-white/90 h-40 text-paragraph-1 w-max"
            dense
            active-color="primary-pure"
          >
            <q-tab name="detalhes" label="Detalhes"></q-tab>
            <q-tab name="complementos" label="Complementos"></q-tab>
          </q-tabs>
        </div> -->
      </div>
      <q-form
        ref="form"
        class="flex flex-col h-full flex-nowrap"
        @submit.prevent="submitNewItem"
      >
        <q-tab-panels v-model="tab" animated style="height: 100%">
          <q-tab-panel name="detalhes">
            <ModalProdutoCreateInputs
              v-model:categoria="inputModels.categoria"
              v-model:nome="inputModels.nome"
              v-model:descricao="inputModels.descricao"
              v-model:preco="inputModels.preco"
              v-model:foto="inputModels.foto"
              v-model:tamanho_fome="inputModels.tamanho_fome"
              v-model:grupo_complemento="inputModels.grupo_complemento"
            />
          </q-tab-panel>
          <!-- <q-tab-panel name="complementos">
            <ModalCardapioTabComplementosCreate />
          </q-tab-panel> -->
        </q-tab-panels>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="closeModal">Cancelar</OButton>
          <OButton size="lg" primary type="submit">Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, watch, provide, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
// import ModalCardapioTabDetalhesCreate from 'src/components/Cardapio/ModalCardapioCreate/ModalCardapioTabs/ModalCardapioTabDetalhesCreate.vue'
import ModalProdutoCreateInputs from './ModalProdutoCreateInputs.vue'
// import ModalCardapioTabComplementosCreate from './ModalCardapioTabs/ModalCardapioTabComplementosCreate.vue'

const { inputModels, gruposComplementos } = storeToRefs(useCardapioStore())
const { setNovoProduto, handleCategoria, clearInputModels } = useCardapioStore()
const tab = ref('detalhes')

const modal = ref(null)

defineProps({
  position: String,
})

function submitNewItem() {
  handleCategoria(inputModels.value.categoria)
  setNovoProduto(inputModels.value, inputModels.value.categoria, modal)
}
const closeModal = () => {
  tab.value = 'detalhes'
  modal.value.dialogRef.hide()
}
</script>

<style lang="sass"></style>
