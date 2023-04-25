import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'
import GLOBAL from 'src/utils/GLOBAL'
import { NotifyError, NotifySucess } from 'src/boot/Notify'

export const useCategoriasStore = defineStore('categoriasStore', () => {
  const { URLS } = api.defaults

  const categorias = ref([])
  const categoriaSelecionada = ref(null)
  const primeiraOpcaoSelect = {
    id: 0,
    nome: 'Todas as categorias',
    status: false,
    em_promocao: false,
  }

  const inputsCategoria = ref({
    tituloCategoria: '',
    status: false,
    em_promocao: false,
  })

  async function setCategorias(value) {
    categorias.value = [primeiraOpcaoSelect]
    categorias.value = [...categorias.value, ...value]
  }

  /**
   * @summary Função que recebe as categorias da API
   */
  async function getCategorias() {
    try {
      const { data } = await api.get(
        `${URLS.categoria_cardapio}?meus_cardapios=true`,
        {
          method: 'GET',
        }
      )
      setCategorias(data.results)
      return data.value
    } catch (e) {
      return e
    }
  }

  async function changeStatusCategoria(id, state) {
    try {
      const formData = new FormData()
      formData.append('status', state)
      const { data } = await api.patch(
        `${URLS.categoria_cardapio}${id}/`,
        formData,
        {
          headers: { 'Content-type': 'multipart/form-data' },
        }
      )
      return data.value
    } catch (err) {
      return err
    }
  }

  async function novaCategoria(modal) {
    try {
      const { data } = await api.post(
        URLS.categoria_cardapio,
        inputsCategoria.value
      )
      categorias.value.push(data)
      NotifySucess('Categoria cadastrada com sucesso.')
      modal.value.dialogRef.hide()
      clearCategoriaState()
      return true
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao cadastrar categoria, tente novamente.')

      return false
    }
  }

  function handleCategoria(value) {
    let id
    let categoriaData
    if (Array.isArray(value)) {
      categoriaData = value[0]
      setCategoriaSelecionada(categoriaData)
    } else {
      categoriaData = value
      setCategoriaSelecionada(categoriaData)
    }
  }

  function setCategoriaSelecionada(value) {
    categoriaSelecionada.value = value
  }

  /**
   * @summary Edita a categoria escolhida
   * @param {*} id
   */

  async function editarCategoria(id) {
    try {
      const { data } = await api.patch(
        `${URLS.categoria_cardapio}${id}/`,
        inputsCategoria.value
      )
      NotifySucess('Categoria editada com sucesso.')
      return true
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao cadastrar categoria, tente novamente.')

      return false
    }
  }

  /**
   * @summary Remove a categoria escolhida
   * @param {*} id
   * @returns
   */
  async function removerCategoria(id) {
    console.log(id)
    try {
      const { data } = await api.delete(
        `${URLS.categoria_cardapio}${id}?no_loading`
      )
      NotifySucess('Categoria removida com sucesso.')
      return true
    } catch (e) {
      console.log(e)
      NotifyError('Erro ao cadastrar categoria, tente novamente.')

      return false
    }
  }

  function clearCategoriaState() {
    inputsCategoria.value = {
      tituloCategoria: '',
      status: false,
      em_promocao: false,
    }
  }

  return {
    categorias,
    categoriaSelecionada,
    novaCategoria,
    handleCategoria,
    setCategoriaSelecionada,
    getCategorias,
    setCategorias,
    changeStatusCategoria,
    removerCategoria,
    inputsCategoria,
    editarCategoria,
  }
})
