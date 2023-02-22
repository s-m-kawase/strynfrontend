<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Nova categoria</h1>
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
        @submit.prevent="handleSubmit(tituloCategoria)"
      >
        <div class="px-24 flex flex-col h-full">
          <q-scroll-area style="height: 100%">
            <o-input
              class="w-full mt-32"
              label="Nome da categoria"
              size="lg"
              placeholder="Digite o nome da categoria"
              type="text"
              required
              name="nome_categoria"
              v-model="tituloCategoria"
              counter
              maxlength="40"
            />
          </q-scroll-area>
        </div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" type="submit" primary
            >Adicionar nova categoria</OButton
          >
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import { Notify } from 'quasar'
const openComplementoCreateModal = inject('openComplementoCreateModal')

const tituloCategoria = ref('')
const modal = ref(null)

const { novaCategoria, categorias, isLoading } = useCardapioStore()

async function handleSubmit(titulo) {
  if (!tituloCategoria.value) return
  await novaCategoria(titulo, modal)
}
</script>
