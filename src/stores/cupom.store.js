import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'
import { NotifyError } from 'boot/Notify'

const { URLS } = api.defaults

export const useCupomStore = defineStore('cupomStore', () => {
  const isLoading = ref(false)
  const inputsCupom = ref({
    nome: '',
    desconto: '',
    validade: '',
  })

  const salvarTempoPedido = async (tempoPedido, idRestaurante) => {
    try {
      isLoading.value = true
      const { data } = await api.patch(`${URLS.restaurante}${idRestaurante}/`, {
        tempo_ideal: tempoPedido.tempo_ideal,
        tempo_medio: tempoPedido.tempo_medio,
        tempo_limite: tempoPedido.tempo_limite,
      })
      return data
    } catch (err) {
      NotifyError('Erro ao salvar tempo de pedido', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  const salvarCupom = async (cupom, idRestaurante) => {
    try {
      isLoading.value = true
      const { data } = await api.patch(`${URLS.restaurante}${idRestaurante}/`, {
        nome: cupom.nome,
        desconto: cupom.desconto,
        validade: cupom.validade,
      })
      return data
    } catch (err) {
      NotifyError('Erro ao salvar cupom', err)
      console.log(err)
    } finally {
      isLoading.value = false
    }
  }

  return {
    inputsCupom,
    salvarCupom,
    isLoading,
  }
})
