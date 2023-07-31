import { boot } from 'quasar/wrappers'
import axios from 'axios'
import { useAuthStore } from 'src/stores/auth.store'
import { Cookies } from 'quasar'



const API_URL = process.env.API_URL
const TOKEN = Cookies.get('NDT_TOKEN')
console.log(TOKEN, 'TOKEN')
const axiosController = new AbortController()
const api = axios.create({
  baseURL: API_URL,
  signal: axiosController.signal,
  headers: {
    Authorization: TOKEN ? `Bearer ${TOKEN}` : '',
  },

  URLS: {
    itens_cardapio: 'item_cardapio/',
    categoria_cardapio: 'categoria_cardapio/',
    cardapio_com_ordem: 'cardapio_com_ordem/', // para pegar as ordens das categorias do cardápio
    grupo_complemento: 'grupo_complemento/',
    ordem_cardapio: 'ordem_categoria_cardapio/', // para editar as ordens das categorias do cardápio
    complemento: 'complemento/',
    pedidos: 'pedido/',
    restaurante: 'restaurante/',
    cardapios: 'cardapio/',
    item_pedido: 'item_pedido/',
    item_complemento: 'item_complemento/',
    clientes: 'cliente/',
    cupom: 'cupom/',
    pagamentos: 'pagamento/',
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
