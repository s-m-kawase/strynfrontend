<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Novo grupo de complemento</h1>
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
        @submit.prevent=""
      >
        <q-tab-panels v-model="tab" animated class="h-full">
          <q-tab-panel name="detalhes">
            <ModalComplementoTabDetalhes />
          </q-tab-panel>
          <q-tab-panel name="complementos">
            <ModalComplementoTabComplementos
              v-model:nome_complemento="
                inputGrupoComplemento.grupo_complemento.complemento.nome
              "
              v-model:codigo_complemento="
                inputGrupoComplemento.grupo_complemento.complemento
                  .codigo_complemento
              "
              v-model:descricao_complemento="
                inputGrupoComplemento.grupo_complemento.complemento.descricao
              "
              v-model:preco_complemento="
                inputGrupoComplemento.grupo_complemento.complemento.preco
              "
              v-model:status_venda_complemento="
                inputGrupoComplemento.grupo_complemento.complemento.status_venda
              "
              v-model:foto_complemento="
                inputGrupoComplemento.grupo_complemento.complemento.foto
              "
            />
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
import { ref, onMounted, watch, provide } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import ModalComplementoTabDetalhes from './ModalComplementosTabs/ModalComplementoTabDetalhes.vue'
import ModalComplementoTabComplementos from './ModalComplementosTabs/ModalComplementoTabComplementos.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'

const { setNovoGrupoComplemento } = useCardapioStore()

const { inputGrupoComplemento } = storeToRefs(useCardapioStore())
const tab = ref('detalhes')

const modal = ref(null)

provide('inputGrupoComplemento', inputGrupoComplemento.value.grupo_complemento)

defineProps({
  position: String,
})
</script>

<style lang="sass"></style>
