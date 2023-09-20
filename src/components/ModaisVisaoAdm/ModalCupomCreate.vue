<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Cadastrar Cupom</h1>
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
        @submit.prevent="handleSubmit"
      >
        <div class="px-24 flex flex-col h-full">
          <q-scroll-area style="height: 100%">
            <div class="grid grid-cols-12 gap-16 mt-32">
              <o-input
                class="w-full  col-span-6"
                label="Nome"
                size="lg"
                type="text"
                name="nome_cupom"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.nome"
              />
              <o-input
                class="w-full col-span-3"
                label="Desconto"
                size="lg"
                mask="###%"
                type="text"
                name="desconto"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.desconto"
              />
              <o-input
                class="w-full col-span-3"
                label="Validade"
                size="lg"
                type="date"
                mask="##/##/####"
                name="validade"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.validade"
              />
   
            </div>
          </q-scroll-area>
        </div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" type="submit" primary :loading="isLoading">Cadastrar Cupom</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, inject, watch } from 'vue'
import { storeToRefs } from 'pinia'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import { NotifyError } from 'boot/Notify'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useCupomStore } from 'stores/cupom.store.js'


const modal = ref(null)

const { inputsCupom, isLoading } = storeToRefs(useCupomStore())
const {salvarCupom} = useCupomStore()
const { restaurante} = storeToRefs(useRestauranteStore())


async function handleSubmit() {
  try {
    if (!inputsCupom.value) return
    await salvarCupom(inputsCupom.value, restaurante.value?.id)
    await modal.value.dialogRef.hide()
  } catch (err) {
    NotifyError(err.message)
  }
}

// watch(
//  () => restaurante.value,
//  (v) => {
//   inputsTempoPedido.value = {
//     tempo_ideal: v?.tempo_ideal,
//     tempo_medio: v?.tempo_medio,
//     tempo_limite: v?.tempo_limite
//   }
//  },
//   { immediate: true }

// )
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
</style>
