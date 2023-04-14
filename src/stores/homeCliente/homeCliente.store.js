import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { Notify } from 'quasar'
import GLOBAL from 'src/utils/GLOBAL'

const { URLS } = api.defaults

export const useHomeClienteStore = defineStore('homeClienteStore', () => {
  const categorias = ref([])

  const isLoading = ref(false)
  const produtos = ref([])
  const gruposComplementos = ref([])
  const produtosPorCategoria = ref([])
  const categoriaSelecionada = ref(null)
  const itemProduto = ref({})

  const initialResult = ref('')

  const categoriaComProdutos = computed(() => {
    const arrOrganizado = categorias.value.map((item) => {
      if (item.id !== 0) {
        const produtosDaCategoria = produtos.value.filter((produto) => {
          const categorias = produto.categoria_read.filter(
            (categoria) => categoria.id === item.id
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

  /* Funções de get */
  let controller

  /**
   * @description Função que busca os produtos
   * @param {number} id
   */
  async function getProdutos(id) {
    console.log({ idProduto: id })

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
   * @description Função que busca categorias
   */

  async function getCategorias() {
    try {
      const { data } = await api.get(
        `${URLS.categoria_cardapio}?meus_cardapios=true`,
        {
          method: 'GET',
        }
      )
      setCategorias(data.results)
      return data.value
    } catch (e) {
      return e
    }
  }

  /**
   * @description Função que seta os produtos dentro do estado a partir do resultado da requisição
   * @param {Array} value
   */

  async function setProdutos(value) {
    produtos.value = value
    produtosPorCategoria.value = produtos.value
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

  /**
   * @description Função que seta as categorias dentro do estado a partir do resultado da requisição
   * @param {Array} value
   */

  async function setCategorias(value) {
    categorias.value = [...categorias.value, ...value]
  }

  return {
    categoriaSelecionada,
    produtos,
    isLoading,
    getProdutos,
    setProdutos,
    getCategorias,
    setCategorias,
    categorias,
    getItemProduto,
    itemProduto,
    gruposComplementos,
    setGruposComplementos,
    getGrupoComplementos,
    initialResult,
    categoriaComProdutos,
  }
})
