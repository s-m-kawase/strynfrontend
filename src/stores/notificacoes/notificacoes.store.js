import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
import { ref, computed } from 'vue'

export const useNotificacoesStore = defineStore('notificacoesStore', () => {
  const { URLS } = api.defaults
  const notificacoes = ref([
    {
      id: 1,
      tipo_notificacao: 'Cupom de desconto',
      descricao_notificacao: 'Cupom disponível com 30% de desconto à vista.',
      icone_notificacao: 'icon-shopping-bag-percent',
      tempo_notificacao: '1 min',
    },
    {
      id: 2,
      tipo_notificacao: 'Cupom de desconto',
      descricao_notificacao: 'Cupom disponível com 20% de desconto à vista.',
      icone_notificacao: 'icon-shopping-bag-percent',
      tempo_notificacao: '5s',
    },
  ])

  return {
    notificacoes,
  }
})
