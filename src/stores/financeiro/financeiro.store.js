import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { set } from 'date-fns'
import { NotifyError } from 'boot/Notify'

export const useFinanceiroStore = defineStore('financeiroStore', () => {
  const { URLS } = api.defaults
  const temRepasse = ref(false)
  const meses = ref([])
  const dadosTabela = ref([])
  const mesAtual = ref(null)

  async function getMeses() {
    try {
      const { data } = await api.get(`${URLS.pedidos}select_data/`)
      setMeses(data)
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter meses', err)
    }
  }

  async function getTabelaPorDia(mesano) {
    console.log(mesano, 'mesano')
    try {
      const { data } = await api.post(
        `${URLS.pagamentos}financeiro_tabela_por_dia/`,
        {
          mesano,
        }
      )
      console.log(data, 'data')
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter tabela por dia', err)
    }
  }

  async function setMeses(value) {
    meses.value = value
  }

  return { temRepasse, getMeses, meses, dadosTabela, mesAtual, getTabelaPorDia }
})
