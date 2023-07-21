<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Tempo dos Pedidos</h1>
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
            <div class="grid grid-cols-3 gap-16">
              <o-input
                class="w-full mt-32"
                label="Tempo Ideal"
                size="lg"
                placeholder="00:00:00"
                type="text"
                name="tempo_ideal"
                mask="fulltime"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsTempoPedido.tempo_ideal"
              />
              <o-input
                class="w-full mt-32"
                label="Tempo Médio"
                size="lg"
                placeholder="00:00:00"
                type="text"
                name="tempo_medio"
                mask="fulltime"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsTempoPedido.tempo_medio"
              />
              <o-input
                class="w-full mt-32"
                label="Tempo Limite"
                size="lg"
                placeholder="00:00:00"
                type="text"
                name="tempo_limite"    
                mask="fulltime"
                :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
                v-model="inputsTempoPedido.tempo_limite"
              />
            </div>
          </q-scroll-area>
        </div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" type="submit" primary>Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useTempoPedidoStore } from 'src/stores/tempo_pedido/tempo_pedido.store'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import { Notify } from 'quasar'
import { NotifyError } from 'boot/Notify'

const openTempoPedidoModal = inject('openTempoPedidoModal')
const modal = ref(null)

const { inputsTempoPedido } = storeToRefs(useTempoPedidoStore())
const {salvarTempoPedido} = useTempoPedidoStore()

async function handleSubmit() {
  try {
    if (!inputsTempoPedido.value) return
    await salvarTempoPedido(inputsTempoPedido.value)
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
