import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import {ref} from "vue";

export const useTempoPedidoStore = defineStore("tempoPedidoStore", () => {

  const inputsTempoPedido = ref({
    tempo_ideal: '',
    tempo_medio: '',
    tempo_limite: '',
  })

  return {
    inputsTempoPedido,
  }

});
