<template>
  <q-layout view="hHh Lpr fFf" class="layout-home">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container
      class="home-page-container"
      style="padding-top: var(--top-size)"
    >
      <router-view />
    </q-page-container>
  </q-layout>


</template>

<script setup>
import { ref, onMounted, provide } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'


const { getCardapios } = useCardapioStore()

const { ultimoCardapio } = storeToRefs(useCardapioStore())

const {getRestaurante } = useRestauranteStore()

provide('ultimoCardapio', ultimoCardapio)


onMounted(async () => {
  await getRestaurante()
  await getCardapios()

})



</script>
