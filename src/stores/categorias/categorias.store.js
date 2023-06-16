import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
import GLOBAL from 'src/utils/GLOBAL'
import { NotifyError, NotifySucess } from 'src/boot/Notify'

export const useCategoriasStore = defineStore('categoriasStore', () => {
  const { URLS } = api.defaults

  const { cardapios, ultimoCardapio } = storeToRefs(useCardapioStore())

  const categorias = ref([])
  const categoriaSelecionada = ref(null)
  const primeiraOpcaoSelect = {
    id: 0,
    nome: 'Todas as categorias',
    status: false,
    em_promocao: false,
  }
  const isLoading = ref(false)
  const itemCategoria = ref({})

  const inputsCategoria = ref({
    nome: '',
    status: false,
    em_promocao: false,
  })

  async function setCategoriaEditada(id, categoriaID, ultimoCardapio, modal) {
    try {
      const { data } = await api.patch(
        `${URLS.categoria_cardapio}${id}/?no_loading`,
        itemCategoria.value
      )
      if (!ultimoCardapio) return
      await getCategorias(ultimoCardapio.id)
      await modal.value.dialogRef.hide()
      NotifySucess('Categoria editada com sucesso.')
      return data.value
    } catch (err) {
      NotifyError('Erro ao editar categoria, tente novamente.')
      return err
    }
  }

  async function setCategorias(value) {
    categorias.value = [primeiraOpcaoSelect]
    categorias.value = [...categorias.value, ...value]
    categoriaSelecionada.value = categorias.value[0]
  }

  /**
   * @summary Função que recebe as categorias da API
   *
   */
  async function getCategorias(idCardapio) {
    try {
      const { data } = await api.get(
        `${URLS.categoria_cardapio}?cardapio=${idCardapio}`,
        {
          method: 'GET',
        }
      )
      await setCategorias(data.results)
      return data.value
    } catch (e) {
      NotifyError('Erro ao buscar categorias, tente novamente.')
      return e
    }
  }

  /**
   * @summary Função que recebe a categoria atual para edição a partir do id;
   * @param {*} id
   */
  async function getItemCategoria(id) {
    try {
      isLoading.value = true
      const { data } = await api.get(`${URLS.categoria_cardapio}${id}`, {
        method: 'GET',
      })

      setItemCategoria(data)

      return data.value
    } catch (e) {
      return e
    } finally {
      isLoading.value = false
    }
  }

  /**
   * @summary função que seta os valores da categoria atual em um objeto
   * @param {*} obj
   */
  async function setItemCategoria(obj) {
    console.log(obj, 'obj')
    itemCategoria.value = {
      id: obj.id,
      nome: obj.nome,
      status: obj.status,
      em_promocao: obj.em_promocao,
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
      NotifyError('Erro ao alterar status da categoria, tente novamente.')
      return err
    }
  }

  /**
   * @summary Cria uma nova categoria
   * @param {*} modal
   * @returns boolean
   */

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
    console.log(value)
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
   */
  async function removerCategoria(id) {
    console.log(id, 'ID EXCLUSÃO')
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

  /**
   * @summary Limpa o estado da categoria quando o modal é fechado
   */

  function clearCategoriaState() {
    inputsCategoria.value = {
      tituloCategoria: '',
      status: false,
      em_promocao: false,
    }
  }

  /**
   * @summary reorganiza as categorias pelo drag and drop
   * @param {number} id ID da categoria
   */
  async function reorderCategory(id, novaOrdem) {
    try {
      const { data } = await api.patch(`${URLS.ordem_cardapio}${id}/`, {
        ordem: novaOrdem,
      })
      return data
    } catch (e) {
      console.log(e)
    }
  }

  async function sendActualOrderCategory(url, dataObj) {
    try {
      const { data } = await api.post(`${url}`, dataObj)
    } catch (err) {
      NotifyError(`Erro ao enviar a ordem das categorias: ${err}`)
    }
  }

  return {
    categorias,
    categoriaSelecionada,
    novaCategoria,
    handleCategoria,
    setCategoriaSelecionada,
    setCategoriaEditada,
    getCategorias,
    getItemCategoria,
    setCategorias,
    changeStatusCategoria,
    removerCategoria,
    inputsCategoria,
    editarCategoria,
    itemCategoria,
    primeiraOpcaoSelect,
    reorderCategory,
    sendActualOrderCategory,
  }
})
