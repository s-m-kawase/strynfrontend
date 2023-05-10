<template>
  <q-card-actions class="mt-24 justify-end !px-0">
    <OButton size="lg" class="flex-1" cancel @click="closeModal"
      >Recusar pedido</OButton
    >
    <OButton size="lg" class="flex-1" primary type="submit"
      >Aceitar pedido</OButton
    >
  </q-card-actions>
  <CardDadosPedido class="mt-12" />
  <CardDadosCliente class="mt-12" />
  <q-card flat class="card-mesa mt-12">
    <h3 class="text-neutral-75 text-paragraph-4">Nº da mesa</h3>
    <p class="text-paragraph-1 text-neutral-100">01</p>
  </q-card>
  <CardTabelaItensPedido class="mt-12" />
  <CardResumoValores class="mt-12" />
  <CardPagamento class="mt-12" />
  <q-inner-loading :showing="false">
    <q-spinner color="primary" size="5rem" :thickness="3" />
  </q-inner-loading>
</template>

<script setup>
import CardResumoValores from 'components/Card/CardResumoValores.vue'
import CardPagamento from 'components/Card/CardPagamento.vue'
import CardDadosCliente from 'components/GestorPedidos/CardDadosCliente.vue'
import OButton from 'components/Button/OButton.vue'
import CardDadosPedido from 'components/GestorPedidos/CardDadosPedido.vue'
import CardTabelaItensPedido from 'components/GestorPedidos/CardTabelaItensPedido.vue'
</script>

<style lang="sass" scoped>

.card-mesa
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  padding: .75rem
</style>
