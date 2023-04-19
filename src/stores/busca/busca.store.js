import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'

const { URLS } = api.defaults

export const useBuscaStore = defineStore('buscaStore', () => {
  const busca = ref([])

  return {
    busca,
  }
})
