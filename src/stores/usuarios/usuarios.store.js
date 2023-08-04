import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { api } from 'src/boot/axios'
// const BACKEND_URL = process.env.BACKEND_URL
import { useUserStore } from './user.store'
import { useAuthStore } from 'stores/auth.store'


export const useUsuarioStore = defineStore('usuarioStore', () => {
  const { URLS } = api.defaults

  const usuarios = ref([])
  const usuarioLogado = ref({})
  const novoCliente = ref({
    nome_cliente: '',
    cpf: '',
    celular: '',
    email: '',
    username:'',
    password: '',
  
  })


  const authStore = useAuthStore()

 

  const errors = ref(null)

  async function getUsuarios() {
    try {
      const { data } = await api.get(URLS.fotoUsuario)
      const usuarios = data.map((i) => {
        i.foto = i.profile?.foto
        return i
      })
      setUsuarios(usuarios)
      return usuarios
    } catch (e) {
      console.log(e)
      return e
    }
  }

  async function getUsuarioLogado() {
    if(!authStore.user.access) return
    try {
      const { data } = await api.get(`${URLS.usuarios}usuario_logado/`)
      setUsuarioLogado(data)
      return usuarios
    } catch (e) {
      console.log(e)
      return e
    }
  }

  async function createUser() {
    try {
      const { data } = await api.post(URLS.clientes, {
        usuario:{
          username: novoCliente.value.username,
          password: novoCliente.value.password,
        },
        nome_cliente: novoCliente.value.nome_cliente,
        cpf: novoCliente.value.cpf,
        celular: novoCliente.value.celular,
        email: novoCliente.value.email,

      })


      return data
    } catch (e) {
      console.log(e)
      errors.value = e.response.data
      return e
    }
  }


  function setUsuarioLogado(value) {
    usuarioLogado.value = value
  }

  function setUsuarios(value) {
    usuarios.value = value
  }

  function $reset() {
    usuarios.value = []
  }
  return {
    getUsuarioLogado,
    getUsuarios,
    setUsuarios,
    usuarios,
    usuarioLogado,
    $reset,
    createUser,
    novoCliente,
    errors
  }
})
