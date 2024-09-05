import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import { Notify } from 'quasar'
import GLOBAL from 'src/utils/GLOBAL'
import { id } from 'date-fns/locale'

export const useHomeClienteStore = defineStore('homeClienteStore', () => {
  const { URLS } = api.defaults

  const { categorias } = useCategoriasStore()

  const isLoading = ref(false)
  const produtos = ref([])
  const gruposComplementos = ref([])
  const itemProduto = ref({})
  const cardapios = ref([])
  const produtosPorCategoria = ref([])
  const initialResult = ref('')
  const restauranteAtual = ref(null)

  const idRestaurante = ref(0)
  const idCardapio = ref(0)

  /**
   * @summary Computed que retorna o ultimo cardapio
   */
  const ultimoCardapio = computed(() => {
    const cardapioIds = cardapios.value.map((cardapio) => cardapio.id)
    const ultimoCardapioId = Math.max(...cardapioIds)
    const ultimoCardapio = cardapios.value.find(
      (cardapio) => cardapio.id === ultimoCardapioId
    )
    return ultimoCardapio
  })

  /**
   * @summary Computed que retorna os produtos filtrados por categoria
   * @returns {Array} {categoria: Object, produtos: Array}
   */

  const categoriaComProdutos = computed(() => {
    const arrOrganizado = ultimoCardapio.value?.ordens.map((item) => {
      if (item.id !== 0) {
        const produtosDaCategoria = produtos.value.filter((produto) => {
          const categorias = produto.categoria_read.filter(
            (categoria) => categoria.id === item.categoria_read.id
          )
          if (categorias.length) return produto
          else return null
        })

        return {
          categoria: item,
          produtos: produtosDaCategoria,
        }
      } else {
        return {
          categoria: item,
          produtos: produtos.value,
        }
      }
    })

    return arrOrganizado
  })

  async function getCardapio(id_cardapio, id_restaurante) {
    try {
      const { data } = await api.get(
        `${URLS.cardapio_com_ordem}?cardapio=${id_cardapio}&restaurante=${id_restaurante}`
      )

      setCardapios(data.results)
      idCardapio.value = id_cardapio
      idRestaurante.value = id_restaurante
      restauranteAtual.value = data.results[0].restaurante_read

      return data
    } catch (err) {
      console.log(err)
    }
  }

  async function getCardapios() {
    try {
      const { data } = await api.get(
        `${URLS.cardapio_com_ordem}?page_size=999/`,
        {
          method: 'GET',
        }
      )
      await setCardapios(data.results)
      return data
    } catch (err) {
      console.log(err)
      return err
    }
  }

  async function setCardapios(value) {
    cardapios.value = value
  }

  /* Funções de get */
  let controller

  /**
   * @description Função que busca os produtos
   * @param {number} id
   */
  async function getProdutos(id) {
    if (controller?.signal && !controller.signal.aborted) {
      controller.abort()
    }
    controller = new AbortController()

    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.itens_cardapio}?page_size=999`, {
        method: 'GET',
      })

      setProdutos(data.results, id)
      initialResult.value = data.results
      return data
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @description Função que busca os grupos de complementos
   * @param {number} id
   */

  async function getGrupoComplementos(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.grupo_complemento, {
        method: 'GET',
        params: {
          page_size: 999,
        },
      })
      await setGruposComplementos(data.results)
      return data
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @description Função que busca um único produto
   * @param {number} id
   */

  async function getItemProduto(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.itens_cardapio}${id}`, {
        method: 'GET',
      })

      setItemProduto(data)

      return data.value
    } catch (e) {
      return e
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @description Função que seta os produtos dentro do estado a partir do resultado da requisição
   * @param {Array} value
   */

  async function setProdutos(value) {
    const produtoPorCardapio = value.filter((produto) => {
      if (ultimoCardapio.value) {
        return ultimoCardapio.value.categorias.includes(produto.categoria[0])
      } else {
        return produto
      }
    })
    produtos.value = produtoPorCardapio
    produtosPorCategoria.value = produtoPorCardapio
  }

  /**
   * @description Função que seta os grupos de complementos dentro do estado a partir do resultado da requisição
   * @param {Array} value
   */

  async function setGruposComplementos(value) {
    gruposComplementos.value = value
  }

  /**
   * @description Função que seta um unico produto dentro do estado a partir do resultado da requisição
   * @param {Object} value
   */

  async function setItemProduto(obj) {
    itemProduto.value = {
      id: obj.id,
      categoriaId: obj.categoria.map((item) => item),
      categoria: obj.categoria_read.map((item) => item.nome),
      grupo_read: obj.grupo_complemento_read,
      grupo_complemento: obj.grupo_complemento.map((item) => item),
      nome: obj.nome,
      descricao: obj.descricao,
      preco: obj.preco,
      foto: obj.foto ? obj.foto : 'src/assets/img/placeholder.png',
      status_venda: obj.status_venda,
      tamanho_fome: obj.tamanho_fome,
      opcao: obj.opcao,
    }
  }

  return {
    produtos,
    isLoading,
    getProdutos,
    setProdutos,
    getItemProduto,
    itemProduto,
    gruposComplementos,
    setGruposComplementos,
    getGrupoComplementos,
    initialResult,
    categoriaComProdutos,
    getCardapios,
    cardapios,
    ultimoCardapio,
    getCardapio,
    idCardapio,
    idRestaurante,
    restauranteAtual,
  }
})
