import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const produtos = ref(null)
  const categorias = ref([])
  const isLoading = ref(false)
  const pratos = ref([])
  const pratosPorCategoria = ref([])
  const categoriaSelecionada = ref('')
  const itemPrato = ref([]);
  const formData = new FormData()


  function setPratos(value, id) {
    pratos.value = value
    filterPratosFromCategory(value, id);

  }

  function filterPratosFromCategory(dadoSelect, id) {
    pratosPorCategoria.value = pratos.value.filter(
      (prato) => prato.categoria === id
    )

  }

  function setCategorias(value) {
    categorias.value = value

  }

  async function getPratos(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setPratos(data, id)
      return data.value
    } catch (e) {
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function getItemPrato(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setPratos(data, id)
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
      await getPratos(id)

      return true
    }
    catch (e) {

      return false
    }

  }

  function handleCategoria(value) {
    setCategoriaSelecionada(value.nome)
    const id = value.id
    if (id) filterPratosFromCategory(value, id);
  }

  return { categoriaSelecionada, pratosPorCategoria, pratos, handleCategoria, produtos, isLoading, getPratos, setPratos, getCategorias, setCategorias, categorias, novaCategoria, setCategoriaSelecionada, setNovoPrato }
})
