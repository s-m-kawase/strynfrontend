<template>
  <template v-if="!isLoading && temHistoricoPedidos">
    <ItemPedidoCliente
      v-for="(pedidos, mes) in pedidosPorMes"
      :key="mes"
      :mes_ano="obterNomeMes(mes)"
      :pedidos_mes="pedidos"
      :quantidade_pedidos="pedidos.length"
      @openModalPedidoCliente="handleModalPedidoCliente"
    />
  </template>

  <NaoEncontrado
    v-else-if="!isLoading && !temHistoricoPedidos"
    :icon="'icon-bag-shopping-cross-delete'"
    text="Nenhum pedido disponível"
  >
    <div class="btn-container mt-32 flex justify-center">
      <router-link :to="{name: 'cardapio-cliente',  params: $route.params }" >
        <OButton size="md" secondary type="button">
          <span class="text-paragraph-3 !font-normal">
            Ver cardápio completo
          </span>
        </OButton>
      </router-link>
    </div>
  </NaoEncontrado>
</template>

<script setup>
import { ref, inject, computed, onMounted } from 'vue'
import ItemPedidoCliente from 'src/components/PedidosCliente/ItemPedidoCliente.vue'
import NaoEncontrado from 'src/components/NaoEncontrado/NaoEncontrado.vue'
import OButton from 'src/components/Button/OButton.vue'

import { format } from 'date-fns'
import ptBR from 'date-fns/locale/pt-BR'
import { storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'

const { modalPedidoCliente } = inject('modalPedidoCliente')

const { getPedidosCliente} = usePedidosClientesStore()

const props = defineProps({
  pedidosCliente: {
    type: Array,
    default: () => [],
  },
  pedidosPorMes: {
    type: Object,
    default: () => {},
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
})

const obterNomeMes = (mes) => {
  const dataAtual = new Date()
  const dataMes = new Date(dataAtual.getFullYear(), mes, 1)
  const nomeMes = format(dataMes, 'LLLL', { locale: ptBR })

  return nomeMes
}

async function handleModalPedidoCliente(id) {
  if (!id) return
  await modalPedidoCliente.open({ id })
}

const temHistoricoPedidos = computed(() => {
  return Object.keys(props.pedidosPorMes).length > 0
})


onMounted(async () => {
  await getPedidosCliente()
})
</script>

<style lang="scss" scoped></style>
