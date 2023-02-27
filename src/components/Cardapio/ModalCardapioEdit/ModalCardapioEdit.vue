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
        @submit.prevent="handleSubmitEdit(itemProduto.id, categoriaSelecionada)"
      >
        <q-tab-panels v-model="tab" animated style="height: 100%">
          <q-tab-panel name="detalhes">
            <ModalCardapioTabDetalhesEdit
              v-model:categoria="itemProduto.categoria"
              v-model:nome="itemProduto.nome"
              v-model:descricao="itemProduto.descricao"
              v-model:preco="itemProduto.preco"
              v-model:foto="itemProduto.foto"
              v-model:tamanho_fome="itemProduto.tamanho_fome"
            />
          </q-tab-panel>
          <q-tab-panel name="complementos">
            <ModalCardapioTabComplementosEdit
              v-model:opcao="itemProduto.opcao"
              v-model:grupo_complemento="itemProduto.grupo_complemento"
            />
          </q-tab-panel>
        </q-tab-panels>
        <CurrentGroupComplements
          :grupos="itemProduto?.grupo_read"
          v-if="itemProduto.opcao"
        />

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
import { ref, onMounted, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'

import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import CurrentGroupComplements from './ModalCardapioTabs/CurrentGroupComplements.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import ModalCardapioTabDetalhesEdit from './ModalCardapioTabs/ModalCardapioTabDetalhesEdit.vue'
import ModalCardapioTabComplementosEdit from './ModalCardapioTabs/ModalCardapioTabComplementosEdit.vue'
const { itemProduto, modalProdutoCreateIsOpen, categoriaSelecionada } =
  storeToRefs(useCardapioStore())
const { setNovoProduto, handleCategoria } = useCardapioStore()
const setProdutoEditado = inject('setProdutoEditado')
const tab = ref('detalhes')

const possuiComplemento = ref(false)

watch(
  () => itemProduto.value,
  () => {
    console.log('EDITAR', itemProduto.value)
  }
)

const modal = ref(null)

function handleSubmitEdit(id, categoria) {
  console.log(id, categoriaSelecionada, modal)
  setProdutoEditado(id, categoria.id, modal)
}
</script>

<style lang="sass"></style>
