import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useCardapioStore = defineStore('cardapioStore', () => {
  const itensCardapio = ref(null)
  const isLoading = ref(false)

  function setCardapio(value) {
    itensCardapio.value = value
  }

  async function getCardapio() {
    try {
      const { data } = await api.get(URLS.cardapio, { method: 'GET' })
      console.log(data)
      setCardapio(data.value)
      return data.value
    } catch (e) {
      return e
    }
  }

  return { itensCardapio, isLoading, getCardapio, setCardapio }
})
