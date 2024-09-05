import { defineStore, storeToRefs } from 'pinia'
import { ref, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import GLOBAL from 'src/utils/GLOBAL'
import { NotifyError, NotifySucess } from 'src/boot/Notify'
import { useCategoriasStore } from 'stores/categorias/categorias.store'

export const useCardapioStore = defineStore('cardapioStore', () => {
  const { URLS } = api.defaults

  const { categorias } = storeToRefs(useCategoriasStore())
  const { handleCategoria } = useCategoriasStore()

  const loading = ref({
    inicial: false,
  })

  const isLoading = ref(false)
  const produtos = ref([])
  const gruposComplementos = ref([])
  const produtosPorCategoria = ref([])
  const itemProduto = ref({})
  const search = ref('')
  const initialResult = ref('')
  let controller

  const complementos = ref([
    {
      id: new Date().getTime(),
      nome: '',
      saveBD: false,
      codigo_complemento: '',
      descricao: '',
      preco: '',
      foto: '',
      status_venda: true,
    },
  ])

  const inputModels = ref({
    categoria: null,
    grupo_complemento: null,
    nome: '',
    descricao: '',
    preco: null,
    status_venda: true,
    foto: null,
    codigo_item: '',
    tamanho_fome: 'Nao se aplica',
  })

  const inputGrupoComplemento = ref({
    nome: '',
    obrigatoriedade: true,
    quantidade_minima: 1,
    quantidade_maxima: 10,
  })

  const cardapios = ref([])
  const cardapioSelecionado = ref(null)

  /**
   * @summary Computed que retorna o ultimo cardapio
   */
  const ultimoCardapio = computed(() => {

    const cardapioIds = cardapios.value.map((cardapio) => cardapio.id)
    const ultimoCardapioId = Math.max(...cardapioIds)
    const ultimoCardapio = cardapios.value.find(
      (cardapio) => cardapio.id === ultimoCardapioId
    )
    console.log(ultimoCardapio);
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
      return err
    }
  }

  async function getCardapiosById(id) {
    try {
      const { data } = await api.get(`${URLS.cardapio_com_ordem}${id}/`, {
        method: 'GET',
      })

      setCardapioSelecionado(data)

      console.log('selec', cardapioSelecionado.value);
      return data
    } catch (err) {
      NotifyError('Erro ao pegar dados, tente novamente.')
    }
  }

  async function setCardapios(value) {
    cardapios.value = value
  }

  function setCardapioSelecionado(value) {
    cardapioSelecionado.value = value
  }

  /**
   * @summary Função que recebe os produtos da API
   * @param {number} id id da categoria
   * @returns {Array} Array de produtos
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
      await setProdutos(data.results, id)
      initialResult.value = await data.results
      return data
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @summary Função que recebe os grupos de complementos da API
   */

  async function getGrupoComplementos() {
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

  async function getItemProduto(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.itens_cardapio}${id}/`, {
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
   * @summary Função que seta o array de produtos para consumirmos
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
   * @summary Função que seta o array de grupo de complementos para consumirmos
   * @param {Array} value
   */
  async function setGruposComplementos(value) {
    gruposComplementos.value = value
  }

  async function setItemProduto(obj) {
    itemProduto.value = {
      id: obj.id,
      categoriaId: obj.categoria.map((item) => item),
      categoria: obj.categoria_read[0],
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

  async function setProdutoEditado(id, categoriaID, modal) {
    try {
      const formData = new FormData()
      itemProduto.value.grupo_complemento.map((gpID, i) => {
        formData.append(`grupo_complemento`, gpID)
        return gpID
      })

      itemProduto.value.categoria.id &&
        formData.append('categoria', itemProduto.value.categoria.id)
      formData.append('nome', itemProduto.value.nome)
      formData.append('descricao', itemProduto.value.descricao)
      formData.append('preco', itemProduto.value.preco.replace(',', '.'))
      if (itemProduto.value.foto && typeof itemProduto.value.foto !== 'string')
        formData.append('foto', itemProduto.value.foto)
      formData.append('codigo_item', itemProduto.value.codigo_item)
      formData.append('status_venda', itemProduto.value.status_venda)
      formData.append('tamanho_fome', itemProduto.value.tamanho_fome)
      formData.append('opcao', itemProduto.value.opcao)
      const { data } = await api.patch(
        `${URLS.itens_cardapio}${id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )

      await getProdutos(categoriaID)

      NotifySucess('Produto editado com sucesso.')
      modal.value.dialogRef.hide()
      return data.value
    } catch (err) {
      console.log(err.message)
      NotifyError('Erro ao editar produto, tente novamente.')
      // throw new Error(err)
      // return err
    }
  }

  async function setNovoProduto(obj, categoriaAtual, modal) {
    const formData = new FormData()
    formData.append('categoria', obj.categoria.id)
    if (obj.grupo_complemento) {
      formData.append(
        'grupo_complemento',
        obj.grupo_complemento.map((item) => item.id)
      )
    }
    formData.append('nome', obj.nome)
    formData.append('descricao', obj.descricao)

    const preco = obj.preco.replace(/\./g, '').replace(',', '.')

    if (isNaN(preco)) {
      NotifyError('Preço inválido. Certifique-se de que seja um número válido.')
      return
    }

    formData.append('preco', preco)

    if (obj.foto) {
      formData.append('foto', obj.foto)
    }

    formData.append('tamanho_fome', obj.tamanho_fome)

    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { 'Content-type': 'multipart/form-data' },
      })

      console.log(data)
      produtos.value.unshift(data)
      handleCategoria(categoriaAtual)
      modal.value.dialogRef.hide()
      NotifySucess('Produto cadastrado com sucesso.')
      return data
    } catch (e) {
      NotifyError('Erro ao cadastrar produto, tente novamente.')
      return null // Retorne null ou algum valor padrão em caso de erro
    }
  }

  /**
   * @summary altera o status do produto e envia para o backend
   * @param {number} id id do produto
   * @param {boolean} valor valor do status
   * @returns
   */
  async function changeStatusProduto(id, valor) {
    try {
      const formData = new FormData()
      formData.append('status_venda', valor)
      const { data } = await api.patch(
        `${URLS.itens_cardapio}${id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      return data.value
    } catch (err) {
      return err
    }
  }

  /**
   * @summary cria um novo grupo de complemento e enviar para o backend
   * @param {*} modal modal do grupo de complemento criacao
   */

  async function novoGrupoComplemento(modal) {
    try {
      const idComplementos = []
      for (const obj of complementos.value) {
        const formData = new FormData()
        formData.append('codigo_complemento', obj.codigo_complemento)
        formData.append('descricao', obj.descricao)
        if (obj.foto) formData.append('foto', obj.foto)
        formData.append('nome', obj.nome)
        formData.append('preco', String(obj.preco).replace(',', '.'))
        formData.append('status_venda', obj.status_venda)
        const { data } = await api.post(URLS.complemento, formData, {
          headers: { 'Content-type': 'multipart/form-data' },
        })
        idComplementos.push(data.id)
      }
      const data = {
        ...inputGrupoComplemento.value,
        complemento: idComplementos,
      }

      await api.post(URLS.grupo_complemento, data)

      NotifySucess('Grupo de complemento criado com sucesso.')

      modal.dialogRef.hide()
      clearComplementos()
      clearGpComplemento()
      await getGrupoComplementos()
    } catch (err) {
      if (err.response.data) {
        GLOBAL.printErrors(err.response.data)
      } else {
        NotifyError('Erro ao criar grupo de complemento, tente novamente.')
      }
    }
  }

  /**
   * @summary atualiza valor do produto na tabela de produtos e enviar para o backend
   * @param {number} id id do produto
   * @param {number | string} preco novo valor do produto
   * @returns
   */
  async function changePrecoPromocional(id, preco) {
    try {
      const formData = new FormData()
      formData.append('preco', String(preco).replace(',', '.'))
      const { data } = await api.patch(
        `${URLS.itens_cardapio}${id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      NotifySucess('Preço atualizado com sucesso.')

      return data.value
    } catch (err) {
      NotifyError('Erro ao tentar atualizar, tente novamente.')

      return err
    }
  }

  /**
   * @summary edita um grupo de complemento e ebvua para o backend
   * @param {*} modal modal do grupo de complemento edicao
   */
  async function editarGrupoComplemento(modal) {
    try {
      const idComplementos = []
      for (const obj of complementos.value) {
        const formData = new FormData()
        formData.append('codigo_complemento', obj.codigo_complemento)
        formData.append('descricao', obj.descricao)
        if (obj.foto && typeof obj.foto !== 'string')
          formData.append('foto', obj.foto)
        formData.append('nome', obj.nome)
        formData.append('preco', String(obj.preco).replace(',', '.'))
        formData.append('status_venda', obj.status_venda)

        const { data } = await api[obj.saveBD ? 'put' : 'post'](
          `${URLS.complemento}${obj.saveBD ? obj.id + '/' : ''}`,
          formData,
          {
            headers: { 'Content-type': 'multipart/form-data' },
          }
        )
        if (obj.saveBD) {
          idComplementos.push(obj.id)
        } else {
          idComplementos.push(data.id)
        }
      }
      const data = {
        ...inputGrupoComplemento.value,
        complemento: idComplementos,
      }

      const { data: response } = await api.put(
        `${URLS.grupo_complemento}${data.id}/`,
        data
      )

      itemProduto.value = {
        ...itemProduto.value,
        grupo_read: itemProduto.value.grupo_read.map((gp) => {
          if (gp.id === response.id) {
            return response
          }
          return gp
        }),
      }

      await getGrupoComplementos()
      NotifySucess('Grupo de complemento editado com sucesso.')

      // clearComplementos()
      // clearGpComplemento()
      modal.dialogRef.hide()
    } catch (err) {
      if (err.response.data) {
        GLOBAL.printErrors(err.response.data)
      } else {
        NotifyError('Erro ao editar grupo de complemento, tente novamente.')
      }
    }
  }

  async function removerProdutoCardapio(id) {
    try {
      const { data } = await api.delete(`${URLS.itens_cardapio}${id}/`, {
        method: 'DELETE',
      })
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao remover item, tente novamente.')
    }
  }

  async function handleCardapio() {
    try {
      const { data } = await api.get(URLS.cardapio_com_ordem, {
        method: 'GET',
      })
      return data
    } catch (err) {
      NotifyError('Erro ao pegar dados, tente novamente.')
    }
  }

  /**
   * @summary limpa os campos de inputModels do Modal de produto
   */

  function clearInputModels() {
    inputModels.value = {
      categoria: null,
      grupo_complemento: null,
      nome: '',
      descricao: '',
      preco: null,
      status_venda: false,
      foto: null,
      codigo_item: '',
      tamanho_fome: 'Nao se aplica',
    }
  }

  /**
   * @summary limpa os campos do Modal de grupo de complemento
   */

  function clearGpComplemento() {
    inputGrupoComplemento.value = {
      nome: '',
      obrigatoriedade: true,
      quantidade_minima: 1,
      quantidade_maxima: 10,
    }
  }

  /**
   * @summary limpa os campos do Modal de complemento
   */
  function clearComplementos() {
    complementos.value = [
      {
        id: new Date().getTime(),
        nome: '',
        codigo_complemento: '',
        descricao: '',
        preco: '',
        foto: '',
        status_venda: true,
      },
    ]
  }

  return {
    produtos,
    isLoading,
    getProdutos,
    setProdutos,
    setNovoProduto,
    getItemProduto,
    itemProduto,
    setProdutoEditado,
    changeStatusProduto,
    inputModels,
    inputGrupoComplemento,
    gruposComplementos,
    setGruposComplementos,
    getGrupoComplementos,
    changePrecoPromocional,
    search,
    clearInputModels,
    complementos,
    novoGrupoComplemento,
    editarGrupoComplemento,
    categoriaComProdutos,
    clearComplementos,
    clearGpComplemento,
    initialResult,
    getCardapios,
    cardapios,
    ultimoCardapio,
    loading,
    removerProdutoCardapio,
    handleCardapio,
    cardapioSelecionado,
    setCardapioSelecionado,
    getCardapiosById,
  }
})
