<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin overflow-hidden">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">
            {{
              inputGrupoComplemento.id
                ? `Editar grupo de complemento - ${inputGrupoComplemento.nome}`
                : 'Novo grupo de complemento'
            }}
          </h1>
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
            <ModalComplementoTabComplementos />
          </q-tab-panel>
        </q-tab-panels>

        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton
            size="lg"
            primary
            type="submit"
            :disabled="!formIsValid"
            @click="handleRequest"
            >Salvar alterações</OButton
          >
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, watch, provide, onUpdated } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import ModalComplementoTabDetalhes from 'components/ModaisVisaoAdm/ModalComplementoTabDetalhes.vue'
import ModalComplementoTabComplementos from 'components/ModaisVisaoAdm/ModalComplementoTabComplementos.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { NotifyError } from 'boot/Notify'
const { novoGrupoComplemento, editarGrupoComplemento } = useCardapioStore()

const { inputGrupoComplemento, complementos } = storeToRefs(useCardapioStore())
const tab = ref('detalhes')

const modal = ref(null)
const formIsValid = ref(false)

onUpdated(() => {
  tab.value = 'detalhes'
})
watch(
  () => [inputGrupoComplemento.value, complementos.value],
  () => {
    console.log('INPUT FORM', inputGrupoComplemento.value)
    const detailsIsValid = Object.entries(inputGrupoComplemento.value).every(
      ([col, val]) => {
        console.log(col,val, 'zzzzzzzzzzzzzz')
        if (col === 'obrigatoriedade' || col === 'opcao') {
 
          return true
        }

        if (val) {
       
          return true
        }


        return false
      }
    )
    console.log('details', detailsIsValid)

    const complementosIsValid = complementos.value.every((complemento) => {

      return Object.entries(complemento).every(([col, val]) => {
        if (col === 'foto' || col === 'descricao') {
          // if (val)
          return true
        }
        if (String(val).length) return true
        return false
      })
    })

    console.log(complementosIsValid, detailsIsValid, 'isvalid')

    if (detailsIsValid && complementosIsValid) {
      formIsValid.value = true
    } 
    else {
      formIsValid.value = false
    }
  },
  {
    deep: true,
  }
)

provide('inputGrupoComplemento', inputGrupoComplemento.value)

const handleRequest = () => {
  try {
    if (!formIsValid.value) return
    if (!inputGrupoComplemento.value.id) {
      novoGrupoComplemento(modal.value)
    } else {
      
      editarGrupoComplemento(modal.value)
    }
  } catch (err) {
    NotifyError(err.message)
  }
}

defineProps({
  position: String,
})
</script>

<style lang="sass"></style>
