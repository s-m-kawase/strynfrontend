import { api } from 'src/boot/axios'
import { ref, computed, watch } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { NotifySucess, NotifyError } from 'boot/Notify'

export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults

  const isLoading = ref(false)
  const { novoPedido, getPedidoAtual } = usePedidosClientesStore()
  const { idPedido, pedidoAtual } = storeToRefs(usePedidosClientesStore())
  const itensComplementosArr = ref([])
  const sacola = ref({})

  /**
   * @description adiciona item na sacola e checa se já existe o item na sacola
   * @description se tiver o item na sacola, soma a quantidade
   * @param {Object} produto
   */

  const setSacola = async (
    produto,
    quantidadProduto,
    listaComplementos,
    observacao
  ) => {
    if (!idPedido?.value) {
      await novoPedido()
    }
    await novoItemPedido(
      produto,
      quantidadProduto,
      listaComplementos,
      observacao
    )
    await getPedidoAtual(idPedido.value)
    listaComplementos = []
  }

  /**
   * @description Adiciona um novo item ao pedido / sacola
   * */
  async function novoItemPedido(
    produto,
    quantidadeProduto,
    listaComplementos,
    observacao
  ) {
    try {
      isLoading.value = true

      const dadosPedido = {
        item: produto.id,
        quantidade: 1,
        multiplicador_item_pedido: quantidadeProduto,
        pedido: idPedido.value,
        preco: produto.preco,
        observacao,
      }
      const { data } = await api.post(
        `${URLS.item_pedido}?no_loading`,
        dadosPedido
      )
      if (!data) return
      const id = data.id
      const complementoPromises = listaComplementos.map((complemento) =>
        novoItemComplementoDoItemPedido(complemento, id)
      )
      await Promise.all(complementoPromises)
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

  /**
   * @description Edita um item da sacola
   */

  async function editarItemPedido(
    idItemPedido,
    produto,
    quantidadeProduto,
    listaComplementos
  ) {
    try {
      isLoading.value = true
      const objItemPedido = {
        item: produto.id,
        quantidade: 1,
        multiplicador_item_pedido: quantidadeProduto,
        pedido: idPedido.value,
        preco: produto.preco,
      }
      const { data } = await api.patch(
        `${URLS.item_pedido}${idItemPedido}/`,
        objItemPedido
      )
      if (!data) return
      const id = data.id
      const itemPedidoAtual = await data.pedido_read.itens_read.find(
        (item) => item.id === idItemPedido
      ).complementos

      if (itemPedidoAtual) {
        for (const complemento of listaComplementos) {
          const complementoAtual = itemPedidoAtual.find(
            (item) => item.id === complemento.id
          )
          if (complementoAtual && complemento.quantidade > 0) {
            await editItemComplementoDoItemPedido(
              complementoAtual,
              idItemPedido,
              complemento.quantidade
            )
          } else if (complementoAtual && complemento.quantidade === 0) {
            await removerItemComplementoDoPedido(
              complementoAtual.id_item_complemento
            )
          } else {
            await novoItemComplementoDoItemPedido(complemento, id)
          }
        }
      }
      NotifySucess('Item da sacola editado com sucesso!')
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao alterar quantidade.', err)
    } finally {
      isLoading.value = false
    }
  }

  async function editItemComplementoDoItemPedido(
    complemento,
    quantidadeComplemento
  ) {
    console.log(complemento, ' complemento aqui')
    try {
      await api.patch(
        `${URLS.item_complemento}${complemento.id_item_complemento}/`,
        {
          quantidade: quantidadeComplemento,
        }
      )
      quantidadeComplemento = NotifySucess(
        'Item da sacola editado com sucesso!'
      )
    } catch (err) {
      NotifyError('Erro ao alterar quantidade.', err)
    }
  }

  /**
   * @description Adiciona um novo complemento ao item do pedido
   * @param {Object} complemento
   * @param {Number} idItemPedido
   */

  async function novoItemComplementoDoItemPedido(complemento, idItemPedido) {
    if (!complemento) return
    console.log(complemento, ' complemento aqui')
    try {
      isLoading.value = true
      const { data } = await api.post(URLS.item_complemento, {
        complemento: Number(complemento.id),
        item_pedido: Number(idItemPedido),
        quantidade: Number(complemento.quantidade),
        preco: Number(complemento.preco),
      })
      if (!data) return
      NotifySucess('Complemento adicionado.')
    } catch (err) {
      NotifyError('Erro ao adicionar complemento.', err)
      console.log(err)
      return err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @description remove todos os pedidos do cliente
   * @param {Number} id
   */

  async function removerPedidoAtual(id) {
    try {
      isLoading.value = true
      const { data } = await api.delete(`${URLS.pedidos}${id}`)
      sessionStorage.removeItem('idPedido')
      pedidoAtual.value = []
    } catch (err) {
      console.log(err)
      return err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @summary remove item do pedido direto no backend
   * @param {*} id
   */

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

  /**
   * @summary remove o complemento do item do pedido direto no backend
   * @param {*} id
   */

  async function removerItemComplementoDoPedido(id) {
    try {
      isLoading.value = true
      const { data } = await api.delete(`${URLS.item_complemento}${id}`)
      NotifySucess('Item removido.')
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao remover item.', err)
      console.log(err)
    }
  }

  /**
   * @summary incrementa a quantidade do item do pedido direto no backend
   * @param {*} idProduto
   * @returns
   */
  async function incrementQuantidadeItemPedido(idProduto) {
    if (!pedidoAtual.value) return
    const item = pedidoAtual.value.itens_read.find(
      (item) => item.id === idProduto
    )
    try {
      if (item.multiplicador_item_pedido >= 10) {
        return
      }
      const { data } = await api.patch(
        `${URLS.item_pedido}${item.id}/?no_loading`,
        {
          multiplicador_item_pedido: item.multiplicador_item_pedido + 1,
        }
      )
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao incrementar quantidade.', err)
    }
  }

  /**
   * @summary decrementa a quantidade do item do pedido direto no backend
   * @param {*} idProduto
   */

  async function decrementQuantidadeItemPedido(idProduto) {
    if (!pedidoAtual.value) return
    const item = pedidoAtual.value.itens_read.find(
      (item) => item.id === idProduto
    )
    try {
      if (item.multiplicador_item_pedido <= 1) {
        return
      }
      const { data } = await api.patch(
        `${URLS.item_pedido}${item.id}/?no_loading`,
        {
          multiplicador_item_pedido: item.multiplicador_item_pedido - 1,
        }
      )
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao decrementar quantidade.', err)
    }
  }

  return {
    sacola,
    setSacola,
    isLoading,
    removerPedidoAtual,
    editarItemPedido,
    removerItemPedido,
    incrementQuantidadeItemPedido,
    decrementQuantidadeItemPedido,
    itensComplementosArr,
  }
})
