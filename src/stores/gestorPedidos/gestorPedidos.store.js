import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { format } from 'date-fns'
import { NotifyError, NotifySucess } from 'boot/Notify'

import {useRestauranteStore} from 'stores/restaurante/restaurante.store.js'
import emitter from 'boot/emitter'


export const useGestorPedidosStore = defineStore('gestorPedidosStore', () => {
  const { URLS } = api.defaults
  const pedidos = ref([])
  const pedidoDetalhe = ref(null)

  const loading = ref({
    inicial:false,
    pedidos: false,
  })

  const {restaurante} = storeToRefs(useRestauranteStore())

  const activeId = ref(null)

  async function getPedidos() {
    try {
      const { data } = await api.get(`${URLS.pedidos}?restaurante=${restaurante.value.id}&page_size=999&gestor=True`)
      setPedidos(data.results)
    } catch (err) {
      return err
    } 
  }

  const getDetalhesPedidos = async (id) => {
    if (id) {
      pedidoDetalhe.value = pedidos.value.find((pedido) => pedido.id === id)
    }
  }

  function setPedidos(value) {
    const dataAtual = new Date()
    const dataFormatada = format(dataAtual, 'dd-MM-yy')
    pedidos.value = value.filter((pedido) => {
      const dataPedido = new Date(pedido.data_criacao)
      const dataFormatadaPedido = format(dataPedido, 'dd-MM-yy')
      return (
        pedido.status_pedido !== 'Sacola' &&
        dataFormatadaPedido === dataFormatada
      )
    })

    if (activeId.value) {
      getDetalhesPedidos(activeId.value)
    }
  }

  function setDetalhePedido(value) {
    pedidoDetalhe.value = value
  }

  async function reembolsarPedido(id, statusAnterior) {
    try {
      const url = statusAnterior === 'Pagamento no PIX' ? `${URLS.pedidos}${id}/reembolso_asaas/` : `${URLS.pedidos}${id}/solicitar_reembolso/`
 
      const { data } = await api.get(
       url
      )
      if (data) {
        getPedidos()
      }
    } catch (err) {
      NotifyError('Erro ao reembolsar pedido.', err)
      console.log(err)
    } 
  }

  async function alterarStatusPedido(id, status, horario_atualizacao, statusAnterior) {
    try {
      const { data } = await api.patch(`${URLS.pedidos}${id}/`, {
        status_pedido: status,
        hora_status_aguardando_preparo: status === 'Em preparo' ? horario_atualizacao : null
      })
      console.log('aqui', data)
      if (data) {
        if (status === 'Cancelado') {
          await reembolsarPedido(id, statusAnterior)
          getPedidos()
          return
        }
       
        getPedidos()
      }
    } catch (err) {
      NotifyError('Erro ao alterar status.', err)
      console.log(err)
    } 
  }

  return {
    getPedidos,
    getDetalhesPedidos,
    loading,
    pedidos,
    pedidoDetalhe,
    alterarStatusPedido,
    activeId,

  }
})
