import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import {ref} from "vue";

const { URLS } = api.defaults

export const useTempoPedidoStore = defineStore("tempoPedidoStore", () => {

  const inputsTempoPedido = ref({
    tempo_ideal: '',
    tempo_medio: '',
    tempo_limite: '',
  })

  const salvarTempoPedido = async (tempoPedido) => {
    try {
      const { data } = await api.post(`${URLS.restaurante}`, {
        tempo_ideal: tempoPedido.tempo_ideal,
        tempo_medio: tempoPedido.tempo_medio,
        tempo_limite: tempoPedido.tempo_limite,
      })
      console.log(data)
    } catch (err) {
      console.log(err)
    }
  }

  return {
    inputsTempoPedido,
    salvarTempoPedido
  }

});
