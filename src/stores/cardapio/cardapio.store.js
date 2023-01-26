import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const categorias = ref([])
  const isLoading = ref(false)
  const produtos = ref([])
  const produtosPorCategoria = ref([])
  const categoriaSelecionada = ref('')
  const itemProduto = ref({});
  const formData = new FormData()


  function setPodutos(value, id) {
    produtos.value = value
    filterprodutosFromCategory(value, id);

  }

  async function setItemProduto(value) {
    itemProduto.value = {
      categoria: value.categoria,
      nome: value.nome,
      descricao: value.descricao,
      preco: value.status_venda,
      status_venda: false,
      foto: value.foto,
      codigo_item: value.codigo_item
    }
  }

  function filterprodutosFromCategory(dadoSelect, id) {
    produtosPorCategoria.value = produtos.value.filter(
      (prato) => prato.categoria === id
    )

  }

  function setCategorias(value) {
    categorias.value = value

  }

  async function getProdutos(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setPodutos(data, id)
      return data.value
    } catch (e) {
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function getItemProduto(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.cardapio}${id}`, { method: 'GET' })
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
      setCategorias(data)
      return data.value
    }
    catch (e) {
      return e
    }
  }

  async function novaCategoria(valorInput) {
    try {
      const { data } = await api.post(URLS.categoria_cardapio, {
        nome: valorInput,
        status: false
      })
      categorias.value.push(data)

      return true
    }
    catch (e) {

      return false
    }

  }

  function setCategoriaSelecionada(value) {
    categoriaSelecionada.value = value
  }



  async function setNovoPrato(obj, id) {
    formData.append("categoria", id)
    formData.append("nome", obj.nome);
    formData.append("descricao", obj.descricao);
    formData.append("preco", obj.preco);
    formData.append("foto", obj.foto);
    formData.append("codigo_item", obj.codigo_item);
    try {
      const { data } = await api.post(URLS.cardapio, formData, {
        headers: { "Content-type": "multipart/form-data" }
      })
      await getProdutos(id)

      return true
    }
    catch (e) {

      return false
    }

  }

  function handleCategoria(value) {
    setCategoriaSelecionada(value.nome)
    const id = value.id
    if (id) filterprodutosFromCategory(value, id);
  }

  return { categoriaSelecionada, produtosPorCategoria, produtos, handleCategoria, isLoading, getProdutos, setPodutos, getCategorias, setCategorias, categorias, novaCategoria, setCategoriaSelecionada, setNovoPrato, getItemProduto, itemProduto }
})
