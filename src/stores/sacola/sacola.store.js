import { api } from 'src/boot/axios'
import { ref, computed } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults
  const sacola = ref([])
  const isLoading = ref(false)
  const { idPedido } = storeToRefs(usePedidosClientesStore())
  const { novoPedido, novoItemPedido, getPedidoAtual, editarItemPedido } =
    usePedidosClientesStore()

  /**
   * @description checa se tem itens na sacola
   */

  const temItensNaSacola = computed(() => {
    if (sacola.value.length > 0) {
      return true
    }
    return false
  })

  const retrieveFromLocalStorage = () => {
    const sacolaArr = localStorage.getItem('sacola')
    console.log(sacolaArr, 'sacolaArr')
    if (sacolaArr) {
      sacola.value = JSON.parse(sacolaArr)
      console.log(sacola.value, 'sacola')
    }
  }

  /**
   * @description adiciona item na sacola e checa se já existe o item na sacola
   * @description se tiver o item na sacola, soma a quantidade
   * @param {Object} produto
   */

  const setSacola = async (produto, quantidadProduto, listaComplementos) => {
    const existingItem = sacola.value.find((item) => item.id === produto.id)
    if (existingItem) {
      existingItem.quantity += produto.quantity
      await editarItemPedido(produto)
      await getPedidoAtual(idPedido.value)
    } else {
      const isFirstItem = sacola.value.length === 0

      if (idPedido.value === null) {
        console.log(idPedido.value, 'idPedido.value')
        await novoPedido()
      }
      await novoItemPedido(produto, quantidadProduto, listaComplementos)
      await getPedidoAtual(idPedido.value)
    }
  }

  return {
    sacola,
    setSacola,
    // itemSacola,
    temItensNaSacola,

    retrieveFromLocalStorage,
  }
})
