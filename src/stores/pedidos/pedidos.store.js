import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { NotifyError, NotifySucess } from 'src/boot/Notify'

export const usePedidosStore = defineStore('pedidosStore', () => {
  const { URLS } = api.defaults
  const pedidos = ref([])
  const dataInicial = ref('')
  const dataFinal = ref('')
  const isLoading = ref(false)
  const pedidosFilter = ref({
    status_pedido: '',
    search: '',
    data_inicial: '',
    data_final: '',
  })

  const optionsStatusPedido = ref([
    { value: 'Solicitado', label: 'Solicitado' },
    { value: 'Entregue', label: 'Entregue' },
    { value: 'Concluído', label: 'Concluído' },
    { value: 'Cancelado', label: 'Cancelado' },
  ])

  async function getPedidos() {
    const filter = pedidosFilter.value
    dataInicial.value = filter.data_inicial
    dataFinal.value = filter.data_final
    try {
      isLoading.value = true
      const { data } = await api.get(
        `${URLS.pedidos}?search=${filter.search || ''}&status_pedido=${
          filter.status_pedido || ''
        }&data_inicial=${filter.data_inicial}&data_final=${filter.data_final}`
      )

      setPedidos(data.results)
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

  function setPedidos(value) {
    pedidos.value = value
  }

  function clearFilterPedidos() {
    pedidosFilter.value = {
      status_pedido: '',
      search: '',
      data_inicial: '',
      data_final: '',
    }
  }

  return {
    getPedidos,
    isLoading,
    pedidos,
    pedidosFilter,
    optionsStatusPedido,
    clearFilterPedidos,
    dataInicial,
    dataFinal,
  }
})
