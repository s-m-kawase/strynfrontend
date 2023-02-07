<template>
  <HeaderMobile />
  <q-list bordered class="bg-white">
    <q-item clickable v-ripple class="item-container">
      <q-item-section avatar>
        <q-avatar rounded class="w-[64px] h-[64px]">
          <img :src="strogonoff" class="w-full object-cover" />
        </q-avatar>
      </q-item-section>

      <q-item-section>
        <div class="item-header">
          <h4 class="text-title-9 text-neutral-100">
            Estrogonoff de frango com arroz e batata a dorê!
          </h4>
          <IconSquare />
        </div>
        <p class="text-paragraph-3 text-neutral-75">1 Alface</p>
        <p class="text-paragraph-3 text-neutral-75">1 Bacon</p>

        <div class="flex justify-between items-end mt-12">
          <p><span>R$</span>128,50</p>
          <ButtonCounter />
        </div>
      </q-item-section>
    </q-item>

    <q-separator spaced />

    <q-item clickable v-ripple class="item-container">
      <q-item-section avatar>
        <q-avatar rounded class="w-[64px] h-[64px]">
          <img :src="coca" class="w-full object-cover" />
        </q-avatar>
      </q-item-section>

      <q-item-section>
        <div class="item-header">
          <h4 class="text-title-9 text-neutral-100">Coca-cola, 350ml</h4>
          <IconSquare />
        </div>
        <p class="text-paragraph-3 text-neutral-75"></p>
        <p class="text-paragraph-3 text-neutral-75"></p>

        <div class="flex justify-between items-end mt-12">
          <p><span>R$</span>8,00</p>
          <ButtonCounter />
        </div>
      </q-item-section>
    </q-item>

    <q-separator spaced />

    <q-item clickable v-ripple href="https://google.com" class="addItems">
      <q-item-section>Adicionar mais itens</q-item-section>
    </q-item>
  </q-list>

  <q-list bordered class="mt-12 bg-white">
    <p class="text-neutral-100 text-title-6 px-20 mb-12 mt-20">
      Acrescente ao seu pedido
    </p>

    <div
      class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
    >
      <ProductItemLandscape
        v-for="n in 10"
        :key="n"
        :id="n"
        title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
        :price="2300.9"
        :discount="3000.0"
        amount="1L"
        image="src/assets/img/coquinha.png"
        :class="slide"
        notification="Testandoo"
        @click:add="handleClick"
        @click="$NotifySucess('Testeee')"
      />
    </div>
  </q-list>

  <q-list bordered class="mt-12 px-20 bg-white">
    <q-item clickable v-ripple class="flex flex-col">
      <q-item-section
        class="flex flex-row justify-between items-center text-neutral-100 mt-4"
      >
        <p>Total</p>
        <p><span class="text-neutral-75 text-paragraph-4">R$</span> 136,50</p>
      </q-item-section>

      <q-item-section>
        <OButton size="lg" primary type="submit" class="w-full my-12">
          <p class="text-paragraph-2">Continuar</p>
        </OButton>
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/HeaderMobile.vue'
import IconSquare from 'src/components/IconSquare/IconSquare.vue'
import ButtonCounter from 'src/components/ButtonCounter/ButtonCounter.vue'
import OButton from 'src/components/Button/OButton.vue'

import strogonoff from 'src/assets/img/strogonofff.png'
import coca from 'src/assets/img/coca.png'

import ProductItemLandscape from 'src/components/Product/ProductItemLandscape.vue'

const handleClick = (id) => {
  console.log(id)
}

const slide = 'snap-start'

const drinks = [
  {
    titulo: 'Guaraná Antartica Lata',
    newPrice: 7,
    oldPrice: 8,
  },
  {
    titulo: 'Coca-cola ',
    newPrice: '8,00',
    oldPrice: 0,
  },
  {
    titulo: 'Fanta Laranja Lata',
    newPrice: '6,00',
    oldPrice: 0,
  },
]
</script>

<style lang="sass">
.item-container
  display: flex
  align-items: flex-start
  margin-top: 1rem
  margin-inline: .375rem

.item-header
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: flex-start

.addItems
  padding: .75rem
  text-align: center
  margin-block: 4px 12px
</style>
