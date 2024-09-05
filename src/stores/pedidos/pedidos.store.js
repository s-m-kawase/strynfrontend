import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { NotifyError, NotifySucess } from 'src/boot/Notify'

export const usePedidosStore = defineStore('pedidosStore', () => {
  const { URLS } = api.defaults
  const pedidos = ref([])
  const dataInicial = ref('')
  const dataFinal = ref('')
  const statusPedido = ref('')
  const count_pedidos = ref(0)
  const loading = ref({
    inicial: false,
    pedidos: false,
  })
  const pedidosFilter = ref({
    status_pedido: '',
    search: '',
    data_inicial: '',
    data_final: '',
  })

  const optionsStatusPedido = ref([
    { value: 'Sacola', label: 'Sacola' },
    { value: 'Aguardando Pagamento Mesa', label: 'Aguardando Pagamento Mesa' },
    { value: 'Pago', label: 'Pago' },
    { value: 'Aguardando Preparo', label: 'Aguardando Preparo' },
    { value: 'Em preparo', label: 'Em Preparo' },
    { value: 'Cancelado', label: 'Cancelado' },
    { value: 'Com erro', label: 'Com erro' },
  ])

  function setfilters() {
    const filter = pedidosFilter.value
    dataInicial.value = filter.data_inicial
    dataFinal.value = filter.data_final
    statusPedido.value = filter.status_pedido
  }

  async function getPedidos(idRestaurante) {
    console.log(idRestaurante)
    const filter = pedidosFilter.value
    dataInicial.value = filter.data_inicial
    dataFinal.value = filter.data_final
    try {
      const { data } = await api.get(
        `${URLS.pedidos}?restaurante=${idRestaurante}&search=${
          filter.search || ''
        }&status_pedido=${filter.status_pedido || ''}&data_inicial=${
          filter.data_inicial
        }&data_final=${filter.data_final}`
      )

      setPedidos(data.results)
      count_pedidos.value = data.count
    } catch (err) {
      return err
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
    loading,
    pedidos,
    pedidosFilter,
    statusPedido,
    setPedidos,
    optionsStatusPedido,
    clearFilterPedidos,
    dataInicial,
    dataFinal,
    count_pedidos,
    setfilters,
  }
})
