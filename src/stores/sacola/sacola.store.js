import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'



export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults
  const sacola = ref([])

  return {
    sacola,
  }
})
