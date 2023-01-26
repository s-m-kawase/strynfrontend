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
          <section class="bg-neutral-10 p-24" v-if="categoriaSelecionada">
            <div class="flex mb-20">
              <div class="title">
                <h3 class="text-title-4 font-light text-neutral-100">
                  {{ categoriaSelecionada }}
                </h3>
              </div>
            </div>
            <TabelaCardapio @openModal="openModal" />
          </section>
        </div>
      </div>
      <router-view />
    </q-page-container>
  </q-layout>

  <ModalCardapio
    ref="modal"
    :position="position"
    v-model="modalCardapioIsOpen"
    @openModal="openModal"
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
import TheHeaderCardapio from 'src/layouts/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import ModalCardapio from 'src/layouts/Cardapio/ModalCardapio/ModalCardapio.vue'
import ModalCategoria from 'src/layouts/Cardapio/ModalCategoria/ModalCategoria.vue'
import ModalComplemento from 'src/layouts/Cardapio/ModalComplemento/ModalComplemento.vue'
import TabelaCardapio from 'src/layouts/Cardapio/TabelaCardapio/TabelaCardapio.vue'
import useModal from 'src/composables/useModal'

const {
  situationModal,
  openModal,
  modalCardapioIsOpen,
  modalCategoriaIsOpen,
  modalComplementoIsOpen,
  position,
} = useModal()

const { getProdutos, getCategorias, handleCategoria, setCategoriaSelecionada } =
  useCardapioStore()

const {
  produtos,
  isLoading,
  categorias,
  produtosPorCategoria,
  categoriaSelecionada,
} = storeToRefs(useCardapioStore())

const visible = ref(true)
const options = ref([])

const nomeCategoria = ref('')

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
