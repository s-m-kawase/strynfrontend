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

  async function reembolsarPedido(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(
        `${URLS.pedidos}${id}/solicitar_reembolso/`
      )
      if (data) {
        getPedidosCliente()
      }
    } catch (err) {
      NotifyError('Erro ao reembolsar pedido.', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  async function alterarStatusPedido(id, status) {
    try {
      isLoading.value = true
      const { data } = await api.patch(`${URLS.pedidos}${id}/`, {
        status_pedido: status,
      })
      if (data) {
        if (status === 'Cancelado') {
          await reembolsarPedido(id)
          return
        }
        getPedidosCliente()
      }
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  return {
    pedidosCliente,
    statusPedido,
    alterarStatusPedido,
  }
})
