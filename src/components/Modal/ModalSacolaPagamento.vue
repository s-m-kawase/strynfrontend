<template>
  <q-list
    class="border-b border-b-neutral-30 mt-[76px] rounded-md mx-20 overflow-hidden flex flex-col gap-12"
  >
    <ItemSacola
      subtitle="Nº da sua mesa"
      title="-"
      buttonMessage="Selecione"
      :showIcon="false"
      @click="handleClickModalMesa"
    />

    <ItemSacola
      subtitle="Tempo estimado"
      title="15 - 20 min"
      :showIcon="true"
    />

    <div clickable v-ripple class="item-sacola2 border border-neutral-30">
      <p
        class="text-neutral-100 text-title-6 p-12 border-b border-b-neutral-30 border-dashed"
      >
        Resumo de valores
      </p>

      <div class="flex flex-col gap-6 p-12">
        <div class="flex justify-between items-center">
          <p class="text-neutral-75 text-title-9">Subtotal</p>
          <p class="text-neutral-100 text-title-9 ml-2">
            <span class="text-neutral-75 text-paragraph-4">R$</span>
            140,50
          </p>
        </div>

        <div class="flex justify-between items-center">
          <p class="text-neutral-75 text-paragraph-3">
            10% - Taxa de atendimento
          </p>
          <p class="text-neutral-100 text-title-9 ml-2">
            <span class="text-neutral-75 text-paragraph-4">R$</span>
            40,00
          </p>
        </div>

        <div class="flex justify-between items-center text-neutral-100">
          <p class="text-title-9">Total</p>
          <p class="text-title-9 ml-2">
            <span class="text-paragraph-4">R$</span>
            177,50
          </p>
        </div>
      </div>
    </div>

    <ItemSacola
      title="Formas de pagamento"
      buttonMessage="Selecione"
      :showIcon="false"
    />

    <div clickable v-ripple class="item-sacola2 border border-neutral-30">
      <p
        class="text-neutral-100 text-title-6 p-12 border-b border-b-neutral-30 border-dashed"
      >
        Resumo de valores
      </p>

      <div class="flex flex-col gap-6 p-12">
        <div class="flex justify-between items-center">
          <p class="text-neutral-75 text-title-9">Subtotal</p>
          <p class="text-neutral-100 text-title-9 ml-2">
            <span class="text-neutral-75 text-paragraph-4">R$</span>
            140,50
          </p>
        </div>

        <div class="flex justify-between items-center">
          <p class="text-neutral-75 text-paragraph-3">
            10% - Taxa de atendimento
          </p>
          <p class="text-neutral-100 text-title-9 ml-2">
            <span class="text-neutral-75 text-paragraph-4">R$</span>
            40,00
          </p>
        </div>

        <div class="flex justify-between items-center text-neutral-100">
          <p class="text-title-9">Total</p>
          <p class="text-title-9 ml-2">
            <span class="text-paragraph-4">R$</span>
            177,50
          </p>
        </div>
      </div>
    </div>
  </q-list>

  <q-footer bordered class="bg-white text-primary px-20 pt-8 pb-32">
    <q-item clickable v-ripple class="flex flex-col !p-0">
      <q-item-section class="!ml-0">
        <OButton size="lg" primary type="submit" class="w-full">
          <span class="text-paragraph-3 !font-normal">
            Selecione a sua mesa</span
          >
        </OButton>
      </q-item-section>
    </q-item>
  </q-footer>
  <ModalSelecaoMesa
    ref="modalMesa"
    :model-value="mesaSelecionada"
    @update:mesa_selecionada="updateMesaSelecionada"
  />
</template>

<script setup>
import { ref } from 'vue'
import ItemSacola from 'src/components/VisaoCliente/ItemSacola.vue'
import OButton from 'src/components/Button/OButton.vue'
import ModalSelecaoMesa from 'src/components/Modal/ModalSelecaoMesa.vue'

const modalMesa = ref(Element)

const mesaSelecionada = ref(null)

function handleClick(id) {
  console.log(id)
}

function updateMesaSelecionada(value) {
  mesaSelecionada.value = value
  console.log(value)
}

function handleClickModalMesa() {
  console.log('oi')
  modalMesa.value.dialogRef.show()
}
</script>

<style lang="sass" scoped>
.item-sacola2
  border-radius: 6px
  display: flex
  flex-direction: column
  background: white
</style>
