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
        @submit.prevent="handleSubmit"
      >
        <div class="px-24 flex flex-col h-full">
          <q-scroll-area style="height: 100%">
            <o-input
              class="w-full mt-32"
              label="Nome da categoria"
              size="lg"
              placeholder="Digite o nome da categoria"
              type="text"
              name="nome_categoria"
              v-model="inputsCategoria.nome"
              counter
              maxlength="40"
              :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
            />
            <section class="mt-24">
              <h3 class="text-neutral-100 text-title-7">
                Essa é uma categoria promocional?
              </h3>
              <div class="mt-16">
                <q-item tag="label" v-ripple class="flex-col px-0">
                  <o-radio
                    size="md"
                    :val="false"
                    label="Não, esta categoria não é promocional"
                    v-model="inputsCategoria.em_promocao"
                  ></o-radio>
                </q-item>
                <q-item tag="label" v-ripple class="flex-col px-0">
                  <o-radio
                    size="md"
                    :val="true"
                    v-model="inputsCategoria.em_promocao"
                    label="Sim, esta categoria é promocional"
                  ></o-radio>
                </q-item>
              </div>
            </section>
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
import { useCategoriasStore } from 'src/stores/categorias/categorias.store'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import { Notify } from 'quasar'
import { NotifyError } from 'boot/Notify'

const openComplementoCreateModal = inject('openComplementoCreateModal')
const modal = ref(null)

const { novaCategoria } = useCategoriasStore()
const { inputsCategoria } = storeToRefs(useCategoriasStore())
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
const {getCardapios} = useCardapioStore()

const emits = defineEmits(['submit-new-category'])

async function handleSubmit() {
  try {
    if (!inputsCategoria.value) return
    await novaCategoria(modal)
    await getCardapios()
    
  } catch (err) {
    NotifyError(err.message)
  }
}
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
</style>
