import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { NotifyError } from 'boot/Notify'
import {useRestauranteStore} from 'stores/restaurante/restaurante.store.js'

export const useCozinhaStore = defineStore('CozinhaStore', () => {
  const { URLS } = api.defaults

  const isLoading = ref(false)
  const pedidosCozinha = ref(null)

  const statusPedido = ref('')

  const {restaurante} = storeToRefs(useRestauranteStore())

  async function reembolsarPedido(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(
        `${URLS.pedidos}${id}/solicitar_reembolso/`
      )
      if (data) {
        getPedidosCozinha()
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
        getPedidosCozinha()
      }
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  async function getPedidosCozinha() {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.pedidos}?restaurante=${restaurante.value.id}&page_size=999`)
      console.log(data)
      setPedidosCozinha(data.results)
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }


  async function alterarStatusItemPedido(id, status) {

    try {
      isLoading.value = true
      const { data } = await api.put(`${URLS.item_pedido}${id}/`, {
        item_pronto: !status
      })

      return data
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }

  }

  function setPedidosCozinha(value) {
    pedidosCozinha.value = value
  }

  return {
    pedidosCozinha,
    statusPedido,
    alterarStatusPedido,
    getPedidosCozinha,
    alterarStatusItemPedido
  }
})
