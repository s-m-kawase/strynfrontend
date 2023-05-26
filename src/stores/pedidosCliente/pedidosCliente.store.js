import { defineStore, storeToRefs } from 'pinia'
import { ref, computed } from 'vue'
import { api } from 'src/boot/axios'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { NotifyError, NotifySucess } from 'src/boot/Notify'

export const usePedidosClientesStore = defineStore(
  'pedidosClientesStore',
  () => {
    const { URLS } = api.defaults
    const pedidosCliente = ref([])
    const singlePedidoCliente = ref([])
    const isLoading = ref(false)
    const idPedido = ref(null)
    const pedidoAtual = ref(null)
    const itemPedido = ref({
      itens: null,
      quantidade: null,
      pedido: null,
      preco: null,
    })

    const { cliente } = storeToRefs(useUsuarioStore())
    const { restaurante } = storeToRefs(useRestauranteStore())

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

    async function getPedidoAtual(id) {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}${id}`)
        console.log(data)
        setPedidoAtual(data)
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function novoItemPedido(produto) {
      console.log(produto)
      try {
        isLoading.value = true
        const { data } = await api.post(URLS.item_pedido, {
          item: produto.id,
          quantidade: produto.quantity,
          pedido: idPedido.value,
          preco: produto.price_data.unit_amount,
        })
        console.log(data)
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function novoPedido() {
      try {
        isLoading.value = true
        const { data } = await api.post(URLS.pedidos, {
          restaurante: restaurante.value?.id,
          cliente: cliente.value?.id,
          status_pedido: 'Solicitado',
        })
        idPedido.value = data.id

        NotifySucess('Pedido criado.')
      } catch (err) {
        console.log(err)
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function editarItemPedido(produtoExistente) {
      try {
        isLoading.value = true
        const { data } = await api.patch(
          `${URLS.item_pedido}${produtoExistente.id}/`,
          {
            quantidade: produtoExistente.quantity,
          }
        )
        console.log(data, 'data-edição')
        NotifySucess('Pedido editado.')
      } catch (err) {
        console.log(err)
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

    function setPedidoAtual(value) {
      pedidoAtual.value = value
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
      getPedidoAtual,
      getSinglePedidoCliente,
      editarItemPedido,
      novoPedido,
      novoItemPedido,
      isLoading,
      pedidosCliente,
      pedidosPorMes,
      singlePedidoCliente,
      idPedido,
      pedidoAtual,
    }
  }
)
