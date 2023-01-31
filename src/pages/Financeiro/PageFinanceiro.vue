<template>
  <q-layout view="hHh Lpr fFf" class="layout-cardapio">
    <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
    <BaseHeader></BaseHeader>
    <q-page-container
      class="financeiro-page-container"
      style="padding-top: var(--top-size-cardapio)"
    >
      <div class="main-container">
        <div class="border border-neutral-30 rounded-md overflow-hidden">
          <the-header-financeiro />
          <div class="bg-white border-t border-neutral-30 p-24">
            <VisaoGeralFinanceiro />
          </div>
          <div class="bg-white border-t border-neutral-30 pt-28 pb-24 px-24">
            <LancamentosPeriodoFinanceiro />
            <div class="mt-16" v-if="temRepasse">
              <TabelaFinanceiro />
            </div>
          </div>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>
  <ModalFinanceiro
    ref="modal"
    :position="position"
    v-model="modalFinancaViewIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch, provide } from 'vue'
import { storeToRefs } from 'pinia'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderFinanceiro from 'src/layouts/Financeiro/HeaderFinanceiro/TheHeaderFinanceiro.vue'
import VisaoGeralFinanceiro from 'src/layouts/Financeiro/VisaoGeralFinanceiro/VisaoGeralFinanceiro.vue'
import LancamentosPeriodoFinanceiro from 'src/layouts/Financeiro/LancamentosPeriodoFinanceiro/LancamentosPeriodoFinanceiro.vue'
import TabelaFinanceiro from 'src/layouts/Financeiro/TabelaFinanceiro/TabelaFinanceiro.vue'
import ModalFinanceiro from 'src/layouts/Financeiro/ModalFinanceiro/ModalFinanceiro.vue'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { useFinanceiroStore } from 'src/stores/financeiro/financeiro.store'

const { openFinancaViewModal } = useModalStore()

const { position, modalFinancaViewIsOpen } = storeToRefs(useModalStore())
const { temRepasse } = storeToRefs(useFinanceiroStore())

provide('openFinancaViewModal', openFinancaViewModal)
provide('temRepasse', temRepasse)
</script>

<style lang="sass">

body
  --top-size-cardapio: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.financeiro-page-container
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
