import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref, onMounted } from 'vue'
import { NotifyError } from 'boot/Notify'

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

  async function trocarFotoAvatar(foto) {
    try {
      const formData = new FormData()
      formData.append('logo', foto)
      const { data } = await api.patch(
        `${URLS.restaurante}${restaurante.value?.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getRestaurante()
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar avatar do restaurante', e)
      return e
    }
  }

  async function trocarFotoCapa(foto) {
    try {
      const formData = new FormData()
      formData.append('baner', foto)
      const { data } = await api.patch(
        `${URLS.restaurante}${restaurante.value?.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getRestaurante()
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar avatar do restaurante', e)
      return e
    }
  }

  return {
    restaurante,
    getRestaurante,
    trocarFotoAvatar,
    trocarFotoCapa,
  }
})
