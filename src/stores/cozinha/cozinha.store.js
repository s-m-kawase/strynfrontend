import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

export const useCozinhaStore = defineStore('CozinhaStore', () => {
  const { URLS } = api.defaults

  const { pedidosCliente } = storeToRefs(usePedidosClientesStore())

  const statusPedido = ref('')

  return {
    pedidosCliente,
    statusPedido,
  }
})
