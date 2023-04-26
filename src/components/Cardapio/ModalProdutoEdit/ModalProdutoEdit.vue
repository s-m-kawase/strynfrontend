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

      </div>
      <q-form
        ref="form"
        class="flex flex-col h-full flex-nowrap"
        @submit.prevent="handleSubmitEdit(itemProduto.id, itemProduto.categoria)"
      >

      <div class="h-full">
        <ModalProdutoEditInputs
              v-model:categoria="itemProduto.categoria"
              v-model:nome="itemProduto.nome"
              v-model:descricao="itemProduto.descricao"
              v-model:preco="itemProduto.preco"
              v-model:foto="itemProduto.foto"
              v-model:tamanho_fome="itemProduto.tamanho_fome"
            />
      </div>
   
    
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
import { ref, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'

import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import ModalProdutoEditInputs from './ModalProdutoEditInputs.vue'
import { NotifyError } from 'boot/Notify'
const { itemProduto} = storeToRefs(useCardapioStore())
const {categoriaSelecionada} = storeToRefs(useCategoriasStore())

const setProdutoEditado = inject('setProdutoEditado')
const tab = ref('detalhes')

watch(
  () => itemProduto.value,
  () => {
    console.log('EDITAR', itemProduto.value)
  }
)

const modal = ref(null)

function handleSubmitEdit(id, categoria) {
  console.log(categoria.id, id, categoria, 'hdgasfhjds')
  try{

    setProdutoEditado(id, categoria.id, modal)
  }
  catch(err){
    NotifyError(err.message)
  }
}
</script>

<style lang="sass"></style>
