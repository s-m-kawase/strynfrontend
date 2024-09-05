import { defineStore, storeToRefs } from 'pinia'
import { ref, computed, watch } from 'vue'
import { api } from 'src/boot/axios'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'
import { useAuthStore } from 'stores/auth.store'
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
    const hashCliente = ref(null)
    const pedidoAtual = ref(null)
    const itemPedido = ref({
      itens: null,
      quantidade: null,
      pedido: null,
      preco: null,
    })

    const { usuarioLogado } = storeToRefs(useUsuarioStore())
    const { restaurante } = storeToRefs(useRestauranteStore())
    const { idRestaurante } = storeToRefs(useHomeClienteStore())
    const {user} = storeToRefs(useAuthStore())


    function saveCookie(key, value) {
      Cookies.set(key, value, {
        expires: 1,
      })
    }

    /**
     * @summary Busca todos os pedidos do cliente
     */

    async function getPedidosCliente() {
      console.log('user =>', usuarioLogado.value);
      console.log('hash =>', hashCliente.value);
      try {
        isLoading.value = true
        const { data } = await api.get(
          `${URLS.pedidos}${
            hashCliente.value && usuarioLogado.value
              ? `?hash_pedido=${hashCliente.value}&page_size=999&loading&tela_cli=True`
              : `?page_size=999&cliente=${usuarioLogado.value.cliente.id}&hash_pedido=${hashCliente.value}&loading&tela_cli=True`
          }`
        )

        setPedidosCliente(data.results)
        console.log(data)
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
        const { data } = await api.get(
          `${URLS.pedidos}${
            hashCliente.value ? `${id}/?hash_pedido=${hashCliente.value}` : `${id}`
          }`
        )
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
      try {
        isLoading.value = true
        const { data } = await api.get(
          `${URLS.pedidos}${
            hashCliente.value && !user.access  ? `${id}/?hash_pedido=${hashCliente.value}` : `${id}`
          }`
        )
        setPedidoAtual(data)
      } catch (err) {
        NotifyError('Erro ao carregar pedido.', err)
        Cookies.remove('id_pedido')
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
      try {

        isLoading.value = true
        const cliente_nao_identificado = { cliente: crypto.randomUUID() }
        if (!Object.values(usuarioLogado.value).length  && !hashCliente.value) {
          saveCookie(
            'cliente_nao_identificado',
            cliente_nao_identificado.cliente
          )
          hashCliente.value = cliente_nao_identificado.cliente
        }
        const { data } = await api.post(URLS.pedidos, {
          restaurante: idRestaurante.value,
          cliente: usuarioLogado.value?.cliente?.id,
          status_pedido: 'Sacola',
          cliente_identificado: !!usuarioLogado.value?.cliente?.id,
          hash_cliente: !usuarioLogado.value?.cliente?.id ? hashCliente.value : null,
        })
        if (data) {
          idPedido.value = data.id
          saveCookie('id_pedido', idPedido.value)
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
        Cookies.get('id_pedido') !== idPedido.value &&
          saveCookie('id_pedido', idPedido.value)
        Cookies.get('cliente_nao_identificado') !== value.hash_cliente &&
          saveCookie('cliente_nao_identificado', value.hash_cliente)
        return
      }
      pedidoAtual.value = null
      idPedido.value = null
      Cookies.remove('id_pedido')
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
        const { data } = await api.patch(
          `${URLS.pedidos}${
            hashCliente.value ? `${id}/?hash_pedido=${hashCliente.value}` : `${id}`
          }`,
          {
            status_pedido: status,
          }
        )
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
      hashCliente,
    }
  }
)
