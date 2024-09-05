import { defineStore } from 'pinia'
import { ref, onMounted, computed } from 'vue'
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
  const quantidadeVendasDoMes = ref(null)
  const ticketMedioIndicador = ref(null)
  const isLoading = ref(false)

  const mesesCorreto = [
    {
      January: 'Janeiro',
    },
    {
      February: 'Fevereiro',
    },
    {
      March: 'Março',
    },
    {
      April: 'Abril',
    },
    {
      May: 'Maio',
    },
    {
      June: 'Junho',
    },
    {
      July: 'Julho',
    },
    {
      August: 'Agosto',
    },
    {
      September: 'Setembro',
    },
    {
      October: 'Outubro',
    },
    {
      November: 'Novembro',
    },
    {
      December: 'Dezembro',
    },
  ]

  
const mesesArr = computed(() => {
  const placeholder = {
    id: 0,
    periodo: 'Selecione um período',
    nome_correto: 'Selecione um período',
  }
  const mapMeses = meses.value.map((mes) => {
    const regex = /([A-Za-z]+)(\d+)/;
    const match = mes.to_char.match(regex);
    let month;
    let year;
    if(match){
      month = match[1];
      year = match[2];
      const mesCorreto = mesesCorreto.find((mes) => mes[month])
      return {
        id: crypto.randomUUID(),
        periodo: mes.to_char,
        nome_correto: `${mesCorreto[month]} - ${year}`
      }
    }
    return {
      id: crypto.randomUUID(),
      periodo: mes.to_char,
      nome_correto: mes.to_char
    }
  })

  const arr = [placeholder, ...mapMeses]

  return arr
})

  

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

  async function getQuantidadeDeVendasMes(mesano) {
    try {
      const { data } = await api.post(
        `${URLS.pagamentos}financeiro_quantidade_venda_mes/`,
        {
          mesano,
        }
      )

      setQuantidadeVendasDoMes(data)
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter quantidade de vendas', err)
    }
  }


  async function getTicketMedioIndicativo(mesano, id) {
    try {
      const { data } = await api.post(
        `${URLS.pagamentos}financeiro_tickt_indicador/`,
        {
          mesano,
          restaurante_id: id
        }
      )

      setTicketMedioIndicador(data)
      return data
    } catch (err) {
      console.log(err)
      NotifyError('Erro ao obter quantidade de vendas', err)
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

  async function setQuantidadeVendasDoMes(value) {
    quantidadeVendasDoMes.value = value[0].numero_de_vendas
  }

  async function setTicketMedioIndicador(value) {
    ticketMedioIndicador.value = value[0].ticket_medio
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
    getQuantidadeDeVendasMes,
    getTicketMedioIndicativo,
    getTotalVendas,
    totalVendas,
    quantidadeVendasDoMes,
    ticketMedioIndicador,
    mesesCorreto,
    mesesArr,
  }
})
