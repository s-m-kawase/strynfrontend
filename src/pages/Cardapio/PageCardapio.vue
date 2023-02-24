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
          <the-header-cardapio
            @categoriaSelecionada="handleCategoria"
            :options="options"
          ></the-header-cardapio>
          <section class="bg-neutral-10 p-24" v-if="categoriaSelecionada">
            <o-accordion
              class="rounded-[3px] overflow-hidden"
              expand-icon-toggle
              default-opened
            >
              <template v-slot:header>
                <q-item-section>
                  <div class="flex items-center justify-between">
                    <div class="title">
                      <h3
                        class="text-title-4 font-light text-neutral-100 capitalize"
                      >
                        {{ categoriaSelecionada.nome }}
                      </h3>
                    </div>
                    <div class="filtro">
                      <o-button-table
                        size="sm"
                        toggle-color="primary"
                        toggle-text-color="white"
                        text-color="neutral-60"
                        v-model="filtro"
                        @update:model-value="filtrarPorStatus"
                      >
                      </o-button-table>
                    </div>
                  </div>
                </q-item-section>
              </template>
              <div class="mt-16">
                <TabelaCardapio />
              </div>
            </o-accordion>
          </section>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>

  <ModalCardapioCreate
    ref="modal"
    :position="position"
    v-model="modalProdutoCreateIsOpen"
  />

  <ModalCardapioEdit
    ref="modal"
    :position="position"
    v-model="modalProdutoEditIsOpen"
  />

  <ModalCategoria
    ref="modal"
    :position="position"
    v-model="modalCategoriaCreateIsOpen"
  />

  <ModalComplemento
    ref="modal"
    :position="position"
    v-model="modalComplementoCreateIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch, provide, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

import { useModalStore } from 'src/stores/modal/useModal.store'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderCardapio from 'src/components/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import ModalCardapioCreate from 'src/components/Cardapio/ModalCardapioCreate/ModalCardapioCreate.vue'
import ModalCardapioEdit from 'src/components/Cardapio/ModalCardapioEdit/ModalCardapioEdit.vue'
import ModalCategoria from 'src/components/Cardapio/ModalCategoria/ModalCategoria.vue'
import ModalComplemento from 'src/components/Cardapio/ModalComplemento/ModalComplemento.vue'
import TabelaCardapio from 'src/components/Cardapio/TabelaCardapio/TabelaCardapio.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OAccordion from 'src/components/Accordion/OAccordion.vue'

onMounted(async () => {
  await getProdutos()
  await getCategorias()
  await getGrupoComplementos()
  setCategoriaSelecionada()
  setInitialValues()
})

const {
  openProdutoCreateModal,
  openProdutoEditModal,
  openCategoriaCreateModal,
  openComplementoCreateModal,
} = useModalStore()

const {
  getProdutos,
  getCategorias,
  handleCategoria,
  setCategoriaSelecionada,
  getGrupoComplementos,
  setProdutoEditado,
} = useCardapioStore()

const {
  produtos,
  isLoading,
  categorias,
  produtosPorCategoria,
  categoriaSelecionada,
  gruposComplementos,
} = storeToRefs(useCardapioStore())

const {
  position,
  modalProdutoCreateIsOpen,
  modalProdutoEditIsOpen,
  modalCategoriaCreateIsOpen,
  modalComplementoCreateIsOpen,
} = storeToRefs(useModalStore())

provide('openProdutoCreateModal', openProdutoCreateModal)
provide('openProdutoEditModal', openProdutoEditModal)
provide('openCategoriaCreateModal', openCategoriaCreateModal)
provide('openComplementoCreateModal', openComplementoCreateModal)
provide('setProdutoEditado', setProdutoEditado)

const visible = ref(true)
const options = ref([])

const filtro = ref(false)
const nomeCategoria = ref('')

const setInitialValues = () => {
  options.value = categorias.value
}

function filtrarPorStatus() {
  if (filtro.value === true) {
    produtosPorCategoria.value = produtosPorCategoria.value.sort(
      (a, b) => Number(b.status_venda) - Number(a.status_venda)
    )
  } else {
    produtosPorCategoria.value = produtosPorCategoria.value.sort(
      (a, b) => Number(a.status_venda) - Number(b.status_venda)
    )
  }
}

watch(
  () => options.value,
  (options) => {
    // nomeCategoria.value = options[0].nome
  }
)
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
