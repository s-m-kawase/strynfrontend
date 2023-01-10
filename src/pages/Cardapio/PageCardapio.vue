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
          <the-header-cardapio @openModal="openModal"></the-header-cardapio>
          <div class="bg-neutral-10 p-24">
            <CardapioItensTabela />
          </div>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>

  <CardapioModal
    ref="modal"
    :position="position"
    v-model="dialog"
  ></CardapioModal>
</template>

<script setup>
import { ref } from 'vue'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderCardapio from 'src/components/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import CardapioModal from 'src/components/Cardapio/CardapioModal.vue'
import CardapioItensTabela from 'src/components/Cardapio/Detalhes/CardapioItensTabela.vue'

const dialog = ref(false)
const position = ref('right')

const situationModal = ref()

function openModal(pos, situation) {
  console.log(situation)
  position.value = pos
  dialog.value = true
  situationModal.value = situation
}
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
