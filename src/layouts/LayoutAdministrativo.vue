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
import {ref, onMounted, provide} from 'vue';
import { storeToRefs } from 'pinia';
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import { useCardapioStore } from 'stores/cardapio/cardapio.store';
const {getCardapios} = useCardapioStore();

const {ultimoCardapio} = storeToRefs(useCardapioStore());

provide('ultimoCardapio', ultimoCardapio);

// onMounted(async ()=>{
//   await getCardapios();
// })


</script>
