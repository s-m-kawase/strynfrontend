import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { api } from 'src/boot/axios'
// const BACKEND_URL = process.env.BACKEND_URL
import { useUserStore } from './user.store'
import { useAuthStore } from 'stores/auth.store'
import { fi } from 'date-fns/locale'
import { NotifyError, NotifySucess } from 'boot/Notify'
import { Cookies } from 'quasar'

export const useUsuarioStore = defineStore('usuarioStore', () => {
  const { URLS } = api.defaults

  const usuarios = ref([])
  const usuarioLogado = ref({})
  const userInteraction = ref(false)

  const novoCliente = ref({
    nome_cliente: '',
    cpf: '',
    celular: '',
    email: '',
    username: '',
    password: '',
  })

  const superGroups = ['Administrador (Acesso completo)']

  const user = computed(() => usuarioLogado.value?.usuario)

  const groupsNames = computed(() =>
    usuarioLogado.value?.usuario.groups?.map(({ name }) => name.toLowerCase())
  )

  const senha = ref({
    senha_atual: '',
    nova_senha: '',
  })
  const isLoading = ref(false)
  const authStore = useAuthStore()

  const errorsObj = ref()

  function limparCamposRegistro() {
    novoCliente.value = {
      nome_cliente: '',
      cpf: '',
      celular: '',
      email: '',
      username: '',
      password: '',
    }
  }

  async function getUsuarios() {
    try {
      isLoading.value = true
      const { data } = await api.get(URLS.fotoUsuario)
      const usuarios = data.map((i) => {
        i.foto = i.profile?.foto
        return i
      })
      setUsuarios(usuarios)
      return usuarios
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao buscar usuários')
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function getUsuarioLogado() {
    if (!authStore.user?.access) return
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.usuarios}usuario_logado/`)
      setUsuarioLogado(data)
      return data
    } catch (e) {
      console.log(e)
      isLoading.value = false
      NotifyError('Erro ao buscar usuário logado')

      return e
    } finally {
      isLoading.value = false
    }
  }

  async function createUser() {
    try {
      isLoading.value = true
      const response = await api.post(URLS.clientes, {
        username: novoCliente.value.email,
        password: novoCliente.value.password,
        nome_cliente: novoCliente.value.nome_cliente,
        cpf: novoCliente.value.cpf,
        celular: novoCliente.value.celular,
        email: novoCliente.value.email,
        hash: Cookies.get('cliente_nao_identificado'),
      })

      if (!response.data.success) {
        errorsObj.value = response.data.error
        NotifyError('Não foi possível se cadastrar. Verifique os campos')
        return
      }

      limparCamposRegistro()
      return response
    } catch (error) {
      console.log(error)
      NotifyError('Erro ao criar usuário')
      isLoading.value = false
    } finally {
      isLoading.value = false
    }
  }

  async function solicitarRecuperacaoSenha(email) {
    try {
      isLoading.value = true
      const response = await api.post(`v1/users/reset_password/`, {
        email,
      })

      // if(!response.data.success){
      //   errorsObj.value = response.data.error
      //   NotifyError('Não foi possível concluir a solicitação')
      //   return
      // }
      errorsObj.value = null
      return response
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao recuperar senha')
      errorsObj.value = e
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function putNomeUsuario(novoNome) {
    console.log(usuarioLogado.value.usuario.username)
    try {
      isLoading.value = true
      const formData = new FormData()
      formData.append('nome_cliente', novoNome)
      const { data } = await api.put(
        `${URLS.usuarios}${usuarioLogado.value.usuario.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getUsuarioLogado()
      NotifySucess('Nome alterado com sucesso')
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar dado do usuário')
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function putEmailUsuario(novoEmail) {
    try {
      isLoading.value = true
      const formData = new FormData()
      formData.append('email', novoEmail)
      const { data } = await api.put(
        `${URLS.usuarios}${usuarioLogado.value.usuario.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getUsuarioLogado()
      NotifySucess('Email alterado com sucesso')
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar dado do usuário')
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function alterarUserName(novoUsername) {
    try {
      isLoading.value = true
      const formData = new FormData()
      formData.append('username', novoUsername)
      const { data } = await api.put(
        `${URLS.usuarios}${usuarioLogado.value.usuario.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getUsuarioLogado()
      NotifySucess('Username alterado com sucesso')
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar dado do usuário')
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function trocarFotoPerfil(foto) {
    try {
      isLoading.value = true
      const formData = new FormData()
      formData.append('foto_perfil', foto)
      const { data } = await api.put(
        `${URLS.usuarios}${usuarioLogado.value.usuario.id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      await getUsuarioLogado()
      NotifySucess('Foto alterada com sucesso')
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar foto do usuário')
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function alterarSenhaUsuario(senhaAtual, senhaNova) {
    try {
      isLoading.value = true
      const { data } = await api.put(
        `${URLS.usuarios}${usuarioLogado.value.usuario.id}/alterar_senha/`,
        {
          senha_atual: senhaAtual,
          senha_nova: senhaNova,
        }
      )
      NotifySucess('Senha alterada com sucesso')
      return data
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao alterar senha do usuário', e)
      return e
    } finally {
      isLoading.value = false
    }
  }

  async function redefinirSenhaUsuario(uid, token, newPassword, reNewPassword) {
    try {
      const response = await api.post(`v1/users/reset_password_confirm/`, {
        uid,
        token,
        new_password: newPassword,
        re_new_password: reNewPassword,
      })
      return response
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao redefinir senha do usuário', e)
      return e
    } finally {
      isLoading.value = false
    }
  }

  function setUsuarioLogado(value) {
    usuarioLogado.value = value
  }

  function setUsuarios(value) {
    usuarios.value = value
  }

  function addEventUserInteraction() {
    document.addEventListener('click', () => {
      userInteraction.value = true
    })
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
    errorsObj,
    putNomeUsuario,
    putEmailUsuario,
    trocarFotoPerfil,
    alterarSenhaUsuario,
    isLoading,
    solicitarRecuperacaoSenha,
    alterarUserName,
    redefinirSenhaUsuario,
    user,
    superGroups,
    userInteraction,
    addEventUserInteraction,
  }
})
