<template>
  <HeaderMobile
    title="Sacola"
    :showButton="true"
    @click:add="handleClick"
    @click="$NotifySucess('Item removido com sucesso!')"
  />
  <q-list
    class="border-b border-b-neutral-30 mt-[76px] rounded-md mx-20 overflow-hidden flex flex-col gap-12"
  >
    <ItemSacola
      subtitle="Nº da sua mesa"
      title="-"
      buttonMessage="Selecione"
      :showIcon="false"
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

  <div
    class="mt-64 flex justify-center bg-white border-t border-t-neutral-30 py-8 px-20"
  >
    <q-btn color="primary" class="h-40 w-full px-20">
      <p class="text-title-9">Selecione a forma de pagamento</p>
    </q-btn>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ItemSacola from 'src/components/VisaoCliente/ItemSacola.vue'
import OButton from 'src/components/Button/OButton.vue'

function handleClick(id) {
  console.log(id)
}
</script>

<style lang="sass" scoped>
.item-sacola2
  border-radius: 6px
  display: flex
  flex-direction: column
  background: white
</style>
