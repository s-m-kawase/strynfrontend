<template>
  <q-layout view="hHh Lpr fFf" class="layout-home">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container 
      style="padding-top: var(--top-size); margin-left: var(--Nv0-sidebar-width)"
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
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'


const { getCardapios } = useCardapioStore()

const { ultimoCardapio } = storeToRefs(useCardapioStore())

const {getRestaurante } = useRestauranteStore()
const { getUsuarioLogado } = useUsuarioStore()

const { usuarioLogado } = storeToRefs(useUsuarioStore())

provide('ultimoCardapio', ultimoCardapio)

provide('usuarioLogado', usuarioLogado)


onMounted(async () => {
  await getUsuarioLogado()
  await getRestaurante()
  await getCardapios()

  console.log('usuarioLogado', usuarioLogado.value)
})



</script>
