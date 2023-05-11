import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

export const useGestorPedidosStore = defineStore('gestorPedidosStore', () => {
  const { URLS } = api.defaults
  const pedidos = ref([])
  const pedidoDetalhe = ref(null)
  const isLoading = ref(false)

  async function getPedidos() {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.pedidos)
      setPedidos(data.results)
      isLoading.value = false
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

  async function getDetalhesPedidos(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.pedidos}${id}?no_loading`)
      setDetalhePedido(data)
      isLoading.value = false
    } catch (err) {
      return err
    }
  }

  function setPedidos(value) {
    pedidos.value = value
  }

  function setDetalhePedido(value) {
    pedidoDetalhe.value = value
  }

  return {
    getPedidos,
    getDetalhesPedidos,
    isLoading,
    pedidos,
    pedidoDetalhe,
  }
})
