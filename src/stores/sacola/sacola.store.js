import { api } from 'src/boot/axios'
import { ref, computed } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

export const useSacolaStore = defineStore('sacolaStore', () => {
  const { URLS } = api.defaults
  const sacola = ref([])
  const isLoading = ref(false)
  const { idPedido } = storeToRefs(usePedidosClientesStore())
  const { novoPedido, novoItemPedido, getPedidoAtual, editarItemPedido } =
    usePedidosClientesStore()

  const itemSacola = ref({
    id: null,
    price_data: {
      currency: 'brl',
      product_data: {
        name: '',
        image: null,
      },
      unit_amount: null,
    },
    observacao: '',
    quantity: 1,
  })

  /**
   * @description checa se tem itens na sacola
   */

  const temItensNaSacola = computed(() => {
    if (sacola.value.length > 0) {
      return true
    }
    return false
  })

  const saveinLocalStorage = (sacolaArr) => {
    localStorage.setItem('sacola', JSON.stringify(sacolaArr))
  }

  const retrieveFromLocalStorage = () => {
    const sacolaArr = localStorage.getItem('sacola')
    console.log(sacolaArr, 'sacolaArr')
    if (sacolaArr) {
      sacola.value = JSON.parse(sacolaArr)
      console.log(sacola.value, 'sacola')
    }
  }

  /**
   * @description adiciona item na sacola e checa se já existe o item na sacola
   * @description se tiver o item na sacola, soma a quantidade
   * @param {Object} produto
   */

  const setSacola = async (produto) => {
    const existingItem = sacola.value.find((item) => item.id === produto.id)
    if (existingItem) {
      existingItem.quantity += produto.quantity
      await editarItemPedido(produto)
      await getPedidoAtual(idPedido.value)
    } else {
      const isFirstItem = sacola.value.length === 0
      sacola.value.push(produto)
      if (isFirstItem) {
        await novoPedido()
      }
      await novoItemPedido(produto)
      await getPedidoAtual(idPedido.value)
    }
    resetItemSacola()
  }

  /**
   * @description reseta o item da sacola
   */
  function resetItemSacola() {
    itemSacola.value = {
      id: null,
      price_data: {
        currency: 'brl',
        product_data: {
          name: '',
          image: null,
        },
        unit_amount: null,
      },
      observacao: '',
      quantity: 1,
    }
  }

  /**
   * @description calcula o valor final da sacola
   */

  const valor_final = computed(() => {
    return sacola.value.reduce((acc, item) => {
      return acc + item.price_data.unit_amount
    }, 0)
  })

  return {
    sacola,
    setSacola,
    itemSacola,
    temItensNaSacola,
    valor_final,
    retrieveFromLocalStorage,
  }
})
