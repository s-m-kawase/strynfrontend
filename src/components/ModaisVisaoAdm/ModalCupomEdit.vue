<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Editar Cupom</h1>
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
                class="w-full col-span-4"
                label="Nome"
                size="lg"
                type="text"
                name="nome_cupom"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.nome"
              />
              <o-input
                class="w-full col-span-4"
                label="Cód. Cupom"
                size="lg"
                type="text"
                name="cod_cupom"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.cod_cupom"
              />

              <q-toggle
                class="w-full col-span-4"
                v-model="inputsCupom.valor_fixo"
                :label="inputsCupom.valor_fixo ? 'R$' : '%'"
              />

              <o-input
                class="w-full col-span-4"
                :label="inputsCupom.valor_fixo ? 'Desconto (em R$)' : 'Desconto (em %)'"
                size="lg"
                type="number"
                name="desconto"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.porcentagem"
              />
              <o-input
                class="w-full col-span-6"
                label="Descrição"
                size="lg"
                type="text"
                name="descricao"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsCupom.descricao"
              />

              <OInputDateTime
                :data="inputsCupom.validado_ate"
                size="lg"
                label="Validade"
                class="w-full col-span-6"
                :input-props="{
                  rules: [(val) => !!val || 'Campo Obrigatorio'],
                }"
                @update:date="(v) => (inputsCupom.validado_ate = v)"
              />
            </div>
          </q-scroll-area>
        </div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" type="submit" primary :loading="isLoading"
            >Salvar alterações</OButton
          >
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
import OInputDateTime from 'src/components/Input/OInputDateTime.vue'
import { NotifyError } from 'boot/Notify'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useCupomStore } from 'stores/cupom.store.js'

const modal = ref(null)

const { inputsCupom, inputsCupomEdit, isLoading, cupomEdit } = storeToRefs(
  useCupomStore()
)
const { editCupom, getCupons, clearInputsCupom } = useCupomStore()
const { restaurante } = storeToRefs(useRestauranteStore())

async function handleSubmit() {
  if (!inputsCupom.value) return
  const camposAlterados = Object.keys(inputsCupom.value).reduce((acc, key) => {
    if (inputsCupom.value[key] !== cupomEdit.value[key]) {
      acc[key] = inputsCupom.value[key]
    }
    return acc
  }, {})
  // console.log('alt', camposAlterados);
  try {
    const response = await editCupom(
      camposAlterados,
      cupomEdit.value.id,
      restaurante.value?.id
    )
    if (response) {
      getCupons(restaurante.value?.id)
      clearInputsCupom()
      modal.value.dialogRef.hide()
    }
  } catch (err) {
    console.log(err)
  }
}

watch(
  () => cupomEdit.value,
  (v) => {

    if (!v) return
    inputsCupom.value = {
      nome: v.nome,
      cod_cupom: v.cod_cupom,
      porcentagem: Number(v.porcentagem).toFixed(2),
      descricao: v.descricao,
      validado_ate: v.validado_ate,
    }
  }
)
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
</style>
