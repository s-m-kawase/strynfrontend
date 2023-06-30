import { defineStore } from 'pinia'
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'
import { NotifyError } from 'boot/Notify'
import { format, parse } from 'date-fns'
import { da } from 'date-fns/locale'

export const useFinanceiroStore = defineStore('financeiroStore', () => {
  const { URLS } = api.defaults
  const temRepasse = ref(false)
  const meses = ref([])
  const dadosTabela = ref([])
  const dadosTabelaPorDia = ref([])
  const mesAtual = ref(null)
  const totalVendas = ref(null)

  async function getMeses() {
    try {
      const { data } = await api.get(`${URLS.pedidos}select_data/`)
      setMeses(data)
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter meses', err)
    }
  }

  async function getTabelaFinanceiro(mesano) {
    try {
      const { data } = await api.post(`${URLS.pagamentos}financeiro_tabela/`, {
        mesano,
      })
      setDadosTabela(data)
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter dados da tabela', err)
    }
  }

  async function getTabelaFinanceiroPorDia(dia) {
    try {
      const { data } = await api.post(
        `${URLS.pagamentos}financeiro_tabela_por_dia/`,
        {
          data: dia,
        }
      )
      setDadosTabelaPorDia(data)
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter tabela por dia', err)
    }
  }

  async function getTotalVendas(mesano) {
    try {
      const { data } = await api.post(
        `${URLS.pagamentos}financeiro_total_de_venda/`,
        {
          mesano,
        }
      )
      setTotalVendas(data)
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter total de vendas', err)
    }
  }

  async function setMeses(value) {
    meses.value = value
  }

  async function setDadosTabela(value) {
    dadosTabela.value = value
  }

  async function setDadosTabelaPorDia(value) {
    dadosTabelaPorDia.value = value
  }

  async function setTotalVendas(value) {
    totalVendas.value = value[0].total_de_vendas
  }

  return {
    temRepasse,
    getMeses,
    meses,
    dadosTabela,
    dadosTabelaPorDia,
    mesAtual,
    getTabelaFinanceiro,
    getTabelaFinanceiroPorDia,
    getTotalVendas,
    totalVendas,
  }
})
