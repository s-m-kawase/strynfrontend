import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTelaLoginStore = defineStore('tela_login', () => {
  const typeScreen = ref('login')
  const setTypeScreen = (type) => {
    typeScreen.value = type
  } 
  return {
    typeScreen,
    setTypeScreen,
  }
})
