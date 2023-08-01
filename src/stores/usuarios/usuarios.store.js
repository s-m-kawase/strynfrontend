import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { api } from 'src/boot/axios'
// const BACKEND_URL = process.env.BACKEND_URL
import { useUserStore } from './user.store'

const { URLS } = api.defaults

export const useUsuarioStore = defineStore('usuarioStore', () => {
  const usuarios = ref([])
  const cliente = ref({})
  const novoCliente = ref({
    nome_cliente: '',
    cpf: '',
    celular: '',
    email: '',
    username:'',
    password: '',
  
  })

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

  async function getCliente() {
    try {
      const { data } = await api.get(`${URLS.clientes}usuario_logado/`)
      setCliente(data)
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


  function setCliente(value) {
    cliente.value = value
  }

  function setUsuarios(value) {
    usuarios.value = value
  }

  function $reset() {
    usuarios.value = []
  }
  return {
    getCliente,
    getUsuarios,
    setUsuarios,
    usuarios,
    cliente,
    $reset,
    createUser,
    novoCliente,
    errors
  }
})
