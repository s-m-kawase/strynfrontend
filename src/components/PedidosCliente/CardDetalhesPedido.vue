<template>
  <div class="card-detalhes-pedido border border-neutral-30">
    <div
      class="card-detalhes-pedido-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Detalhes do pedido</h3>
      <p class="text-neutral-75 text-paragraph-3">
        Pedido n° <span>{{ num_pedido }}</span>
      </p>
    </div>
    <div class="card-detalhes-pedido-content">
      <ItemDetalhePedido v-for="item in item_pedidos " :key="item.id" :titulo_produto="item.item"  
      :valor_produto="item.preco_total" :id="item.id" :quantidade_produto="item.quantidade" :foto_produto="item.foto_item"/>
      
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'
import ItemDetalhePedido from 'src/components/PedidosCliente/ItemDetalhePedido.vue'



const props = defineProps({
  item_pedidos: {
    type: Array,
    default: () => [],
    required: true
  },
  num_pedido: {
    type: [String, Number],

  },
})


</script>

<style lang="sass" scoped>
.card-detalhes-pedido
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  .card-detalhes-pedido-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  .card-detalhes-pedido-content
    padding: .75rem
</style>
