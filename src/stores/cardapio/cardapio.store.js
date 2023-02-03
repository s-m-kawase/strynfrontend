import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'



const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {

  const categorias = ref([])
  const isLoading = ref(false)
  const produtos = ref([])
  const gruposComplementos = ref([]);
  const produtosPorCategoria = ref([])
  const categoriaSelecionada = ref('')
  const itemProduto = ref({});
  const { modalCategoriaCreateIsOpen } = storeToRefs(useCardapioStore())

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
    grupo_complemento: {
      nome: '',
      obrigatoriedade: true,
      quantidade_minima: 1,
      quantidade_maxima: 10,
      complemento: {
        nome: '',
        codigo_complemento: '',
        descricao: '',
        preco: null,
        foto: null,
        status_venda: false,
      },
    },
  })


  /* Funções de get */

  async function getProdutos(id) {
    console.log(id)
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.itens_cardapio, { method: 'GET' })
      await setProdutos(data.results, id)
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
      const { data } = await api.get(URLS.grupo_complemento, { method: 'GET' })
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
      const { data } = await api.get(`${URLS.itens_cardapio}${id}`, { method: 'GET' })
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
    }
    catch (e) {
      return e
    }
  }



  /* Funções de setter */

  async function setProdutos(value, id) {
    produtos.value = await value
    filterprodutosFromCategory(value, id);
  }

  async function setGruposComplementos(value) {
    gruposComplementos.value = value


  }



  function filterprodutosFromCategory(dadoSelect = null, id) {
    console.log(id, 'asbjhdgashjdgjh')
    produtosPorCategoria.value = produtos.value.filter(
      (prato) => {
        return prato.categoria[0] === id
      }
    )
    return produtosPorCategoria.value
  }

  async function setItemProduto(obj) {
    // const { id, categoria_read, grupo_complemento, nome, descricao, preco, foto, tamanho_fome } = obj;
    itemProduto.value = {
      id: obj.id,
      categoriaId: obj.categoria.map(item => item),
      categoria: obj.categoria_read.map(item => item.nome),
      grupo_complementoId: obj.grupo_complemento.map(item => item),
      grupo_complemento: obj.grupo_complemento_read.map(item => item.nome),
      nome: obj.nome,
      descricao: obj.descricao,
      preco: obj.preco,
      foto: obj.foto,
      status_venda: obj.status_venda,
      tamanho_fome: obj.tamanho_fome
    }

  }

  async function setProdutoEditado(id) {
    try {
      const formData = new FormData()
      formData.append("categoria", itemProduto.value.categoriaId)
      formData.append("grupo_complemento", itemProduto.value.grupo_complementoId)
      formData.append("nome", itemProduto.value.nome);
      formData.append("descricao", itemProduto.value.descricao);
      formData.append("preco", itemProduto.value.preco);
      formData.append("foto", itemProduto.value.foto);
      formData.append("codigo_item", itemProduto.value.codigo_item);
      formData.append("status_venda", itemProduto.value.status_venda);
      formData.append("tamanho_fome", itemProduto.value.tamanho_fome);
      const { data } = await api.patch(`${URLS.itens_cardapio}${id}/`, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })

      console.log(itemProduto.value)

      await getProdutos(itemProduto.value.categoriaId)
      handleCategoria(itemProduto.value.categoria_read)

      return data.value
    }
    catch (err) {
      return err
    }

  }
  function setCategorias(value) {
    categorias.value = value

  }

  async function setNovoProduto(obj, id, categoriaAtual) {
    const formData = new FormData()
    formData.append("categoria", obj.categoria.map(item => item.id))
    formData.append("grupo_complemento", obj.grupo_complemento.map(item => item.id))
    formData.append("nome", obj.nome);
    formData.append("descricao", obj.descricao);
    formData.append("preco", obj.preco);
    formData.append("foto", obj.foto);
    formData.append("tamanho_fome", obj.tamanho_fome);
    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })
      produtos.value.unshift(data)
      handleCategoria(id)
      return data
    }
    catch (e) {

      return data
    }

  }



  async function setNovoGrupoComplemento(obj, id, categoriaAtual) {
    const formData = new FormData()
    formData.append("nome", obj.nome);
    formData.append("orbigatoriedade", obj.obrigatoriedade);
    formData.append("quantidade_minima", obj.quantidade_minima);
    formData.append("quantidade_maxima", obj.quantidade_minima);
    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })
      gruposComplementos.value.unshift(data.results)
      await getGrupoComplementos();
      return data.results
    }
    catch (e) {

      return data
    }

  }



  async function changeStatus(id, valor) {
    try {
      const formData = new FormData()
      formData.append("status_venda", valor);
      const { data } = await api.patch(`${URLS.itens_cardapio}${id}/`, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })
      return data.value
    }
    catch (err) {
      return err
    }
  }



  async function novaCategoria(valorInput) {
    try {
      const { data } = await api.post(URLS.categoria_cardapio, {
        nome: valorInput,
        status: false
      })
      categorias.value.push(data)
      modalCategoriaCreateIsOpen.value = false

      return true
    }
    catch (e) {

      return false
    }

  }

  function setCategoriaSelecionada(value) {
    if (Array.isArray(value)) {
      categoriaSelecionada.value = value[0]
    } else {
      categoriaSelecionada.value = value
    }


  }



  function handleCategoria(value) {
    console.log(value)
    setCategoriaSelecionada(value)
    let id;
    if (Array.isArray(value)) {
      id = value[0].id;

    } else {
      id = value.id
    }


    if (id) filterprodutosFromCategory(value, id);
  }



  return {
    categoriaSelecionada,
    produtosPorCategoria,
    produtos, handleCategoria,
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
    changeStatus,
    inputModels,
    gruposComplementos,
    setGruposComplementos,
    getGrupoComplementos,
    inputGrupoComplemento,
    setNovoGrupoComplemento
  }
})
