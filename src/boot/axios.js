import { boot } from 'quasar/wrappers'
import axios from 'axios'
import { useAuthStore } from 'src/stores/auth.store'
import { Cookies } from 'quasar'



const API_URL = process.env.API_URL
const TOKEN = Cookies.get('STRYN_TOKEN')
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
    usuarios: 'usuario/',
    permissoes: 'permission/',
  },
})

/**
 * quando response der errado faz uma tentativa de refresh token
 */
let tentativas = 0
async function tokenRefresh(error) {
  let token
  while (tentativas >= 1) {
    tentativas++
    token = await getToken(error)
  }
  if (!token) return error
}


api.interceptors.request.use(
  function (config) {
    window._url_method = config.method
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)

/**
 * Tenta atualizar o TOKEN pelo REFRESH
 */
async function getToken(error) {
  const authStore = useAuthStore()

  try {
    console.warn(`TOKEN INVALIDO ou VAZIO ${error}`)
    await authStore.refreshToken()
    error.config.headers.Authorization = `Bearer ${authStore.user?.access}`
    return await axios.request(error.config)
  } catch (e) {
    console.warn(`TOKEN Reject ${error}`)
    throw Promise.reject(error)
  }
}
api.interceptors.response.use(undefined, tokenRefresh)

// Add a request interceptor

export default boot(({ app }) => {
  app.config.globalProperties.$axios = api
  app.config.globalProperties.$api = api
  app.config.globalProperties.$API_URL = API_URL
})

export { api, API_URL, axiosController }
