<template>
  <div class="item-pedido">
    <div class="flex justify-between">
      <p class="text-neutral-100 text-title-6">{{ mes_ano }}</p>
      <p class="text-neutral-100 text-paragraph-3">
        {{ quantidade_pedidos }} {{ pedidosTexto }}
      </p>
    </div>
    <CardPedido
      class="mt-12"
      v-for="pedido_mes in pedidos_mes"
      :key="pedido_mes.id"
      :id="pedido_mes.id"
      :dia_semana="pedido_mes.dia_semana"
      :data="pedido_mes.data"
      :horario="pedido_mes.horario"
      :num_pedido="pedido_mes.num_pedido"
      @openModalPedidoCliente="$emit('openModalPedidoCliente')"
    />
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import CardPedido from 'src/components/PedidosCliente/CardPedido.vue'

const props = defineProps({
  mes_ano: {
    type: String,
  },
  quantidade_pedidos: {
    type: [String, Number],
  },
  pedidos_mes: {
    type: Array,
    default: () => [],
  },
})

const pedidosTexto = computed(() => {
  return props.quantidade_pedidos > 1 ? 'Pedidos' : 'Pedido'
})

</script>

<style lang="sass" scoped>

.item-pedido
  background-color: rgba(var(--white), 1)
  padding: 1.25rem
  .card-pedido
    margin-top: 12px
    &:first-child
      margin-top: 0
</style>
