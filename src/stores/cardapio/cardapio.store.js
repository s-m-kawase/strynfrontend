import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { Notify } from 'quasar'
import GLOBAL from 'src/utils/GLOBAL'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const categorias = ref([])
  const primeiraOpcaoSelect = { id: 0, nome: 'Todas as categorias', status: false, em_promocao: false }
  const isLoading = ref(false)
  const produtos = ref([])
  const gruposComplementos = ref([])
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
  const produtosPorCategoria = ref([])
  const categoriaSelecionada = ref(null)
  const itemProduto = ref({})
  const { modalCategoriaCreateIsOpen } = storeToRefs(useCardapioStore())
  let todos;
  const inputModels = ref({
    categoria: null,
    grupo_complemento: null,
    nome: '',
    descricao: '',
    preco: null,
    status_venda: false,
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

  const categoriaComProdutosOrganizados = ref([])


  const categoriaComProdutos = computed(() => {
    const arrOrganizado = categorias.value.map((item) => {
      const produtosDaCategoria = produtos.value.filter((produto) => {
        const categorias = produto.categoria_read.filter(
          (categoria) => categoria.id === item.id
        )

        if (categorias.length) {
          return produto
        }
        else return null
      })

      return {
        categoria: item,
        produtos: produtosDaCategoria,
      }
    })

    categoriaComProdutosOrganizados.value = arrOrganizado;

    return arrOrganizado
  })



  function clearGpComplemento() {
    inputGrupoComplemento.value = {
      nome: '',
      obrigatoriedade: true,
      quantidade_minima: 1,
      quantidade_maxima: 10,
    }
  }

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

  /* Funções de get */

  async function getProdutos(id) {
    console.log(id)
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.itens_cardapio}?page_size=999`, {
        method: 'GET',
      })
      setProdutos(data.results, id)
      return data
    } catch (err) {
      return err
    } finally {
      isLoading.value = false
    }
  }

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

  async function getCategorias() {
    try {
      const { data } = await api.get(URLS.categoria_cardapio, { method: 'GET' })
      setCategorias(data.results)
      return data.value
    } catch (e) {
      return e
    }
  }

  /* Funções de setter */

  async function setProdutos(value, id) {
    produtos.value = value
    produtosPorCategoria.value = produtos.value
    // filterprodutosFromCategory(value, id)
  }

  async function setGruposComplementos(value) {
    gruposComplementos.value = value
  }

  function filterprodutosFromCategory(dadoSelect = null, id) {
    console.log(dadoSelect)
    console.log(categoriaComProdutos.value, 'shagdjhasgdhjgsdhjgjh')
    const arr = categoriaComProdutos.value.filter(i => i.categoria.id === dadoSelect.id)



    // produtosPorCategoria.value = categoriaComProdutos.value.filter((prato) => {
    //   return prato.categoria.includes(id)
    // })

    return produtosPorCategoria.value
  }

  async function setItemProduto(obj) {
    // const { id, categoria_read, grupo_complemento, nome, descricao, preco, foto, tamanho_fome } = obj;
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

  async function setProdutoEditado(id, categoriaID, modal) {
    console.log('ITEM', itemProduto.value.grupo_complemento)

    try {
      const formData = new FormData()
      itemProduto.value.grupo_complemento.map((gpID, i) => {
        formData.append(`grupo_complemento`, gpID)
        return gpID
      })
      formData.append('categoria', itemProduto.value.categoriaId)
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
      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Produto editado com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      modal.value.dialogRef.hide()
      return data.value
    } catch (err) {
      console.log(err)
      Notify.create({
        type: 'error',
        icon: '',
        iconColor: '#fff',
        message: 'Erro ao editar produto, tente novamente.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      return err
    }
  }

  function setCategorias(value) {
    categorias.value = [primeiraOpcaoSelect]
    categorias.value = [...categorias.value, ...value]
  }

  async function setNovoProduto(obj, id, modal) {
    const formData = new FormData()

    obj.categoria.map((item) => {
      formData.append('categoria', item.id)
      return item.id
    })

    formData.append(
      'grupo_complemento',
      obj.grupo_complemento.map((item) => item.id)
    )
    formData.append('nome', obj.nome)
    formData.append('descricao', obj.descricao)
    formData.append('preco', obj.preco.replace(',', '.'))
    if (obj.foto) formData.append('foto', obj.foto)
    formData.append('tamanho_fome', obj.tamanho_fome)
    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { 'Content-type': 'multipart/form-data' },
      })
      produtos.value.unshift(data)
      handleCategoria(id)
      modal.value.dialogRef.hide()

      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Produto cadastrado com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })

      return data
    } catch (e) {
      Notify.create({
        type: 'error',
        icon: '',
        iconColor: '#fff',
        message: 'Erro ao cadastrar produto, tente novamente.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      return data
    }
  }

  async function setNovoGrupoComplemento(obj, id, categoriaAtual) {
    const formData = new FormData()
    formData.append('nome', obj.nome)
    formData.append('obrigatoriedade', obj.obrigatoriedade)
    formData.append('quantidade_minima', obj.quantidade_minima)
    formData.append('quantidade_maxima', obj.quantidade_minima)
    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { 'Content-type': 'multipart/form-data' },
      })
      gruposComplementos.value.unshift(data.results)
      await getGrupoComplementos()
      return data.results
    } catch (e) {
      return data
    }
  }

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

  async function changeStatusCategoria(id, state) {
    try {
      const formData = new FormData()
      formData.append('status', state)
      const { data } = await api.patch(
        `${URLS.categoria_cardapio}${id}/`,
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

  async function novaCategoria(valorInput, promocional, modal) {
    try {
      const { data } = await api.post(URLS.categoria_cardapio, {
        nome: valorInput,
        status: false,
        em_promocao: promocional,
      })
      categorias.value.push(data)

      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Categoria cadastrada com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      modal.value.dialogRef.hide()
      return true
    } catch (e) {
      console.log(e)
      Notify.create({
        type: 'error',
        icon: '',
        iconColor: '#fff',
        message: 'Erro ao cadastrar categoria, tente novamente.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      return false
    }
  }

  function setCategoriaSelecionada(value) {
    categoriaSelecionada.value = value

  }

  function handleCategoria(value) {
    let id
    let categoriaData;
    if (Array.isArray(value)) {
      categoriaData = value[0]
      setCategoriaSelecionada(categoriaData)
    } else {
      categoriaData = value
      setCategoriaSelecionada(categoriaData)
    }



    // filterprodutosFromCategory(value, id)
  }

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

      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Grupo de complemento criado com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      modal.dialogRef.hide()
      clearComplementos()
      clearGpComplemento()
      await getGrupoComplementos()
    } catch (err) {
      if (err.response.data) {
        GLOBAL.printErrors(err.response.data)
      } else {
        Notify.create({
          type: 'error',
          icon: '',
          iconColor: '#fff',
          message: 'Erro ao criar grupo de complemento, tente novamente.',
          position: 'top-right',
          timeout: 2000,
          html: true,
        })
      }
    }
  }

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
      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Preço promocional atualizado com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      return data.value
    } catch (err) {
      Notify.create({
        type: 'error',
        icon: '',
        iconColor: '#fff',
        message: 'Erro ao tentar atualizar, tente novamente.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      return err
    }
  }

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

      Notify.create({
        type: 'success',
        icon: '',
        iconColor: '#fff',
        message: 'Grupo de complemento editado com sucesso.',
        position: 'top-right',
        timeout: 2000,
        html: true,
      })
      // clearComplementos()
      // clearGpComplemento()
      modal.dialogRef.hide()
    } catch (err) {
      if (err.response.data) {
        GLOBAL.printErrors(err.response.data)
      } else {
        Notify.create({
          type: 'error',
          icon: '',
          iconColor: '#fff',
          message: 'Erro ao editar grupo de complemento, tente novamente.',
          position: 'top-right',
          timeout: 2000,
          html: true,
        })
      }
    }
  }

  // Cleaning STATES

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



  return {
    categoriaSelecionada,
    produtosPorCategoria,
    produtos,
    handleCategoria,
    isLoading,
    getProdutos,
    setProdutos,
    getCategorias,
    setCategorias,
    categorias,
    novaCategoria,
    setCategoriaSelecionada,
    setNovoProduto,
    getItemProduto,
    itemProduto,
    setProdutoEditado,
    changeStatusProduto,
    changeStatusCategoria,
    inputModels,
    gruposComplementos,
    setGruposComplementos,
    getGrupoComplementos,
    inputGrupoComplemento,
    setNovoGrupoComplemento,
    changePrecoPromocional,
    clearInputModels,
    complementos,
    novoGrupoComplemento,
    editarGrupoComplemento,
    categoriaComProdutos,
    clearComplementos,
    clearGpComplemento,
    categoriaComProdutosOrganizados


  }
})
