<template>
  <q-card-actions class="mt-24 justify-end">
    <OButton size="lg" class="flex-1" secondary @click="closeModal"
      >Recusar pedido</OButton
    >
    <OButton size="lg" class="flex-1" primary type="submit"
      >Aceitar pedido</OButton
    >
  </q-card-actions>
  <CardCliente class="mt-12" />
  <CardResumoValores class="mt-12" />
  <CardPagamento class="mt-12" />
</template>

<script setup>
import CardResumoValores from 'components/Card/CardResumoValores.vue'
import CardPagamento from 'components/Card/CardPagamento.vue'
import CardCliente from 'components/GestorPedidos/CardCliente.vue'
import OButton from 'components/Button/OButton.vue'


</script>
