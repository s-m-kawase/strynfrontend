import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const itensCardapio = ref(null)
  const categorias = ref([])
  const isLoading = ref(false)

  function setItensCardapio(value) {
    itensCardapio.value = value
  }

  function setCategorias(value) {
    categorias.value = value
  }

  async function getItensCardapio(id) {
    try {
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setItensCardapio(data)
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


  return { itensCardapio, isLoading, getItensCardapio, setItensCardapio, getCategorias, setCategorias, categorias, novaCategoria }
})
