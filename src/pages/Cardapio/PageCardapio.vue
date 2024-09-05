<template>
  <BaseHeader></BaseHeader>
  <div class="cardapio-page-container pt-48">
    <div class="main-container">
      <div
        class="border border-neutral-30 rounded-md overflow-hidden"
        v-if="!loading.inicial"
      >
 
        <the-header-cardapio
          @categoriaSelecionada="handleCategoria"
          @cardapioSelecionado="handleSelectedCardapio"
          @search="searchTerm"
          :options="options"
          :cardapio-options="cardapioOpts"
        ></the-header-cardapio>

        <draggable
          tag="ul"
          v-model="draggableList"
          itemKey="cardapio"
          v-bind="dragOptions"
          :component-data="{
            tag: 'div',
            type: 'transition-group',
            name: !drag ? 'flip-list' : null,
            class: 'transition-div',
          }"
          handle=".handle"
          @end="(evt) => handleDraggableEnd(evt)"
        >
          <template #item="{ element: categoriaProduto }">
            <CategoriaProduto
              :categoriaProduto="categoriaProduto"
              :listaCategoriasProdutos="listaCategoriasProdutos"
              :data-id="categoriaProduto.categoria.categoria"
              v-model:status_categoria="
                categoriaProduto.categoria.categoria_read.status
              "
              @update:status_categoria="
                setStatusCategoria(categoriaProduto.categoria.categoria_read)
              "
              @open-modal-edit="handleClickEditCategory"
              @open-delete-modal="openModalConfirmation"
              @click:deletar="openModalDeleteProduct"
            />
          </template>
        </draggable>
      </div>

      <LottieCozinha v-else />
    </div>
    <router-view />
  </div>

  <ModalProdutoCreate
    ref="modal"
    :position="position"
    v-model="modalProdutoCreateIsOpen"
    @submit-new-item="handleSubmitNewItem"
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

  <ModalCategoriaCreate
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

  <ModalTempoPedido
    ref="modal"
    :position="position"
    v-model="modalTempoPedidoIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch, provide, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import { useModalStore } from 'src/stores/modal/useModal.store'
import BaseHeader from 'src/components/Header/BaseHeader.vue'
import TheHeaderCardapio from 'src/components/Cardapio/HeaderCardapio/TheHeaderCardapio.vue'
import CategoriaProduto from 'src/components/Cardapio/CategoriaProduto.vue'
import ModalProdutoCreate from 'src/components/ModaisVisaoAdm/ModalProdutoCreate.vue'
import ModalProdutoEdit from 'src/components/ModaisVisaoAdm/ModalProdutoEdit.vue'
import ModalCategoriaCreate from 'src/components/ModaisVisaoAdm/ModalCategoriaCreate.vue'
import ModalCategoriaEdit from 'src/components/ModaisVisaoAdm/ModalCategoriaEdit.vue'
import ModalComplemento from 'src/components/ModaisVisaoAdm/ModalComplemento.vue'
import ModalGrupoComplemento from 'src/components/ModaisVisaoAdm/ModalGrupoComplemento.vue'
import ModalConfirm from 'components/ModaisVisaoCliente/ModalConfirm.vue'
import { useQuasar } from 'quasar'
import draggable from 'vuedraggable'
import ModalTempoPedido from 'components/ModaisVisaoAdm/ModalTempoPedido.vue'
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'

const $q = useQuasar()

const draggableList = ref([])
const {
  changeStatusCategoria,
  removerCategoria,
  getCategorias,
  handleCategoria,
  setCategoriaSelecionada,
  editarCategoria,
  reorderCategory,
  sendActualOrderCategory,
} = useCategoriasStore()

const {
  categorias,
  categoriaSelecionada,
  primeiraOpcaoSelect
} = storeToRefs(useCategoriasStore())

const {
  loading,
  categoriaComProdutos,
  ultimoCardapio,
  cardapios
} = storeToRefs(useCardapioStore())

const {
  openProdutoCreateModal,
  openProdutoEditModal,
  openCategoriaCreateModal,
  openComplementoCreateModal,
  openGrupoModalComplemento,
  openCategoriaEditModal,
  openTempoPedidoModal,
} = useModalStore()

const {
  getProdutos,
  getGrupoComplementos,
  getCardapios,
  setProdutoEditado,
  removerProdutoCardapio,
  getCardapiosById,
  handleCardapio,
} = useCardapioStore()

const {
  position,
  modalProdutoCreateIsOpen,
  modalProdutoEditIsOpen,
  modalCategoriaCreateIsOpen,
  modalComplementoCreateIsOpen,
  modalGrupoComplementoIsOpen,
  modalCategoriaEditIsOpen,
  modalTempoPedidoIsOpen,
} = storeToRefs(useModalStore())

const options = ref([])
const cardapioOpts = ref([])
const termoBusca = ref('')

const setInitialValues = () => {
  options.value = categorias.value
}

async function getCardapiosBasedOnRestaurante() {
  const res = await getCardapios()
  cardapios.value = res.results
  cardapioOpts.value = cardapios.value
}

async function handleSelectedCardapio(cardapio) {
  console.log('dt', cardapio);
  handleCardapio()
  await getCardapiosById(cardapio.id)
  await getProdutos()
  await getCategorias(cardapio.id)

  console.log(categorias.value);
}

async function handleSubmitNewItem() {
  await getCardapios()
  await getCategorias(ultimoCardapio.value.id)
  await getProdutos()
}

function searchTerm(val) {
  termoBusca.value = val
}

function setStatusCategoria({ id, status }) {
  changeStatusCategoria(id, status)
}

async function handleClickRemoveCategory(id) {
  await removerCategoria(id)
  await getCardapios()
  await getCategorias(ultimoCardapio.value.id)
  await getProdutos()
}

async function handleClickEditCategory(id) {
  await openCategoriaEditModal(id)
}

function handleDraggableEnd(evt) {
  const data = {
    id_cardapio: 0,
    ids_categorias: [],
  }
  data.id_cardapio = ultimoCardapio.value.id
  data.ids_categorias = draggableList.value.map((i) => i.categoria.categoria)
  sendActualOrderCategory('ordem_categoria_cardapio/alterar_ordem/', data)
}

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

function openModalDeleteProduct(id, name){
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Remover Item',
      text: `Deseja remover o item ${name} do cardápio?`,
      persistent: true,
    },
  })
    .onOk(async () => {

      await removerProdutoCardapio(id)
      await getProdutos()
    })
    .onCancel(async () => {})
}

watch(
  () => categorias.value,
  (categorias) => {
    if (categorias.length > 0 && categorias[0].id === 0) {
      options.value = categorias
    }
  }
)

const listaCategoriasProdutos = computed(() => {
  if (categoriaSelecionada.value && categoriaSelecionada.value.id !== 0) {
    return categoriaComProdutos.value.filter(
      (i) => i.categoria.categoria_read.id === categoriaSelecionada.value.id
    )
  }
  return categoriaComProdutos.value
})



watch(
  () => listaCategoriasProdutos.value,
  (v) => {
    draggableList.value = v
  }
)


const dragOptions = computed(() => ({
  animation: 400,
  group: 'description',
  disabled: false,
  ghostClass: 'ghost',
}))
const drag = ref(false)

provide('openProdutoCreateModal', openProdutoCreateModal)
provide('openProdutoEditModal', openProdutoEditModal)
provide('openCategoriaCreateModal', openCategoriaCreateModal)
provide('openComplementoCreateModal', openComplementoCreateModal)
provide('openGrupoModalComplemento', openGrupoModalComplemento)
provide('setProdutoEditado', setProdutoEditado)
provide('openTempoPedidoModal', openTempoPedidoModal)

onMounted(async () => {
  loading.value.inicial = true
  await getCardapios()
  // filter by cardapio selecionado
  await getCategorias(ultimoCardapio.value?.id)
  // await getCategorias(ultimoCardapio.value?.id)
  await getProdutos()
  await getGrupoComplementos()
  await getCardapiosBasedOnRestaurante()
  setInitialValues()
  loading.value.inicial = false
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
