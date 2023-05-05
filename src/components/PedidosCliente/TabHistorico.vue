<template>
  <ItemPedidoCliente
    v-for="pedido in pedidos"
    :key="pedido.id"
    :mes_ano="pedido.mes_ano"
    :quantidade_pedidos="pedido.pedidos_mes.length"
    :pedidos_mes="pedido.pedidos_mes"
    @openModalPedidoCliente="handleModalPedidoCliente"
  />
  <NaoEncontrado
    v-if="!pedidos.length"
    :icon="'icon-bag-shopping-cross-delete'"
    text="Nenhum pedido disponível"
  >
    <div class="btn-container mt-32 flex justify-center">
      <OButton size="md" secondary type="button" >
        <span class="text-paragraph-3 !font-normal">
          Adicionar à sacola novamente
        </span>
      </OButton>
    </div>
  </NaoEncontrado>
</template>

<script setup>
import { ref, inject } from 'vue'
import ItemPedidoCliente from 'src/components/PedidosCliente/ItemPedidoCliente.vue'
import NaoEncontrado from 'src/components/NaoEncontrado/NaoEncontrado.vue'
import OButton from 'src/components/Button/OButton.vue';

const { modalPedidoCliente } = inject('modalPedidoCliente')

const pedidos = inject('pedidos')

function handleModalPedidoCliente(id) {
  console.log(id)
  modalPedidoCliente.open()
}
</script>

<style lang="scss" scoped></style>
