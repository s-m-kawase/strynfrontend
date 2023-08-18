import { defineStore } from 'pinia'
import { api, axiosController } from 'src/boot/axios'
import { nextTick, ref, watch } from 'vue'
import { Cookies, Notify, LoadingBar } from 'quasar'
import JsCookie from 'js-cookie'

const tokenOpt = {
  secure: process.env.HTTPS_MODE,
  // expires: '30m 0',
  path: '/',
}

const refreshTokenOpt = {
  secure: process.env.HTTPS_MODE,
  path: '/'
  // expires: '30m 0',
}

export const useAuthStore = defineStore('auth', () => {
  const returnUrl = ref('/')
  const TOKEN = Cookies.get('NDT_TOKEN')
  const REFRESH_TOKEN = Cookies.get('NDT_REFRESH_TOKEN')

  const user = ref({
    access: TOKEN && TOKEN,
    refresh: REFRESH_TOKEN && REFRESH_TOKEN,
  })

  watch(
    () => user.value?.access,
    () => {
      const TOKEN = user.value?.access
      api.defaults.headers.Authorization = `Bearer ${TOKEN}`
      TOKEN && Cookies.set('NDT_TOKEN', TOKEN, tokenOpt)
    }
  )

  async function login(username, password) {
    try {
      const request = await api.post(`token/`, { password, username })
      user.value = request.data
      console.log(request.data)
      const TOKEN = user.value?.access
      const REFRESH_TOKEN = user.value?.refresh

      REFRESH_TOKEN &&
        Cookies.set('NDT_REFRESH_TOKEN', REFRESH_TOKEN, refreshTokenOpt)
      TOKEN && Cookies.set('NDT_TOKEN', TOKEN, tokenOpt)

      Cookies.get('cliente_nao_identificado') &&
        Cookies.remove('cliente_nao_identificado')
      
      Cookies.get('usuario_novo') && Cookies.remove('usuario_novo')

      return true
    } catch (e) {
      console.log(e)
      Notify.create({
        type: 'error',
        message: `Usuario ou senha invalidos`,
        position: 'top-right',
        timeout: 1000,
        html: true,
      })

      return false
    }
  }

  async function refreshToken() {
    try {
      console.warn('Tentando atualizar o TOKEN')
      const { data } = await api.post(`token/refresh/`, {
        refresh: user.value.refresh,
      })
      user.value.access = data.access

      console.warn('TOKEN Atualizado com sucesso')
      return user.value.access
    } catch (e) {
      console.error('Erro ao atualizar o TOKEN')
      logout()
    }
  }

  async function logout() {

    user.value = {
      access: null,
      refresh: null,
    }
    await nextTick()
    // axiosController.abort()
    LoadingBar.stop()
    JsCookie.remove('NDT_REFRESH_TOKEN',{path: '/'})
    JsCookie.remove('NDT_TOKEN', {path: '/'})
    JsCookie.remove('id_pedido', {path: '/'})
    await nextTick()
    
  }

  return { user, returnUrl, login, logout, refreshToken, TOKEN }
})
