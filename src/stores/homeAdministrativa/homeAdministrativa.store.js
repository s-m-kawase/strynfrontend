import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { Notify } from 'quasar'
import GLOBAL from 'src/utils/GLOBAL'
import { NotifyError } from 'boot/Notify'

export const useHomeAdministrativaStore = defineStore(
  'homeAdministrativaStore',
  () => {
    const { URLS } = api.defaults

    const dadosHome = ref({
      pedidosHoje: null,
      pedidosMes: null,
      ticketMedioHoje: null,
      ticketMedioMes: null,
      periodosPorDia: [],
      pedidosPorMes: [],
      pedidosPorHorario: [],
    })

    async function getTicketsHoje() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_dia/`)
        dadosHome.value.ticketMedioHoje = data[0].ticket_medio
        return data
      } catch (err) {
        NotifyError('erro ao obter ticket médio do dia')
        return err
      }
    }

    async function getTicketsMes() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_mes/`)
        dadosHome.value.ticketMedioMes = data[0].ticket_medio
        return data
      } catch (err) {
        NotifyError('Erro ao obter ticket médio do mês')
        return err
      }
    }

    async function getPedidosMes() {
      try {
        const { data } = await api.get(`${URLS.pedidos}pedido_do_mes/`)
        dadosHome.value.pedidosMes = data[0]
        return data
      } catch (err) {
        NotifyError('Erro ao obter pedidos do mês')
        return err
      }
    }

    async function getPedidosHoje() {
      try {
        const { data } = await api.get(`${URLS.pedidos}pedidos_do_dia/`)
        dadosHome.value.pedidosHoje = data[0]
        return data
      } catch (err) {
        NotifyError('Erro ao obter pedidos do dia')
        return err
      }
    }

    async function getPeriodosPorDia() {
      try {
        const { data } = await api.get(`${URLS.pedidos}periodos_por_dia/`)
        dadosHome.value.periodosPorDia = data
        return data
      } catch (err) {
        NotifyError('Erro ao obter pedidos por dia')
        return err
      }
    }

    async function pedidosPorHorario() {
      try {
        const { data } = await api.get(`${URLS.pedidos}pedidos_por_horario/`)
        dadosHome.value.pedidosPorHorario = data
        return data
      } catch (err) {
        NotifyError('Erro ao obter pedidos por dia')
      }
    }

    async function pegarDadosHome() {
      try {
        // Ao mesmo tempo, aguarda a conclusão de todas as chamadas assíncronas
        await Promise.all([
          getTicketsHoje(),
          getTicketsMes(),
          getPedidosMes(),
          getPedidosHoje(),
          getPeriodosPorDia(),
          pedidosPorHorario(),
        ])
      } catch (error) {
        console.error('Ocorreu um erro ao obter os dados:', error)
      }
    }

    return { dadosHome, pegarDadosHome }
  }
)
