import { ref } from 'vue'

export default function useModal() {
  const modalCardapioIsOpen = ref(false)
  const modalCategoriaIsOpen = ref(false)
  const modalComplementoIsOpen = ref(false)
  const modalVisualizacaoPedidoIsOpen = ref(false)
  const modalVisualizacaoFinancaIsOpen = ref(false)
  const position = ref('right')
  const situationModal = ref('')

  const openModal = (pos, situation) => {

    position.value = pos
    if (situation === 'novo-item') {
      modalCardapioIsOpen.value = true
    } else if (situation === 'nova-categoria') {
      modalCategoriaIsOpen.value = true
    } else if (situation === 'novo-complemento') {
      modalComplementoIsOpen.value = true
    } else if (situation === 'visualizar-pedido') {
      modalVisualizacaoPedidoIsOpen.value = true

    }
    else if (situation === 'visualizar-financa') {
      modalVisualizacaoFinancaIsOpen.value = true

    }
    situationModal.value = situation
  }

  return {
    openModal,
    modalCardapioIsOpen,
    modalCategoriaIsOpen,
    modalComplementoIsOpen,
    modalVisualizacaoPedidoIsOpen,
    modalVisualizacaoFinancaIsOpen,
    situationModal,
    position
  }

}
