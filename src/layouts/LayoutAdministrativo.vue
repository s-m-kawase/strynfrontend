<template>
  <q-layout v-if="!mounted">
    <OLoading :showing="true" class="w-full h-full" />
  </q-layout>

  <q-layout v-else view="hHh Lpr fFf" class="layout-home">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container style="padding-top: var(--top-size); margin-left: var(--Nv0-sidebar-width)">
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
import { menuList, getMenuList } from 'src/utils/menuList.js'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import OLoading from 'components/OLoading/OLoading.vue'

const mounted = ref(false)

const { getCardapios } = useCardapioStore()

const { ultimoCardapio } = storeToRefs(useCardapioStore())

const { getRestaurante } = useRestauranteStore()
const { getUsuarioLogado } = useUsuarioStore()

const { usuarioLogado, user } = storeToRefs(useUsuarioStore())
const { addEventUserInteraction } = useUsuarioStore()

provide('ultimoCardapio', ultimoCardapio)

provide('usuarioLogado', usuarioLogado)


onMounted(async () => {
  addEventUserInteraction()
  await getUsuarioLogado()
  menuList.value = await getMenuList(user.value)
  mounted.value = true
  await getRestaurante()
  await getCardapios()

  console.log('usuarioLogado', usuarioLogado.value)
})



</script>

<style lang="scss">


* {

    &::-webkit-scrollbar {
        width: 8px;
        background: rgba(var(--neutral-10), 1);
        
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(var(--neutral-30), 1);
    }

 

}
</style>
