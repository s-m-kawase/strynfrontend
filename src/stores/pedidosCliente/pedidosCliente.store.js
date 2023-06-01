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
        getPedidoAtual(idPedido.value)

        const existingItem = sacola.value.itens_read.find(
          (item) => item.id_item_cardapio === data.item
        )
        const id = data.id
        await novoItemComplementoDoItemPedido(listaComplementos, id)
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
        NotifySucess('Quantidade alterada com sucesso!')
        getPedidoAtual(idPedido.value)
        const id = data.id
        await novoItemComplementoDoItemPedido(listaComplementos, id)

        // // Verifica se complemento já existe no pedido atual
        // listaComplementos.forEach(async (complemento) => {
        //   const complementoExistente = itemPedido.value.complementos.find(
        //     (item) => item.id === complemento.id
        //   )

        //   if (complementoExistente) {
        //     // Se complemento já existe, soma a quantidade
        //     const novaQuantidade =
        //       complementoExistente.quantidade + complemento.quantidade
        //     await api.patch(
        //       `${URLS.complemento_pedido}${complementoExistente.id}/`,
        //       {
        //         quantidade: novaQuantidade,
        //       }
        //     )
        //   } else {
        //     // Se complemento não existe, cria um novo
        //     await api.post(`${URLS.complemento_pedido}`, {
        //       item_pedido: idItemPedido,
        //       complemento: complemento.id,
        //       quantidade: complemento.quantidade,
        //     })
        //   }
        // })
      } catch (err) {
        NotifyError('Erro ao alterar quantidade.', err)
      } finally {
        isLoading.value = false
      }
    }

    // async function editarItemPedido(
    //   idItemPedido,
    //   produto,
    //   quantidadeProduto,
    //   listaComplementos
    // ) {
    //   try {
    //     isLoading.value = true
    //     const { data } = await api.patch(
    //       `${URLS.item_pedido}${idItemPedido}/`,
    //       {
    //         item: produto.id,
    //         quantidade: quantidadeProduto,
    //         pedido: idPedido.value,
    //         preco: produto.preco,
    //       }
    //     )
    //     console.log(data, ' data')
    //     NotifySucess('Quantidade alterada com sucesso!')
    //     getPedidoAtual(idPedido.value)
    //     const id = data.id
    //     await NovoItemComplementoDoItemPedido(listaComplementos, id)
    //   } catch (err) {
    //     NotifyError('Erro ao alterar quantidade.', err)
    //   } finally {
    //     isLoading.value = false
    //   }
    // }

    // async function editarItemPedido(produtoExistente) {
    //   try {
    //     isLoading.value = true
    //     const { data } = await api.patch(
    //       `${URLS.item_pedido}${produtoExistente.id}/`,
    //       {
    //         quantidade: produtoExistente.quantity,
    //       }
    //     )
    //     NotifySucess('Pedido editado.')
    //   } catch (err) {
    //     console.log(err)
    //     return err
    //   } finally {
    //     isLoading.value = false
    //   }
    // }

    async function novoItemComplementoDoItemPedido(
      listaComplementos,
      idItemPedido
    ) {
      listaComplementos.forEach(async (complemento) => {
        try {
          isLoading.value = true
          const { data } = await api.post(URLS.item_complemento, {
            complemento: Number(complemento.complemento),
            item_pedido: Number(idItemPedido),
            quantidade: Number(complemento.quantidade),
            preco: Number(complemento.preco),
          })

          if (data) {
            const sacolaStorage = JSON.parse(localStorage.getItem('sacola'))
            const itemPedido = sacolaStorage.itens_read.find(
              (item) => item.id === idItemPedido
            )
            itemPedido.complementos.push(data)
            localStorage.setItem('sacola', JSON.stringify(sacolaStorage))
          }
        } catch (err) {
          NotifyError('Erro ao adicionar complemento.', err)
          console.log(err)
          return err
        } finally {
          isLoading.value = false
        }
      })
    }

    // async function editarComplementosDoItemPedido(
    //   listaComplementos,
    //   idItemPedido
    // ) {
    //   listaComplementos.forEach(async (complemento) => {
    //     try {
    //       isLoading.value = true
    //       const { data } = await api.patch(
    //         `${URLS.item_complemento}${complemento.id}/`,
    //         {
    //           complemento: Number(complemento.complemento),
    //           item_pedido: Number(idItemPedido),
    //           quantidade: Number(complemento.quantidade),
    //           preco: Number(complemento.preco),
    //         }
    //       )
    //       if (data) {
    //         const sacolaStorage = JSON.parse(localStorage.getItem('sacola'))
    //         const itemPedido = sacolaStorage.itens_read.find(
    //           (item) => item.id === idItemPedido
    //         )
    //         const complementoIndex = itemPedido.complementos.findIndex(
    //           (item) => item.id === complemento.id
    //         )
    //         itemPedido.complementos[complementoIndex] = data
    //         localStorage.setItem('sacola', JSON.stringify(sacolaStorage))
    //       }
    //     } catch (err) {
    //       NotifyError('Erro ao editar complemento.', err)
    //       console.log(err)
    //     } finally {
    //       isLoading.value = false
    //     }
    //   })
    // }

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
          NotifyError('Quantidade máxima atingida.')
          return
        }
        const { data } = await api.patch(`${URLS.item_pedido}${item.id}/`, {
          quantidade: item.quantidade + 1,
        })
        NotifySucess('Quantidade alterada com sucesso!')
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
          NotifyError('Quantidade mínima atingida.')
          return
        }
        const { data } = await api.patch(`${URLS.item_pedido}${item.id}/`, {
          quantidade: item.quantidade - 1,
        })
        NotifySucess('Quantidade alterada com sucesso!')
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
