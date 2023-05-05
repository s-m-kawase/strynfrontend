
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
        <pre>{{listaCategoriasProdutos?.sort((a,b)=> a.categoria.ordem - b.categoria.ordem).map(i=> i.categoria.ordem)}}</pre>
         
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
            />
          </template>
        </draggable>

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
import CategoriaProduto from 'src/components/Cardapio/CategoriaProduto.vue'
import ModalProdutoCreate from 'src/components/Cardapio/ModalProdutoCreate/ModalProdutoCreate.vue'
import ModalProdutoEdit from 'src/components/Cardapio/ModalProdutoEdit/ModalProdutoEdit.vue'
import ModalCategoria from 'src/components/Cardapio/ModalCategoria/ModalCategoria.vue'
import ModalCategoriaEdit from 'src/components/Cardapio/ModalCategoriaEdit/ModalCategoriaEdit.vue'
import ModalComplemento from 'src/components/Cardapio/ModalComplemento/ModalComplemento.vue'
import ModalGrupoComplemento from 'src/components/Cardapio/ModalGrupoComplemento/ModalGrupoComplemento.vue'
import ModalConfirm from 'components/Modal/ModalConfirm.vue'
import TabelaCardapio from 'src/components/Cardapio/TabelaCardapio/TabelaCardapio.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import { api } from 'boot/axios'
import OButton from 'components/Button/OButton.vue'
import { useQuasar } from 'quasar'
import draggable from 'vuedraggable'

const $q = useQuasar()

const draggableList = ref([]);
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

const { categorias, categoriaSelecionada, primeiraOpcaoSelect } = storeToRefs(
  useCategoriasStore()
)

const { isLoading, categoriaComProdutos, ultimoCardapio } = storeToRefs(
  useCardapioStore()
)

const {
  openProdutoCreateModal,
  openProdutoEditModal,
  openCategoriaCreateModal,
  openComplementoCreateModal,
  openGrupoModalComplemento,
  openCategoriaEditModal,
} = useModalStore()

const { getProdutos, getGrupoComplementos, getCardapios, setProdutoEditado } =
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

const options = ref([])
const termoBusca = ref('')


const setInitialValues = () => {
  options.value = categorias.value
}

function searchTerm(val) {
  termoBusca.value = val
}

function setStatusCategoria({ id, status }) {
  changeStatusCategoria(id, status)
}

async function handleClickRemoveCategory(id) {
  await removerCategoria(id)
  await getCategorias(ultimoCardapio.value.id)
  await getProdutos()
  await getGrupoComplementos()
  setInitialValues()
  setCategoriaSelecionada()
}

async function handleClickEditCategory(id) {
  await openCategoriaEditModal(id)
}



function handleDraggableEnd(evt) {
  console.log(evt)

  const data = {
    id_cardapio: 0,
    ids_categorias: []
  }
console.log(draggableList.value)

  data.id_cardapio = ultimoCardapio.value.id;
  data.ids_categorias = draggableList.value.map(i => i.categoria.categoria)


  // // formData.append('id_cardapio', ultimoCardapio.value.id)
  sendActualOrderCategory('ordem_categoria_cardapio/alterar_ordem/',data);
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
 () =>  listaCategoriasProdutos.value,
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

onMounted(async () => {
  await getCardapios()
  await getCategorias(ultimoCardapio.value.id)
  await getProdutos()
  await getGrupoComplementos()
  setInitialValues()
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
