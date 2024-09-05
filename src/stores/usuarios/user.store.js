import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { API_URL, api } from 'src/boot/axios'
import { useAxios } from '@vueuse/integrations/useAxios'
import { useUsuarioStore } from './usuarios.store'
import { Cookies } from 'quasar'
import axios from 'axios'

const { URLS } = api.defaults

export const useUserStore = defineStore('userStore', () => {
  const user = ref({ id: null })
  const isLoading = ref(false)
  const usuarios = useUsuarioStore()
  const userProfile = ref({})

  const userFoto = computed(() => {
    const item = usuarios.usuarios.filter((u) => u?.id === user.value?.id)[0]
    const foto = item?.foto
    return foto
  })

  const groupsNames = computed(() =>
    user.value?.groups?.map(({ name }) => name.toLowerCase())
  )

  async function getUser() {
    isLoading.value = true
    user.value = []
    const TOKEN = Cookies.get('STRYN_TOKEN')

    try {
      const { data } = await axios.get(URLS.user, {
        baseURL: API_URL,
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      })
      if (data) {
        setUser(data)
        // getProfile()
        return data
      } else {
        return Promise.reject()
      }
    } catch (e) {
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function getProfile() {
    const id = user.value?.id
    if (!id) return
    try {
      const { data, error } = await useAxios(
        `${URLS.profile}?user__id=${id}`,
        { method: 'GET' },
        api
      )

      userProfile.value = data.value[0]
      return data.value
    } catch (e) {
      console.log(e)
      return e
    }
  }

  async function getUserById(id) {
    const { data, error } = await useAxios(
      URLS.usuario + id,
      { method: 'GET' },
      api
    )

    try {
      return data.value
    } catch (e) {
      return error
    }
  }

  function setUser(value) {
    user.value = value
  }

  async function setProfile(value) {
    userProfile.value = value
    const id = userProfile.value.id
    if (!id) return
    try {
      api.patch(`${URLS.profile}${id}`, userProfile.value)
    } catch (e) {
      console.log(e)
    }
  }

  function $reset() {
    user.value = {}
  }



  return {
    $reset,
    getUser,
    getProfile,
    getUserById,
    setUser,
    setProfile,
    user,
    userFoto,
    userProfile,
    groupsNames,
  }
})
