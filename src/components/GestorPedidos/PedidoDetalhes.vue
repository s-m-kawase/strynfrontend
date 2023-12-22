<template>
  <q-card-actions class="mt-24 justify-end !px-0" v-if="log">
    <OButton
      v-if="showCancelButton"
      size="lg"
      class="flex-1"
      cancel
      @click="$emit('alterar-status', pedidoDetalhe.id, 'Cancelado')"
      >
      Cancelar pedido
    </OButton
    >
    <OButton
      v-if="showButtonAccept"
      size="lg"
      class="flex-1"
      primary
      @click="$emit('alterar-status', pedidoDetalhe.id, 'Pago')"
      >Aceitar pedido</OButton>
    <!-- <OButton
      v-if="showButtonConfirmPayment"
      size="lg"
      class="flex-1"
      primary
      @click="$emit('alterar-status', pedidoDetalhe.id, 'Pago')"
      >Confirmar Pagamento</OButton
    > -->
  </q-card-actions>
  <CardDadosPedido
    class="mt-12"
    :num_pedido="pedidoDetalhe.id"
    :status_pedido="pedidoDetalhe.status_pedido"
    :horario_pedido="pedidoDetalhe.cliente_read.horario_pedido"
  />
  <CardDadosCliente
    class="mt-12"
    :cliente="pedidoDetalhe.cliente_read.cliente"
    :nome_cliente="pedidoDetalhe.nome_cliente"
    :email_cliente="pedidoDetalhe.email_cliente"
    
  />
  <q-card flat class="card-mesa mt-12">
    <h3 class="text-neutral-75 text-paragraph-4">Nº da mesa</h3>
    <p class="text-paragraph-1 text-neutral-100">
      {{ pedidoDetalhe.numero_mesa ? pedidoDetalhe.numero_mesa : '-' }}
    </p>
  </q-card>
  <CardTabelaItensPedido
    class="mt-12"
    v-if="pedidoDetalhe.itens_read.length"
    :itens_pedido="pedidoDetalhe.itens_read"
  />
  <CardResumoValores
    class="mt-12"
    :total="pedidoDetalhe.total"
    :subtotal="pedidoDetalhe.subtotal"
    :cupom="pedidoDetalhe.cupom"
    :taxa_atendimento="pedidoDetalhe.taxa_de_atendimento"

    
  />
  <CardPagamento class="mt-12" :forma_pagamento="pedidoDetalhe.pagamentos_read[0]?.pagamento"  />
</template>

<script setup>
import { computed } from 'vue'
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

const emits = defineEmits(['alterar-status'])

const showButtonAccept = computed(() => {
  const status = [
    'Aguardando Pagamento Mesa',
    'Aguardando Confirmação'
  ]
  console.log('detalhess', props.pedidoDetalhe);
  if (status.includes(props.pedidoDetalhe.status_pedido)) {
    return true
  }
  return false
})

const log = computed(() => {
  console.log('detalhess', props.pedidoDetalhe);
  console.log('showButtonAccept', showButtonAccept.value);
  console.log('showCancelButton', showCancelButton.value);

  return true
})

const showCancelButton = computed(() => {
  const status = [
    'Pago',
    'Aguardando Pagamento Mesa',
    'Aguardando Confirmação',
    'Aguardando Preparo',
    'Em preparo',
  ]

  if (status.includes(props.pedidoDetalhe.status_pedido)) {
    return true
  }
  return false
})

// const showButtonConfirmPayment = computed(() => {
//   if (
//     ['Pago'].includes(props.pedidoDetalhe.status_pedido)
//   ) {
//     return true
//   }
//   return false
// })

const hasButtonToShow = computed(() => {
  if (
    showButtonAccept.value ||
    showCancelButton.value 
  ) {
    return true
  }
  return false
})
</script>

<style lang="sass" scoped>

.card-mesa
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  padding: .75rem
</style>
