import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { NotifyError } from 'boot/Notify'
import {useRestauranteStore} from 'stores/restaurante/restaurante.store.js'

export const useCozinhaStore = defineStore('CozinhaStore', () => {
  const { URLS } = api.defaults

  const loading = ref({
    inicial:false,
    pedidosCozinha:false,
  })
  const pedidosCozinha = ref(null)
  const statusPedido = ref('')
  const {restaurante} = storeToRefs(useRestauranteStore())



  async function reembolsarPedido(id, statusAnterior) {
    try {
      const url = statusAnterior === 'Pagamento no PIX' ? `${URLS.pedidos}${id}/reembolso_asaas/` : `${URLS.pedidos}${id}/solicitar_reembolso/`
      const { data } = await api.get(
        url
      )
      if (data) {
        getPedidosCozinha()
      }
    } catch (err) {
      NotifyError('Erro ao reembolsar pedido.', err)
      console.log(err)
    } 
  }

  async function alterarStatusPedido(id, status, statusAnterior) {
    try {
      const { data } = await api.patch(`${URLS.pedidos}${id}/`, {
        status_pedido: status,
      })
      if (data) {
        console.log({data})
        if (status === 'Cancelado') {
          await reembolsarPedido(id, statusAnterior)
          return
        }
        getPedidosCozinha()
      }
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
    } 
  }

  async function getPedidosCozinha() {
    try {
      const { data } = await api.get(
        `${URLS.pedidos}?restaurante=${restaurante.value.id}&page_size=999&cozinha=True`
      )
      setPedidosCozinha(data.results);
    } catch (err) {
      console.log(err);
      return err;
    } 
  }
  


  async function alterarStatusItemPedido(id, status) {
    try {
      const { data } = await api.put(`${URLS.item_pedido}${id}/`, {
        item_pronto: !status
      })
      return data
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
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
    alterarStatusItemPedido,
    loading
  }
})
