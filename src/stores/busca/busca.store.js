import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'



export const useBuscaStore = defineStore('buscaStore', () => {
  const { URLS } = api.defaults
  const busca = ref([])

  return {
    busca,
  }
})
