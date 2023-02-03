<template>
  <HeaderMobile />
  <q-list bordered class="bg-white">
      <q-item clickable v-ripple class="item-container">
        <q-item-section avatar>
          <q-avatar rounded class="w-[64px] h-[64px]">
            <img :src="strogonoff" class="w-full object-cover"/>
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <div class="item-header">
            <h4 class="text-title-9 text-neutral-100">Estrogonoff de frango com arroz e batata a dorê!</h4>
            <IconSquare />
          </div>
          <p class="text-paragraph-3 text-neutral-75">1 Alface</p>
          <p class="text-paragraph-3 text-neutral-75">1 Bacon</p>
          <p><span>R$</span>128,50</p>
        </q-item-section>
      </q-item>

      <q-separator spaced />

      <q-item clickable v-ripple class="item-container">
        <q-item-section avatar>
          <q-avatar rounded class="w-[64px] h-[64px]">
            <img :src="coca" class="w-full object-cover"/>
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <div class="item-header">
            <h4 class="text-title-9 text-neutral-100">Coca-cola, 350ml</h4>
            <IconSquare />
          </div>
          <p class="text-paragraph-3 text-neutral-75"></p>
          <p class="text-paragraph-3 text-neutral-75"></p>
          <p class="mt-auto"><span>R$</span>8,00</p>
        </q-item-section>
      </q-item>
    </q-list>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/HeaderMobile/HeaderMobile.vue';
import IconSquare from 'src/components/IconSquare/IconSquare.vue';

import strogonoff from 'src/assets/img/strogonofff.png'
import coca from 'src/assets/img/coca.png'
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
</style>
