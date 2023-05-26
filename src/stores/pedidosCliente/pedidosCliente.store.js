import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from 'src/boot/axios'
import { ca } from 'date-fns/locale'

export const usePedidosClientesStore = defineStore(
  'pedidosClientesStore',
  () => {
    const { URLS } = api.defaults
    const pedidosCliente = ref([])
    const singlePedidoCliente = ref([])
    const isLoading = ref(false)

    async function getPedidosCliente() {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}`)
        setPedidosCliente(data.results)
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function getSinglePedidoCliente(id) {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}${id}`)
        console.log(data)
        setSinglePedidoCliente(data)
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    function setPedidosCliente(value) {
      pedidosCliente.value = value
    }

    function setSinglePedidoCliente(value) {
      singlePedidoCliente.value = value
    }

    const pedidosPorMes = computed(() => {
      if (!pedidosCliente.value) return
      const pedidosPorMes = {}
      // Iterar sobre os pedidos
      pedidosCliente.value.forEach((pedido) => {
        const dataCriacao = new Date(pedido.data_criacao)
        const mes = dataCriacao.getMonth() + 1 // +1 porque os meses são indexados a partir de zero

        // Verificar se o mês já existe no objeto pedidosPorMes
        if (!pedidosPorMes[mes]) {
          pedidosPorMes[mes] = []
        }

        // Adicionar o pedido ao array correspondente ao mês
        pedidosPorMes[mes].push(pedido)
      })

      return pedidosPorMes
    })

    return {
      getPedidosCliente,
      getSinglePedidoCliente,
      isLoading,
      pedidosCliente,
      pedidosPorMes,
      singlePedidoCliente,
    }
  }
)
