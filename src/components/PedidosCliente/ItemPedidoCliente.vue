<template>
  <div class="item-pedido">
    <div class="flex justify-between">
    <p class="text-neutral-100 text-title-6">{{ dia_semana }}</p>
    <p class="text-neutral-100 text-paragraph-3">{{ quantidade_pedidos }} {{pedidosTexto}}</p>
    </div>
    <CardPedido class="mt-12" dia_semana="Segunda-feira" data="01/01/2021" horario="12:00" num_pedido="000000" />
  </div>
  
</template>

<script setup>
import { ref, computed } from 'vue'
import CardPedido from 'src/components/PedidosCliente/CardPedido.vue';

const props = defineProps({
  dia_semana: {
    type: String,
    default: 'Segunda-feira'
  },
  quantidade_pedidos: {
    type: String,
    default: '1'
  }
})


const pedidosTexto  = computed(() => {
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
