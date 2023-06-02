import { defineStore, storeToRefs } from 'pinia'
import { ref, computed, watch } from 'vue'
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

    const sacola = ref({})

    const itensComplementosArr = ref([])

    const { cliente } = storeToRefs(useUsuarioStore())
    const { restaurante } = storeToRefs(useRestauranteStore())

    async function getPedidosCliente() {
      try {
        isLoading.value = true
        const { data } = await api.get(`${URLS.pedidos}?no_loading`)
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
        const { data } = await api.get(`${URLS.pedidos}${id}/?no_loading`)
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
        const { data } = await api.get(`${URLS.pedidos}${id}/?no_loading`)
        setPedidoAtual(data)
      } catch (err) {
        NotifyError('Erro ao carregar pedido.', err)
        localStorage.removeItem('idPedido')
        idPedido.value = null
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
          status_pedido: 'Sacola',
        })
        if (data) {
          idPedido.value = data.id
          localStorage.setItem('idPedido', idPedido.value)
        }
      } catch (err) {
        NotifyError('Erro ao criar pedido.', err)
        console.log(err)
        return err
      } finally {
        isLoading.value = false
      }
    }

    /**
     *
     * @param {*} produto
     * @param {*} quantidadeProduto
     * @param {*} listaComplementos
     * @returns
     */

    // async function novoItemPedido(
    //   produto,
    //   quantidadeProduto,
    //   listaComplementos
    // ) {
    //   try {
    //     isLoading.value = true
    //     const { data } = await api.post(`${URLS.item_pedido}?no_loading`, {
    //       item: produto.id,
    //       quantidade: quantidadeProduto,
    //       pedido: idPedido.value,
    //       preco: produto.preco,
    //     })
    //     if (!data) return

    //     // const existingItem = sacola.value.itens_read.find(
    //     //   (item) => item.id_item_cardapio === data.item
    //     // )
    //     const id = data.id
    //     console.log(listaComplementos, ' listaComplementos aqui em cima')
    //     console.log(data, 'DATA')
    //     if (listaComplementos.length > 0) {
    //       await novoItemComplementoDoItemPedido(listaComplementos, id)
    //     }
    //     // await getPedidoAtual(idPedido.value)
    //     NotifySucess('Item adicionado à sacola.')
    //   } catch (err) {
    //     return err
    //   } finally {
    //     isLoading.value = false
    //   }
    // }
    async function novoItemPedido(
      produto,
      quantidadeProduto,
      listaComplementos
    ) {
      try {
        isLoading.value = true
        const { data } = await api.post(`${URLS.item_pedido}?no_loading`, {
          item: produto.id,
          quantidade: quantidadeProduto,
          pedido: idPedido.value,
          preco: produto.preco,
        })
        if (!data) return

        const id = data.id
        if (listaComplementos.length > 0) {
          for (const complemento of listaComplementos) {
            await novoItemComplementoDoItemPedido(complemento, id)
          }
        }
        NotifySucess('Item adicionado à sacola.')
      } catch (err) {
        return err
      } finally {
        isLoading.value = false
      }
    }

    watch(
      () => pedidoAtual.value,
      (v) => {
        console.log('mudou')
        sacola.value = v
      }
    )

    async function editarItemPedido(
      idItemPedido,
      produto,
      quantidadeProduto,
      listaComplementos
    ) {
      try {
        isLoading.value = true
        const { data } = await api.patch(
          `${URLS.item_pedido}${idItemPedido}/`,
          {
            item: produto.id,
            quantidade: quantidadeProduto,
            pedido: idPedido.value,
            preco: produto.preco,
          }
        )
        console.log(data, ' data')
        console.log(listaComplementos, ' listaComplementos aqui em cima')
        const id = data.id
        if (listaComplementos.length > 0) {
          for (const complemento of listaComplementos) {
            await novoItemComplementoDoItemPedido(complemento, id)
          }
        }
        getPedidoAtual(idPedido.value)

        NotifySucess('Item da sacola editado com sucesso!')
      } catch (err) {
        NotifyError('Erro ao alterar quantidade.', err)
      } finally {
        isLoading.value = false
      }
    }

    // async function editarComplementoDoItemPedido(complemento) {
    //   try {
    //     isLoading.value = true
    //     const { data } = await api.patch(
    //       `${URLS.item_complemento}${complemento.id}/`,
    //       {
    //         quantidade: complemento.quantidade,
    //       }
    //     )
    //     NotifySucess('Complemento do item atualizado com sucesso!')
    //     getPedidoAtual(idPedido.value)
    //   } catch (err) {
    //     NotifyError('Erro ao editar complemento do item.', err)
    //   } finally {
    //     isLoading.value = false
    //   }
    // }

    async function novoItemComplementoDoItemPedido(complemento, idItemPedido) {
      if (!complemento) return
      try {
        isLoading.value = true
        const { data } = await api.post(URLS.item_complemento, {
          complemento: Number(complemento.complemento),
          item_pedido: Number(idItemPedido),
          quantidade: Number(complemento.quantidade),
          preco: Number(complemento.preco),
        })
      } catch (err) {
        NotifyError('Erro ao adicionar complemento.', err)
        console.log(err)
        return err
      } finally {
        isLoading.value = false
      }
    }

    async function removerTodosPedidos(id) {
      try {
        isLoading.value = true
        const { data } = await api.delete(`${URLS.pedidos}${id}`)
        NotifySucess('Pedido removido.')
        getPedidoAtual(id)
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

    async function removerItemPedido(id) {
      try {
        isLoading.value = true
        const { data } = await api.delete(`${URLS.item_pedido}${id}`)
        NotifySucess('Item removido.')
        getPedidoAtual(idPedido.value)
      } catch (err) {
        NotifyError('Erro ao remover item.', err)
        console.log(err)
      }
    }

    async function incrementQuantidadeItemPedido(idProduto) {
      if (!pedidoAtual.value) return
      const item = pedidoAtual.value.itens_read.find(
        (item) => item.id === idProduto
      )
      try {
        if (item.quantidade >= 10) {
          // NotifyError('Quantidade máxima atingida.')
          return
        }
        const { data } = await api.patch(
          `${URLS.item_pedido}${item.id}/?no_loading`,
          {
            quantidade: item.quantidade + 1,
          }
        )
        getPedidoAtual(idPedido.value)
      } catch (err) {
        NotifyError('Erro ao incrementar quantidade.', err)
      }
    }

    async function decrementQuantidadeItemPedido(idProduto) {
      if (!pedidoAtual.value) return
      const item = pedidoAtual.value.itens_read.find(
        (item) => item.id === idProduto
      )
      try {
        if (item.quantidade <= 1) {
          // NotifyError('Quantidade mínima atingida.')
          return
        }
        const { data } = await api.patch(
          `${URLS.item_pedido}${item.id}/?no_loading`,
          {
            quantidade: item.quantidade - 1,
          }
        )
        getPedidoAtual(idPedido.value)
      } catch (err) {
        NotifyError('Erro ao decrementar quantidade.', err)
      }
    }

    const pedidosPorMes = computed(() => {
      if (!pedidosCliente.value) return
      const pedidosPorMes = {}
      // Iterar sobre os pedidos
      pedidosCliente.value.forEach((pedido) => {
        const dataCriacao = new Date(pedido.data_criacao)
        const mes = dataCriacao.getMonth() // +1 porque os meses são indexados a partir de zero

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
      novoItemComplementoDoItemPedido,
      isLoading,
      pedidosCliente,
      pedidosPorMes,
      singlePedidoCliente,
      idPedido,
      pedidoAtual,
      itensComplementosArr,
      removerTodosPedidos,
      incrementQuantidadeItemPedido,
      decrementQuantidadeItemPedido,
      removerItemPedido,
      sacola,
    }
  }
)
