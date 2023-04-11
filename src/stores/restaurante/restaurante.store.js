import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref, onMounted } from 'vue'

const { URLS } = api.defaults

export const useRestauranteStore = defineStore('restauranteStore', () => {
  const restaurante = ref({})

  async function getRestaurante() {
    try {
      const { data } = await api.get(`${URLS.restaurante}`, {
        method: 'GET',
      })
      setRestaurante(data.results)
      return data.value
    } catch (e) {
      return e
    }
  }

  function setRestaurante(value) {
    restaurante.value = value[0]
  }

  onMounted(async () => {
    await getRestaurante()
  })

  return {
    restaurante,
  }
})
