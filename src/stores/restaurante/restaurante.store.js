import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref, onMounted } from 'vue'
import { NotifyError } from 'boot/Notify'

export const useRestauranteStore = defineStore('restauranteStore', () => {
  const { URLS } = api.defaults
  const restaurante = ref({})

  async function getRestaurante(id) {
    try {
      const { data } = await api.get(
        `${id ? `${URLS.restaurante}?restaurante=${id}` : URLS.restaurante}`
      )
      const isArray = Array.isArray(data.results)
      setRestaurante(isArray ? data.results[0] : data)
      return data.value
    } catch (e) {
      console.log(e)
      return e
    }
  }

  function setRestaurante(value) {
    restaurante.value = value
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

  async function setLinkRestaurante(link) {
    try {
      const { data } = await api.patch(
        `${URLS.restaurante}${restaurante.value?.id}/`,
        {
          link_restaurante: link,
        }
      )
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao definir link do restaurante', e)
      return e
    }
  }

  return {
    restaurante,
    getRestaurante,
    trocarFotoAvatar,
    trocarFotoCapa,
    setLinkRestaurante
  }
})
