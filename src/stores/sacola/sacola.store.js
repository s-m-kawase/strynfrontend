import { api } from 'src/boot/axios'
import { ref, computed, watch } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { NotifySucess, NotifyError, NotifyAlert } from 'boot/Notify'
import { get } from '@vueuse/core'
import { useAuthStore } from 'src/stores/auth.store'

export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults

  const isLoading = ref(false)
  const itensComplementosArr = ref([])
  const sacola = ref({})
  const cupomObj = ref(null)
  const { novoPedido, getPedidoAtual } = usePedidosClientesStore()
  const { idPedido, pedidoAtual, hashCliente } = storeToRefs(usePedidosClientesStore())
  const {user} = storeToRefs(useAuthStore())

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
        observacoes: observacao,
      }
      const { data } = await api.post(`${URLS.item_pedido}`, dadosPedido)
      if (!data) return
      const id = data.id
      const complementoPromises = listaComplementos.map((complemento) =>
        novoItemComplementoDoItemPedido(complemento, id)
      )
      await Promise.all(complementoPromises)
    } catch (err) {
      NotifyError('Erro ao adicionar item.', err)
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
    listaComplementos,
    observacao
  ) {
    try {
      isLoading.value = true
      const objItemPedido = {
        item: produto.id,
        quantidade: 1,
        multiplicador_item_pedido: quantidadeProduto,
        pedido: idPedido.value,
        preco: produto.preco,
        observacoes: observacao,
      }
      const { data } = await api.patch(
        `${URLS.item_pedido}${idItemPedido}/`,
        objItemPedido
      )
      if (!data) return
      const id = data.id
      const itemPedidoAtual = getItemPedidoAtual(
        pedidoAtual.value,
        idItemPedido
      )
      if (itemPedidoAtual) {
        for (const complemento of listaComplementos) {
          const complementoAtual = getItemComplementoAtual(
            itemPedidoAtual,
            complemento.id
          )
          if (complementoAtual && complemento.quantidade > 0) {
            await editItemComplementoDoItemPedido(
              complementoAtual,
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
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao alterar quantidade.', err)
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @description Edita um complemento do item do pedido
   */
  async function editItemComplementoDoItemPedido(complementoAtual, quantidade) {
    try {
      await api.patch(
        `${URLS.item_complemento}${complementoAtual.id_item_complemento}/`,
        {
          quantidade,
        }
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
    try {
      isLoading.value = true
      const { data } = await api.post(URLS.item_complemento, {
        complemento: Number(complemento.id),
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

  /**
   * @description remove todos os pedidos do cliente
   * @param {Number} id
   */

  async function removerPedidoAtual(id) {
    try {
      isLoading.value = true
      const { data } = await api.post(
        `${URLS.pedidos}limpar_pedido/`,{
          pk: id
        });
        sacola.value = null
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao remover pedido.', err)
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
      const { data } = await api.patch(`${URLS.item_pedido}${item.id}/`, {
        multiplicador_item_pedido: item.multiplicador_item_pedido + 1,
      })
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
      const { data } = await api.patch(`${URLS.item_pedido}${item.id}/`, {
        multiplicador_item_pedido: item.multiplicador_item_pedido - 1,
      })
      getPedidoAtual(idPedido.value)
    } catch (err) {
      NotifyError('Erro ao decrementar quantidade.', err)
    }
  }

  function getItemPedidoAtual(pedido, idItemPedido) {
    return pedido.itens_read.find((item) => item.id === idItemPedido)
      ?.complementos
  }

  function getItemComplementoAtual(itemPedidoAtual, complementoId) {
    return itemPedidoAtual.find((item) => item.id === complementoId)
  }

  async function validarCupom(idPedido, cupom) {
    try {
      isLoading.value = true
      const { data } = await api.post(`${URLS.cupom}validar_cupom/`, {
        cod_cupom: cupom,
        pedido_id: idPedido,
      })
      if (!data) return
      if(!data.cupom_valido){
        NotifyAlert(data.mensagem)
      }
      cupomObj.value = data
      getPedidoAtual(idPedido)
    } catch (err) {
      NotifyError('Erro ao validar cupom.', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  async function removerCupomDoPedido(idPedido) {
    try {
      const { data } = await api.post(`${URLS.cupom}remover_cupom/`, {
        pedido_id: idPedido,
      })
      cupomObj.value = null
      getPedidoAtual(idPedido)
    } catch (err) {
      NotifyError('Erro ao remover cupom.', err)
      console.log(err)
    }
  }

  async function alterarDadosPedido(idPedido, numeroMesa, hashCliente, nomeCliente, emailCliente){
    console.log(idPedido, numeroMesa, hashCliente, 'alterarMesaPedido')
    try{
      await api.patch(
        `${URLS.pedidos}${idPedido}/?hash_pedido=${hashCliente}`,
        {
          numero_mesa: numeroMesa,
          nome_cliente: nomeCliente,
          email_cliente: emailCliente,

        }
      )
    }
    catch(err){
      NotifyError('Erro ao alterar mesa.', err)
      console.log(err)
    }
  }


  async function adicionarTaxaAtendimento(idPedido, gorjeta, hashCliente){
    console.log(idPedido, gorjeta, hashCliente, 'adicionarTaxaAtendimento')
    try{
      await api.patch(
        `${URLS.pedidos}${idPedido}/?hash_pedido=${hashCliente}`,
        {
          pedido_id: idPedido.value,
          taxa_de_atendimento: gorjeta,
        }
      )
      await getPedidoAtual(idPedido)
    }
    catch(err){
      NotifyError('Erro ao adicionar taxa de atendimento.', err)
      console.log(err)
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
    validarCupom,
    removerCupomDoPedido,
    cupomObj,
    alterarDadosPedido,
    adicionarTaxaAtendimento
  }
})
