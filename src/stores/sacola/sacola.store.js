import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'

const { URLS } = api.defaults

export const useSacolaStore = defineStore('sacolaStore', () => {
  const sacola = ref([])

  return {
    sacola,
  }
})
