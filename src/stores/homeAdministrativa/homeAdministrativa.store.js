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
    const ticketMedioHoje = ref(null)
    const ticketMedioMes = ref(null)

    async function getTicketsHoje() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_dia/`)
        ticketMedioHoje.value = data
        return data
      } catch (err) {
        return err
      }
    }

    async function getTicketsMes() {
      try {
        const { data } = await api.get(`${URLS.pagamentos}ticket_medio_do_mes/`)
        ticketMedioMes.value = data
        return data
      } catch (err) {
        return err
      }
    }

    return { ticketMedioHoje, ticketMedioMes, getTicketsHoje, getTicketsMes }
  }
)
