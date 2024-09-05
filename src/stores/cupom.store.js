import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref } from 'vue'
import { NotifyError, NotifySucess } from 'boot/Notify'

const { URLS } = api.defaults

export const useCupomStore = defineStore('cupomStore', () => {
  const loading = ref({
    inicial: false,
    cupons: false,
  })
  const inputsCupom = ref({
    nome: '',
    descricao: '',
    porcentagem: '',
    cod_cupom: '',
    validado_ate: '',
    valor_fixo: true,
  })
  const inputsCupomEdit = ref({
    nome: '',
    descricao: '',
    porcentagem: '',
    cod_cupom: '',
    validado_ate: '',
    valor_fixo: true,
  })

  const errorsObj = ref(null)

  const cupons = ref(null)

  const cupomEdit = ref(null)

  const setCupons = (cuponsArr) => {
    cupons.value = cuponsArr
  }

  const setCupomEdit = (cupom) => {
    cupomEdit.value = cupom
  }

  const getCupons = async (idRestaurante) => {
    try {
      const { data } = await api.get(
        `${URLS.cupom}?restaurante=${idRestaurante}`
      )
      setCupons(data.results)
      return data
    } catch (err) {
      NotifyError('Erro ao buscar cupons', err)
      console.log(err)
    }
  }

  const getCupom = async (idCupom) => {
    try {
      const { data } = await api.get(`${URLS.cupom}${idCupom}/`)
      setCupomEdit(data)
      return data
    } catch (err) {
      NotifyError('Erro ao buscar cupom', err)
      console.log(err)
    }
  }

  const salvarCupom = async (cupom, idRestaurante) => {
    try {
      const response = await api.post(`${URLS.cupom}`, {
        nome: cupom.nome,
        descricao: cupom.descricao,
        porcentagem: cupom.porcentagem.replaceAll(',', '.'),
        cod_cupom: cupom.cod_cupom,
        validado_ate: cupom.validado_ate,
        restaurante: idRestaurante,
        valor_fixo: cupom.valor_fixo,
      })

      console.log('ress', response);

      if (!response.data.success) {
        NotifyError(`Erro ao salvar: ${response.data.error}`)
        return response.data
      }

      NotifySucess('Cupom salvo com sucesso!')

      return response
    } catch (err) {
      NotifyError('Erro ao salvar cupom', err)
      console.log(err)
    }
  }

  const editCupom = async (cupom, idCupom) => {
    try {
      const response = await api.patch(`${URLS.cupom}${idCupom}/`, cupom)
      // if (!response.data.success) {
      //   NotifyError(`Erro ao salvar: ${response.data.error}`)
      //   return response.data
      // }

      NotifySucess('Cupom editado com sucesso!')
      return response
    } catch (err) {
      NotifyError('Erro ao editar cupom', err)
      console.log(err)
    }
  }

  const deleteCupom = async (idCupom) => {
    try {
      const { data } = await api.delete(`${URLS.cupom}${idCupom}/`)
      return data
    } catch (err) {
      NotifyError('Erro ao deletar cupom', err)
      console.log(err)
    }
  }

  const clearInputsCupom = () => {
    inputsCupom.value = {
      nome: '',
      descricao: '',
      porcentagem: '',
      cod_cupom: '',
      validado_ate: '',
    }
  }

  return {
    inputsCupom,
    salvarCupom,
    loading,
    cupons,
    getCupons,
    getCupom,
    cupomEdit,
    deleteCupom,
    editCupom,
    clearInputsCupom,
    inputsCupomEdit,
  }
})
