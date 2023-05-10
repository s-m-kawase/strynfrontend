import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

export const useGestorPedidosStore = defineStore('gestorPedidosStore', () => {
  const { URLS } = api.defaults
  const pedidos = ref([])
  const isLoading = ref(false)

  async function getPedidos() {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.pedidos)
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

  return {
    getPedidos,
    isLoading,
    pedidos,
  }
})
