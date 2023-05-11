<template>
  <q-card-actions class="mt-24 justify-end !px-0">
    <OButton size="lg" class="flex-1" cancel @click="closeModal"
      >Recusar pedido</OButton
    >
    <OButton size="lg" class="flex-1" primary type="submit"
      >Aceitar pedido</OButton
    >
  </q-card-actions>
  <CardDadosPedido class="mt-12" :num_pedido="pedidoDetalhe.id" :status_pedido="pedidoDetalhe.status_pedido" :horario_pedido="pedidoDetalhe.cliente_read.horario_pedido"  />
  <CardDadosCliente class="mt-12" :cliente="pedidoDetalhe.cliente_read.cliente" />
  <q-card flat class="card-mesa mt-12">
    <h3 class="text-neutral-75 text-paragraph-4">Nº da mesa</h3>
    <p class="text-paragraph-1 text-neutral-100">{{pedidoDetalhe.numero_mesa}}</p>
  </q-card>
  <CardTabelaItensPedido class="mt-12" v-if="pedidoDetalhe.itens_read.length"  :itens_pedido="pedidoDetalhe.itens_read" />
  <CardResumoValores class="mt-12" />
  <CardPagamento class="mt-12" />

</template>



<script setup>
import CardResumoValores from 'components/Card/CardResumoValores.vue'
import CardPagamento from 'components/Card/CardPagamento.vue'
import CardDadosCliente from 'components/GestorPedidos/CardDadosCliente.vue'
import OButton from 'components/Button/OButton.vue'
import CardDadosPedido from 'components/GestorPedidos/CardDadosPedido.vue'
import CardTabelaItensPedido from 'components/GestorPedidos/CardTabelaItensPedido.vue'

const props = defineProps({
  pedidoDetalhe: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="sass" scoped>

.card-mesa
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  padding: .75rem
</style>
