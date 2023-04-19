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
      <ItemDetalhesPedido v-for="item in itemPedidos " :key="item.id" :titulo_produto="item.titulo_produto"  
      :valor_produto="item.valor_produto" :id="item.id"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'
import ItemDetalhesPedido from 'src/components/PedidosCliente/ItemDetalhePedido.vue'

const num_pedido = ref(123456789)

const itemPedidos = ref([
  {
    id: 0,
    titulo_produto: '3x Estrogonoff de frango com arroz e batata a dorê!',
    valor_produto: 128.5,
  },
  {
    id: 1,
    titulo_produto: '3x Estrogonoff de frango com arroz e batata a dorê!',
    valor_produto: 128.5,
  },
  {
    id: 2,
    titulo_produto: '3x Estrogonoff de frango com arroz e batata a dorê!',
    valor_produto: 128.5,
  }
])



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
