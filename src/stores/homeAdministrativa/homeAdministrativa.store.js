import { defineStore, storeToRefs } from 'pinia'
import { ref, onMounted, computed } from 'vue'
import { api } from 'src/boot/axios'
import { data } from 'autoprefixer'
import { Notify } from 'quasar'
import GLOBAL from 'src/utils/GLOBAL'

export const useHomeAdministrativaStore = defineStore(
  'homeAdministrativaStore',
  () => {
    const { URLS } = api.defaults
    const pedidosHoje = ref(null)
    const pedidosMes = ref(null)


    const dadosHome = ref({
      pedidosHoje: null,
      pedidosMes: null,
      ticketMedioHoje: null,
      ticketMedioMes: null,
    })

    async function getTicketsHoje() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_dia/`)
        dadosHome.value.ticketMedioHoje = data
        return data
      } catch (err) {
        return err
      }
    }

    async function getTicketsMes() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_mes/`)
        dadosHome.value.ticketMedioMes = data[0]
        return data
      } catch (err) {
        return err
      }
    }

    const getPedidosMes = async () => {
      try {
        const { data } = await api.get(`${URLS.pedidos}pedidos_do_mes/`)
        dadosHome.value.pedidosMes = data[0]
        return data
      } catch (err) {
        return err
      }
    }

    return { dadosHome, getTicketsHoje, getTicketsMes, getPedidosMes }
  }
)
