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
                type="type"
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
            >Cadastrar Cupom</OButton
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
import ORadio from 'src/components/Radio/ORadio.vue'
import { NotifyError } from 'boot/Notify'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useCupomStore } from 'stores/cupom.store.js'
import OInputDateTime from 'src/components/Input/OInputDateTime.vue'

const modal = ref(null)

const { inputsCupom, isLoading } = storeToRefs(useCupomStore())
const { salvarCupom, getCupons, clearInputsCupom } = useCupomStore()
const { restaurante } = storeToRefs(useRestauranteStore())

async function handleSubmit() {
  if (!inputsCupom.value) return
  try {
    const response = await salvarCupom(inputsCupom.value, restaurante.value?.id)
    if (response.data.success) {
      getCupons(restaurante.value?.id)
      clearInputsCupom()
      modal.value.dialogRef.hide()
    }
  } catch (err) {
   console.log(err)
  }
}
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
</style>
