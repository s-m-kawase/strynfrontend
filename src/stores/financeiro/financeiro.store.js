import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'



export const useFinanceiroStore = defineStore('financeiroStore', () => {
  const { URLS } = api.defaults

  const temRepasse = ref(false)



  return { temRepasse }
})
