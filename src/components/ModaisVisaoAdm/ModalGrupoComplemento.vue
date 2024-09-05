<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Complementos para {{ itemProduto.nome }}</h1>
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
        @submit.prevent="handleSubmitEdit(itemProduto.id, itemProduto.categoria.id)"
      >
    
        <ModalGrupoComplementoInputs
          v-model:opcao="itemProduto.opcao"
          v-model:grupo_complemento="itemProduto.grupo_complemento"
        />
     
      <CurrentGroupComplements
        :grupos="itemProduto?.grupo_read"
        v-if="itemProduto.opcao && itemProduto?.grupo_read.length > 0 "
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
import { ref, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'

import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import CurrentGroupComplements from 'src/components/ModaisVisaoAdm/CurrentGroupComplements.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import ModalGrupoComplementoInputs from 'components/ModaisVisaoAdm/ModalGrupoComplementoInputs.vue';
import { NotifyError } from 'boot/Notify'
const { itemProduto} = storeToRefs(useCardapioStore())

const setProdutoEditado = inject('setProdutoEditado')


watch(
  () => itemProduto.value,
  () => {
    console.log('EDITAR', itemProduto.value)
  }
)

const modal = ref(null)

function handleSubmitEdit(id, categoria) {
  try{
    setProdutoEditado(id, categoria, modal)
  }
  catch(err){
    NotifyError(err.message)
  }
}
</script>

<style lang="sass"></style>
