<template>
  <q-layout view="hHh Lpr fFf" class="layout-cardapio">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container
      class="cardapio-page-container"
      style="padding-top: var(--top-size-cardapio)"
    >
      <div class="main-container">
        <div class="border border-neutral-30 rounded-md overflow-hidden">
          <the-header-pedidos />
          <div class="bg-white border-t border-neutral-30 py-28 pb-24 px-24">
            <TabelaPedidos @openModal="openModal" />
          </div>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>
  <ModalPedido
    ref="modal"
    :position="position"
    v-model="modalVisualizacaoPedidoIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderPedidos from 'src/components/Pedidos/HeaderPedidos/TheHeaderPedidos.vue'
import TabelaPedidos from 'src/components/Pedidos/TabelaPedidos/TabelaPedidos.vue'
import ModalPedido from 'src/components/Pedidos/ModalPedido/ModalPedido.vue'
import useModal from 'src/composables/useModal'

const { openModal, modalVisualizacaoPedidoIsOpen, position } = useModal()
</script>

<style lang="sass">

body
  --top-size-cardapio: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.cardapio-page-container
  margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))
    font-weight: 300 !important
  .subtitulo
    color: rgb(var(--neutral-75))
    font-weight: 300 !important
</style>
