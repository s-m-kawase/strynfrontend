import { boot } from 'quasar/wrappers'
import axios from 'axios'
import { useAuthStore } from 'src/stores/auth.store'
import { Cookies } from 'quasar'

const API_URL = process.env.API_URL
const TOKEN = Cookies.get('NDT_TOKEN')
const axiosController = new AbortController()

const api = axios.create({
  baseURL: API_URL,
  signal: axiosController.signal,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },

  URLS: {
    itens_cardapio: 'item_cardapio/',
    categoria_cardapio: 'categoria_cardapio/',
    grupo_complemento: 'grupo_complemento/',
    complemento: 'complemento/',
    pedidos: 'pedido/',
    restaurante: 'restaurante/',
    cardapios: 'cardapio/',
  },
})

api.interceptors.request.use(
  function (config) {
    window._url_method = config.method
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)

// async function getToken(error) {
//   const authStore = useAuthStore()

//   if (error.response.status === 403) {
//     console.warn(`TOKEN INVALIDO ou VAZIO ${error}`)
//     await authStore.refreshToken()
//     error.config.headers.Authorization = `Bearer ${authStore.user.access}`
//     return await axios.request(error.config)
//   } else {
//     throw new Error(error)
//   }
// }

// api.interceptors.response.use(undefined, async function (error) {
//   return await getToken(error)
// })

// Add a request interceptor

export default boot(({ app }) => {
  app.config.globalProperties.$axios = api
  app.config.globalProperties.$api = api
  app.config.globalProperties.$API_URL = API_URL
})

export { api, API_URL, axiosController }
