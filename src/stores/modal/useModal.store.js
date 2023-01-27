import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'

const { URLS } = api.defaults

export const useModalStore = defineStore('modalStore', () => {
  const modalProdutoCreateIsOpen = ref(false)
  const modalProdutoEditIsOpen = ref(false)
  const modalCategoriaCreateIsOpen = ref(false)
  const modalComplementoCreateIsOpen = ref(false)
  const modalViewPedidosIsOpen = ref(false)
  const modalViewFinancaIsOpen = ref(false)
  const position = ref('right')
  const situationModal = ref('')

  const { getItemProduto, itemProduto } = useCardapioStore()



  const openProdutoCreateModal = () => {
    modalProdutoCreateIsOpen.value = true
  }
  const openProdutoEditModal = async (id) => {

    await getItemProduto(id)
    modalProdutoEditIsOpen.value = true

  }

  const openCategoriaCreateModal = () => {
    modalCategoriaCreateIsOpen.value = true
  }


  const openComplementoCreateModal = () => {
    modalComplementoCreateIsOpen.value = true
  }

  return {
    position,
    modalProdutoCreateIsOpen,
    modalProdutoEditIsOpen,
    modalCategoriaCreateIsOpen,
    modalComplementoCreateIsOpen,
    modalViewPedidosIsOpen,
    modalViewFinancaIsOpen,
    openProdutoCreateModal,
    openProdutoEditModal,
    openCategoriaCreateModal,
    openComplementoCreateModal
  }

})
