import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { useCategoriasStore } from 'stores/categorias/categorias.store'

export const useModalStore = defineStore('modalStore', () => {
  const { URLS } = api.defaults
  const modalProdutoCreateIsOpen = ref(false)
  const modalProdutoEditIsOpen = ref(false)
  const modalCategoriaCreateIsOpen = ref(false)
  const modalCategoriaEditIsOpen = ref(false)
  const modalComplementoCreateIsOpen = ref(false)
  const modalPedidoViewIsOpen = ref(false)
  const modalFinancaViewIsOpen = ref(false)
  const modalGrupoComplementoIsOpen = ref(false)
  const modalTempoPedidoIsOpen = ref(false)
  const modalCupomCreateIsOpen = ref(false)
  const modalCupomEditIsOpen = ref(false)
  const position = ref('right')


  const { getItemProduto, itemProduto } = useCardapioStore()

  const { getItemCategoria } = useCategoriasStore()

  const openProdutoCreateModal = () => {
    modalProdutoCreateIsOpen.value = true
  }
  const openProdutoEditModal = async (id) => {
    await getItemProduto(id)
    modalProdutoEditIsOpen.value = true
  }

  const openGrupoModalComplemento = async (id) => {
    await getItemProduto(id)
    modalGrupoComplementoIsOpen.value = true
  }

  const openCategoriaCreateModal = () => {
    modalCategoriaCreateIsOpen.value = true
  }

  const openTempoPedidoModal = () => {
    modalTempoPedidoIsOpen.value = true
  }

  const openCategoriaEditModal = async (id) => {
    await getItemCategoria(id)
    modalCategoriaEditIsOpen.value = true
  }

  const openComplementoCreateModal = () => {
    modalComplementoCreateIsOpen.value = true
  }

  const openPedidoViewModal = () => {
    modalPedidoViewIsOpen.value = true
  }

  const openFinancaViewModal = () => {
    modalFinancaViewIsOpen.value = true
  }

  const openCupomCreateModal = () => {
    modalCupomCreateIsOpen.value = true
  }

  const openCupomEditModal = () => {
    modalCupomEditIsOpen.value = true
  }

  return {
    position,
    modalProdutoCreateIsOpen,
    modalProdutoEditIsOpen,
    modalCategoriaCreateIsOpen,
    modalCategoriaEditIsOpen,
    modalComplementoCreateIsOpen,
    modalPedidoViewIsOpen,
    modalFinancaViewIsOpen,
    modalGrupoComplementoIsOpen,
    openProdutoCreateModal,
    openProdutoEditModal,
    openCategoriaCreateModal,
    openCategoriaEditModal,
    openComplementoCreateModal,
    openFinancaViewModal,
    openPedidoViewModal,
    openGrupoModalComplemento,
    openTempoPedidoModal,
    modalTempoPedidoIsOpen,
    modalCupomCreateIsOpen,
    openCupomCreateModal,
    modalCupomEditIsOpen,
    openCupomEditModal,
  }
})
