import { api } from 'src/boot/axios'
import { ref, computed } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults

  const isLoading = ref(false)
  const { idPedido } = storeToRefs(usePedidosClientesStore())
  const { novoPedido, novoItemPedido, getPedidoAtual, editarItemPedido } =
    usePedidosClientesStore()
  const sacola = ref([])

  /**
   * @description adiciona item na sacola e checa se já existe o item na sacola
   * @description se tiver o item na sacola, soma a quantidade
   * @param {Object} produto
   */

  const setSacola = async (produto, quantidadProduto, listaComplementos) => {
    // const existingItem = sacola.value.find((item) => item.id === produto.id)
    // if (existingItem) {
    //   existingItem.quantity += produto.quantity
    //   await editarItemPedido(produto)
    //   await getPedidoAtual(idPedido.value)
    // } else {
    //   const isFirstItem = sacola.value.length === 0
    if (!idPedido?.value) {
      await novoPedido()
    }
    await novoItemPedido(produto, quantidadProduto, listaComplementos)
    await getPedidoAtual(idPedido.value)
    listaComplementos = []

  }

  return {
    sacola,
    setSacola,
  }
})
