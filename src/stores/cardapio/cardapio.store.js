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
  const produtosPorCategoria = ref([])
  const categoriaSelecionada = ref('')
  const itemProduto = ref({});
  const { modalCategoriaCreateIsOpen } = storeToRefs(useCardapioStore())

  const inputModels = ref({
    categoria: null,
    nome: '',
    descricao: '',
    preco: null,
    status_venda: false,
    foto: null,
    codigo_item: '',
    tamanho_fome: 'Não se aplica',
    grupo_complemento: {
      nome: '',
      obrigatoriedade: true,
      quantidade: 10,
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



  async function setProdutos(value, id) {
    produtos.value = await value
    filterprodutosFromCategory(value, id);
  }

  async function setItemProduto(obj) {

    itemProduto.value = {
      id: obj.id,
      categoria: obj.categoria,
      nome: obj.nome,
      descricao: obj.descricao,
      preco: obj.preco,
      status_venda: false,
      foto: obj.foto,
      codigo_item: obj.codigo_item
    }
  }

  function filterprodutosFromCategory(dadoSelect, id) {

    produtosPorCategoria.value = produtos.value.filter(
      (prato) => {
        return prato.categoria.id === id
      }
    )
    return produtosPorCategoria.value
  }

  function setCategorias(value) {
    categorias.value = value

  }

  async function getProdutos(id) {
    console.log(id)
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.itens_cardapio, { method: 'GET' })
      await setProdutos(data, id)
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
      console.log(data)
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
      setCategorias(data)
      return data.value
    }
    catch (e) {
      return e
    }
  }



  async function editarProduto(id) {
    try {
      const formData = new FormData()
      formData.append("categoria", itemProduto.value.categoria)
      formData.append("nome", itemProduto.value.nome);
      formData.append("descricao", itemProduto.value.descricao);
      formData.append("preco", itemProduto.value.preco);
      // formData.append("foto", itemProduto.value.foto);
      formData.append("codigo_item", itemProduto.value.codigo_item);
      formData.append("status_venda", itemProduto.value.status_venda);
      const { data } = await api.patch(`${URLS.itens_cardapio}${id}/`, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })
      await getProdutos(itemProduto.value.categoria)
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
    categoriaSelecionada.value = value
  }



  async function setNovoPrato(obj, id, categoriaAtual) {

    const formData = new FormData()
    formData.append("categoria", JSON.stringify(obj.categoria.id))
    formData.append("nome", obj.nome);
    formData.append("descricao", obj.descricao);
    formData.append("preco", obj.preco);
    formData.append("foto", obj.foto);
    formData.append("codigo_item", obj.codigo_item);
    try {
      const { data } = await api.post(URLS.itens_cardapio, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })

      produtosPorCategoria.value.unshift(data)
      await getProdutos(categoriaAtual.id)
      handleCategoria(obj.categoria)
      return data
    }
    catch (e) {

      return data
    }

  }

  function handleCategoria(value) {
    setCategoriaSelecionada(value)
    const id = value.id
    if (id) filterprodutosFromCategory(value, id);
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

  return { categoriaSelecionada, produtosPorCategoria, produtos, handleCategoria, isLoading, getProdutos, setProdutos, getCategorias, setCategorias, categorias, novaCategoria, setCategoriaSelecionada, setNovoPrato, getItemProduto, itemProduto, editarProduto, changeStatus, inputModels }
})
