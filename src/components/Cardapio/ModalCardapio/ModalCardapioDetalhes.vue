<template>
  <div class="detalhes-grid border-b border-neutral-30">
    <div class="col-span-8 sm:col-span-full">
      <ModalCardapioInputs />
    </div>
    <div class="col-span-4 sm:col-span-full">
      <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
      <p class="text-paragraph-3 text-neutral-80 !font-light">
        Aparece na listagem e no detalhe do prato.
      </p>
      <base-card-dashed class="w-full h-[237px] mt-12">
        <o-foto-upload />
      </base-card-dashed>
    </div>
  </div>
  <div class="p-24">
    <h3 class="text-title-4 text-neutral-100 !font-light">
      Pra qual tamanho de fome é esse item
    </h3>
    <p class="text-paragraph-2 text-neutral-75 !font-light">
      Dê mais detalhes para que o cliente possa planejar a refeição
    </p>
    <div class="flex items-center mt-24 gap-24">
      <o-radio
        size="md"
        val="Não se aplica"
        v-model="tamanhoFome"
        label="Não se aplica"
      ></o-radio>
      <o-radio
        size="md"
        val="1 pessoa"
        v-model="tamanhoFome"
        label="1 pessoa"
      ></o-radio>
      <o-radio
        size="md"
        val="2 pessoas"
        v-model="tamanhoFome"
        label="2 pessoas"
      ></o-radio>
      <o-radio
        size="md"
        val="3 pessoa"
        v-model="tamanhoFome"
        label="3 pessoa"
      ></o-radio>
      <o-radio
        size="md"
        val="4 pessoas"
        v-model="tamanhoFome"
        label="4 pessoas"
      ></o-radio>
    </div>
  </div>
</template>

<script setup>
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import ModalCardapioInputs from 'src/components/Cardapio/ModalCardapio/ModalCardapioInputs.vue'
</script>

<style lang="sass">
.detalhes-grid
  display: grid
  grid-template-columns: repeat(12,1fr)
  gap: 1rem
  padding: 2rem 1.5rem 1.5rem 1.5rem
  @media (max-width: 599px)
    grid-template-columns: 1fr
</style>
