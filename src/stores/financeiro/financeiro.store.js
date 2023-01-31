import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const { URLS } = api.defaults

export const useFinanceiroStore = defineStore('financeiroStore', () => {

  const temRepasse = ref(false)



  return { temRepasse }
})
