import { defineStore, storeToRefs } from 'pinia'
import { ref, computed, watch } from 'vue'
import { api } from 'src/boot/axios'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { NotifyError, NotifySucess } from 'src/boot/Notify'
import { Cookies } from 'quasar'
export const usePedidosClientesStore = defineStore(
  'pedidosClientesStore',
  () => {
    const { URLS } = api.defaults
    const pedidosCliente = ref([])
    const singlePedidoCliente = ref(null)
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

    function saveCookie(idPedido) {
      Cookies.set('idPedido', idPedido, {
        expires: 1,
      })
    }

    /**
     * @summary Busca todos os pedidos do cliente
     */

    async function getPedidosCliente() {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}?page_size=999/?loading`)
        console.log(data)
        setPedidosCliente(data.results)
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    /**
     * @summary Busca um pedido do cliente
     * @param {*} id
     */
    async function getSinglePedidoCliente(id) {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}${id}`)
        setSinglePedidoCliente(data)
      } catch (err) {
        NotifyError('Erro ao carregar pedido.', err)
        return err
      } finally {
        isLoading.value = false
      }
    }

    /**
     * @summary Busca o pedido atual do cliente
     * @param {*} id
     * @returns
     */
    async function getPedidoAtual(id) {
      console.log('getPedidoAtual', id)
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}${id}/`)
        setPedidoAtual(data)
      } catch (err) {
        NotifyError('Erro ao carregar pedido.', err)
        idPedido.value = null
        return err
      } finally {
        isLoading.value = false
      }
    }

    /**
     * @summary Cria um novo pedido
     */

    async function novoPedido() {
      console.log(restaurante.value?.id)
      try {
        isLoading.value = true
       const clienteLogado = { cliente: cliente.value?.id }
       const cliente_nao_identificado = { cliente: crypto.randomUUID() }
       const { data } = await api.post(URLS.pedidos, {
         restaurante: restaurante.value?.id,
         ...(clienteLogado.cliente ? clienteLogado : cliente_nao_identificado),
         // [cliente ? 'cliente' : 'cliente_nao_identificado']: isLogged ? cliente.id : crypto.randomUUID(),
         status_pedido: 'Sacola',
       })
        if (data) {
          idPedido.value = data.id
          saveCookie(idPedido.value)
        }
      } catch (err) {
        NotifyError('Erro ao criar pedido.', err)
        console.log(err)
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function editarMesaPedido(id, mesa) {
      try {
        isLoading.value = true
        const { data } = await api.patch(`${URLS.pedidos}${id}/`, {
          numero_mesa: mesa,
        })
        if (data) {
          getPedidoAtual(id)
        }
      } catch (err) {
        NotifyError('Erro ao alterar mesa.', err)
        console.log(err)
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
      if (value.status_pedido === 'Sacola') {
        pedidoAtual.value = value
        idPedido.value = value.id
        Cookies.get('idPedido') !== idPedido.value && saveCookie(idPedido.value)
      } else {
        pedidoAtual.value = null
        idPedido.value = null
        Cookies.remove('idPedido')
      }
    }

    /**
     * @summary Separar os pedidos por mês
     */

    const pedidosPorMes = computed(() => {
      if (!pedidosCliente.value) return
      const pedidosSemSacola = pedidosCliente.value.filter(
        (pedido) => pedido.status_pedido !== 'Sacola'
      )

      const pedidosPorMes = {}
      // Iterar sobre os pedidos
      pedidosSemSacola.forEach((pedido) => {
        const dataCriacao = new Date(pedido.data_criacao)
        const mes = dataCriacao.getMonth()

        // Verificar se o mês já existe no objeto pedidosPorMes
        if (!pedidosPorMes[mes]) {
          pedidosPorMes[mes] = []
        }

        // Adicionar o pedido ao array correspondente ao mês
        pedidosPorMes[mes].push(pedido)
      })

      return pedidosPorMes
    })

    async function reembolsarPedido(id) {
      try {
        isLoading.value = true
        const { data } = await api.get(
          `${URLS.pedidos}${id}/solicitar_reembolso/`
        )
        if (data) {
          await getPedidoAtual(id)
          await getPedidosCliente()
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
          getPedidoAtual(id)
        }
      } catch (err) {
        NotifyError('Erro ao alterar status.', err)
        console.log(err)
      } finally {
        isLoading.value = false
      }
    }

    return {
      getPedidosCliente,
      getPedidoAtual,
      getSinglePedidoCliente,
      novoPedido,
      isLoading,
      pedidosCliente,
      pedidosPorMes,
      singlePedidoCliente,
      idPedido,
      pedidoAtual,
      editarMesaPedido,
      alterarStatusPedido,
    }
  }
)
