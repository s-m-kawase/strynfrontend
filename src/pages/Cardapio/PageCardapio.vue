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
            @openModal="openModal"
            @categoriaSelecionada="handleCategoria"
            :options="options"
          ></the-header-cardapio>
          <div class="bg-neutral-10 p-24" v-if="categoriaSelecionada">
            <div class="flex mb-20">
              <div class="title">
                <h3 class="text-title-4 font-light text-neutral-100">
                  {{ categoriaSelecionada }}
                </h3>
              </div>
            </div>
            <TabelaCardapio />
          </div>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>

  <ModalCardapio
    ref="modal"
    :position="position"
    v-model="modalCardapioIsOpen"
  />
  <ModalCategoria
    ref="modal"
    :position="position"
    v-model="modalCategoriaIsOpen"
  />

  <ModalComplemento
    ref="modal"
    :position="position"
    v-model="modalComplementoIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderCardapio from 'src/components/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import ModalCardapio from 'src/components/Cardapio/ModalCardapio/ModalCardapio.vue'
import ModalCategoria from 'src/components/Cardapio/ModalCategoria/ModalCategoria.vue'
import ModalComplemento from 'src/components/Cardapio/ModalComplemento/ModalComplemento.vue'
import TabelaCardapio from 'src/components/Cardapio/TabelaCardapio/TabelaCardapio.vue'

const { getProdutos, getCategorias, handleCategoria, setCategoriaSelecionada } =
  useCardapioStore()

const {
  pratos,
  isLoading,
  categorias,
  pratosPorCategoria,
  categoriaSelecionada,
} = storeToRefs(useCardapioStore())

const modalCardapioIsOpen = ref(false)
const modalCategoriaIsOpen = ref(false)
const modalComplementoIsOpen = ref(true)
const position = ref('right')
const situationModal = ref('')
const visible = ref(true)
const options = ref([])

const nomeCategoria = ref('')

const openModal = (pos, situation) => {
  position.value = pos
  if (situation === 'novo-item') {
    modalCardapioIsOpen.value = true
  } else if (situation === 'nova-categoria') {
    modalCategoriaIsOpen.value = true
  } else if (situation === 'novo-complemento') {
    modalComplementoIsOpen.value = true
  }
  situationModal.value = situation
}

const setInitialValues = () => {
  options.value = categorias.value
}

watch(
  () => options.value,
  (options) => {
    // nomeCategoria.value = options[0].nome
  }
)

onMounted(async () => {
  await getProdutos()
  await getCategorias()
  setCategoriaSelecionada()
  setInitialValues()
})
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
