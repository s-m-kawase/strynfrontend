import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const produtos = ref(null)
  const categorias = ref([])
  const item = ref([]);
  const isLoading = ref(false)
  const pratos = ref([])
  const pratosPorCategoria = ref([])
  const categoriaSelecionada = ref('')

  function setProdutos(value) {
    produtos.value = value
  }

  function setCategorias(value) {
    categorias.value = value
  }

  async function getProdutos(id) {
    console.log('oi')
    try {
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setProdutos(data)
      return data.value
    } catch (e) {
      return e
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

  const handleCategoria = (value) => {
    const id = value.id
    pratosPorCategoria.value = pratos.value.filter(
      (prato) => prato.categoria === id
    )
    setCategoriaSelecionada(value.nome)


  }

  return { categoriaSelecionada, pratosPorCategoria, pratos, handleCategoria, produtos, isLoading, getProdutos, setProdutos, getCategorias, setCategorias, categorias, novaCategoria, setCategoriaSelecionada }
})
