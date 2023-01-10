import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const itensCardapio = ref(null)
  const categorias = ref(null)
  const isLoading = ref(false)

  function setCardapio(value) {
    itensCardapio.value = value
  }

  function setCategorias(value) {
    categorias.value = value
  }

  async function getCardapio() {
    try {
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      setCardapio(data)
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


  return { itensCardapio, isLoading, getCardapio, setCardapio, getCategorias, setCategorias, categorias }
})
