import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const usePedidosStore = defineStore('pedidosStore', () => {
  const pedidos = ref([])
  const isLoading = ref(false)

  async function getPedidos() {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.pedidos)
      console.log(data.results)
      setPedidos(data.results)
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }
  getPedidos()

  function setPedidos(value) {
    pedidos.value = value
  }

  return {
    getPedidos,
    isLoading,
    pedidos,
  }
})
