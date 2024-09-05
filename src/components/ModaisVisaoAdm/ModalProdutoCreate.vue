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
      </div>
      <q-form
        ref="form"
        class="flex flex-col h-full flex-nowrap"
        @submit.prevent="submitNewItem"
      >
        <div class="h-full">
          <ModalProdutoCreateInputs
            v-model:categoria="inputModels.categoria"
            v-model:nome="inputModels.nome"
            v-model:descricao="inputModels.descricao"
            v-model:preco="inputModels.preco"
            v-model:foto="inputModels.foto"
            v-model:tamanho_fome="inputModels.tamanho_fome"
            v-model:grupo_complemento="inputModels.grupo_complemento"
          />
        </div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="closeModal">Cancelar</OButton>
          <OButton size="lg" primary type="submit">Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

import ModalProdutoCreateInputs from './ModalProdutoCreateInputs.vue'
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import { NotifyError } from 'boot/Notify'

const { inputModels, gruposComplementos } = storeToRefs(useCardapioStore())
const { setNovoProduto, clearInputModels } = useCardapioStore()
const { handleCategoria } = useCategoriasStore()
const tab = ref('detalhes')

const modal = ref(null)

defineProps({
  position: String,
})

const emits = defineEmits(['submit-new-item'])

async function submitNewItem() {
  try {
    // console.log(inputModels.value)
    handleCategoria(inputModels.value.categoria)

    const dados = await setNovoProduto(
      inputModels.value,
      inputModels.value.categoria,
      modal
    )
    // emitir evento
    console.log(dados)
    if (dados.categoria[0]) {
      emits('submit-new-item', dados.categoria[0])
    }
  } catch (err) {
    NotifyError(err.message)
  }
}
const closeModal = () => {
  tab.value = 'detalhes'
  modal.value.dialogRef.hide()
}
</script>

<style lang="sass"></style>
