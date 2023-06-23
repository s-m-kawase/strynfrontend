import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref, onMounted } from 'vue'


export const useRestauranteStore = defineStore('restauranteStore', () => {
  const { URLS } = api.defaults
  const restaurante = ref({})

  async function getRestaurante() {
    try {
      const { data } = await api.get(`${URLS.restaurante}`)
      setRestaurante(data.results)
      return data.value
    } catch (e) {
      console.log(e)
      return e
    }
  }

  function setRestaurante(value) {
    console.log(value)
    restaurante.value = value[0]
  }



  return {
    restaurante,
    getRestaurante
  }
})
