<template>
  <MenuMultiLevel :menu="menuList"></MenuMultiLevel>
  <BaseHeader></BaseHeader>
  <div class="cardapio-page-container pt-48">
    <div class="main-container">
      <div class="border border-neutral-30 rounded-md overflow-hidden">
        <the-header-cardapio
          @categoriaSelecionada="handleCategoria"
          @search="searchTerm"
          :options="options"
        ></the-header-cardapio>

        <template
          v-for="categoriaProduto in categoriaComProdutosFilter"
          :key="categoriaProduto.categoria.id"
        >
          <section
            class="bg-neutral-10"
            v-if="categoriaProduto.categoria.id && categoriaProduto.produtos"
          >
      
              <o-accordion
                class="rounded-[3px] overflow-hidden p-24 border-b border-neutral-30"
                expand-icon-toggle
                default-opened
                v-if="
                  categoriaProduto.produtos.length ||
                  categoriaSelecionada?.id !== 0
                "
              >
                <template v-slot:header>
                  <q-item-section>
                    <div class="flex items-center justify-between">
                      <div class="title">
                        <h3
                          class="text-title-4 font-light text-neutral-100 capitalize"
                        >
                          {{ categoriaProduto.categoria.nome }}
                        </h3>
                      </div>

                      <div class="filtro flex items-center">
                        <o-button-table
                          size="sm"
                          toggle-color="primary"
                          toggle-text-color="white"
                          text-color="neutral-60"
                          v-model="categoriaProduto.categoria.status"
                          @update:model-value="
                            setStatusCategoria(categoriaProduto.categoria)
                          "
                        >
                        </o-button-table>
                        <OButton size="sm" class="ml-16 !p-0">
                          <q-icon
                            size="2rem"
                            class="block"
                            name="svguse:/icons.svg#icon-dots"
                            color="black"
                          >
                          </q-icon>
                          <q-menu class="overflow-x-hidden" :auto-close="true">
                            <q-list class="select-none min-w-[100px]">
                              <q-item
                                tag="label"
                                @click="
                                  handleClickEditCategory(
                                    categoriaProduto.categoria.id
                                  )
                                "
                                active-class="primary"
                              >
                                <q-item-section
                                  avatar
                                  class="flex items-center flex-row"
                                >
                                  <p class="text-paragraph-2">Editar</p>
                                </q-item-section>
                              </q-item>

                              <q-item
                                tag="label"
                                @click="
                                  openModalConfirmation(
                                    categoriaProduto.categoria.id,
                                    categoriaProduto.categoria.nome
                                  )
                                "
                                active-class="text-orange"
                              >
                                <q-item-section
                                  avatar
                                  class="flex items-center flex-row"
                                >
                                  <p class="text-paragraph-2">Excluir</p>
                                </q-item-section>
                              </q-item>
                            </q-list>
                          </q-menu>
                        </OButton>
                      </div>
                    </div>
                  </q-item-section>
                </template>

                <div
                  class="mt-16"
                  v-if="
                    categoriaProduto.produtos.length ||
                    categoriaSelecionada?.id !== 0
                  "
                >
                  <TabelaCardapio
                    :produtos_categoria="categoriaProduto"
                    :categoria_com_produtos_filter="categoriaComProdutosFilter"
                  />
                </div>
              </o-accordion>
     
          </section>
        </template>
        <q-inner-loading :showing="isLoading" color="primary">
        </q-inner-loading>
      </div>
    </div>
    <router-view />
  </div>

  <ModalProdutoCreate
    ref="modal"
    :position="position"
    v-model="modalProdutoCreateIsOpen"
  />

  <ModalProdutoEdit
    ref="modal"
    :position="position"
    v-model="modalProdutoEditIsOpen"
  />

  <ModalGrupoComplemento
    ref="modal"
    :position="position"
    v-model="modalGrupoComplementoIsOpen"
  />

  <ModalCategoria
    ref="modal"
    :position="position"
    v-model="modalCategoriaCreateIsOpen"
  />

  <ModalCategoriaEdit
    ref="modal"
    :position="position"
    v-model="modalCategoriaEditIsOpen"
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
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import { useModalStore } from 'src/stores/modal/useModal.store'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import MenuMultiLevel from 'src/components/MenuMultiLevel/MenuMultiLevel.vue'
import menuList from 'src/utils/menuList.js'
import TheHeaderCardapio from 'src/components/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import ModalProdutoCreate from 'src/components/Cardapio/ModalProdutoCreate/ModalProdutoCreate.vue'
import ModalProdutoEdit from 'src/components/Cardapio/ModalProdutoEdit/ModalProdutoEdit.vue'
import ModalCategoria from 'src/components/Cardapio/ModalCategoria/ModalCategoria.vue'
import ModalCategoriaEdit from 'src/components/Cardapio/ModalCategoriaEdit/ModalCategoriaEdit.vue'
import ModalComplemento from 'src/components/Cardapio/ModalComplemento/ModalComplemento.vue'
import ModalGrupoComplemento from 'src/components/Cardapio/ModalGrupoComplemento/ModalGrupoComplemento.vue'
import ModalConfirm from 'components/Modal/ModalConfirm.vue'
import TabelaCardapio from 'src/components/Cardapio/TabelaCardapio/TabelaCardapio.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OAccordion from 'src/components/Accordion/OAccordion.vue'
import OButton from 'components/Button/OButton.vue'
import { useQuasar } from 'quasar'
import draggable from 'vuedraggable'

const $q = useQuasar()

const {
  changeStatusCategoria,
  removerCategoria,
  getCategorias,
  handleCategoria,
  setCategoriaSelecionada,
  editarCategoria,
} = useCategoriasStore()

const { categorias, categoriaSelecionada } = storeToRefs(useCategoriasStore())

const { isLoading, categoriaComProdutos } = storeToRefs(useCardapioStore())

const {
  openProdutoCreateModal,
  openProdutoEditModal,
  openCategoriaCreateModal,
  openComplementoCreateModal,
  openGrupoModalComplemento,
  openCategoriaEditModal,
} = useModalStore()

const { getProdutos, getGrupoComplementos, setProdutoEditado } =
  useCardapioStore()

const {
  position,
  modalProdutoCreateIsOpen,
  modalProdutoEditIsOpen,
  modalCategoriaCreateIsOpen,
  modalComplementoCreateIsOpen,
  modalGrupoComplementoIsOpen,
  modalCategoriaEditIsOpen,
} = storeToRefs(useModalStore())

provide('openProdutoCreateModal', openProdutoCreateModal)
provide('openProdutoEditModal', openProdutoEditModal)
provide('openCategoriaCreateModal', openCategoriaCreateModal)
provide('openComplementoCreateModal', openComplementoCreateModal)
provide('openGrupoModalComplemento', openGrupoModalComplemento)
provide('setProdutoEditado', setProdutoEditado)

const options = ref([])

const setInitialValues = () => {
  options.value = categorias.value
}

const termoBusca = ref('')

function searchTerm(val) {
  termoBusca.value = val
}

function setStatusCategoria({ id, status }) {
  changeStatusCategoria(id, status)
}

async function handleClickRemoveCategory(id) {
  await removerCategoria(id)
  await getCategorias()
  await getProdutos()
  await getGrupoComplementos()
  setInitialValues()
  setCategoriaSelecionada()
}

async function handleClickEditCategory(id) {
  await openCategoriaEditModal(id)
}

watch(
  () => categorias.value,
  (categorias) => {
    console.log(categorias)
    if (categorias.length > 0 && categorias[0].id === 0) {
      options.value = categorias
    }
  }
)

watch(
  () => options.value,
  (options) => {
    categoriaSelecionada.value = options[0]
  }
)

const categoriaComProdutosFilter = computed(() => {
  if (categoriaSelecionada.value && categoriaSelecionada.value.id !== 0) {
    return categoriaComProdutos.value.filter(
      (i) => i.categoria.id === categoriaSelecionada.value.id
    )
  }
  return categoriaComProdutos.value
})

function openModalConfirmation(id, nomeCategoria) {
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Remover Categoria',
      text: `Deseja remover a categoria ${nomeCategoria}?`,

      persistent: true,
    },
  })
    .onOk(async () => {
      handleClickRemoveCategory(id)
    })
    .onCancel(async () => {})
}

onMounted(async () => {
  await getCategorias()
  await getProdutos()
  await getGrupoComplementos()
  setInitialValues()
  setCategoriaSelecionada()
})
</script>

<style lang="sass" scoped>

body
  --top-size-cardapio: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.cardapio-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))
    font-weight: 300 !important
  .subtitulo
    color: rgb(var(--neutral-75))
    font-weight: 300 !important


.q-item
  align-items: center
</style>
