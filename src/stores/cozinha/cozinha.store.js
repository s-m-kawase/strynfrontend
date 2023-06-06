import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { NotifyError } from 'boot/Notify'

export const useCozinhaStore = defineStore('CozinhaStore', () => {
  const { URLS } = api.defaults

  const { getPedidosCliente } = usePedidosClientesStore()
  const { pedidosCliente, idPedido } = storeToRefs(usePedidosClientesStore())
  const isLoading = ref(false)

  const statusPedido = ref('')

  async function atualizarStatusPedido(id, status) {
    isLoading.value = true
    try {
      await api.put(`${URLS.pedidos}${id}/`, {
        status_pedido: status,
      })
      await getPedidosCliente()
    } catch (error) {
      console.log(error)
      NotifyError('Erro ao atualizar status do pedido.', error)
    } finally {
      isLoading.value = false
    }
  }

  return {
    pedidosCliente,
    statusPedido,
    atualizarStatusPedido,
  }
})
