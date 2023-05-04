<template>
  <div class="gestor-pedidos-page-container pt-48">
    <div class="main-container">
      <div class="grid grid-cols-2 gap-16">
        <base-card>
          <div class="flex items-center">
            <q-icon
              size="1.5rem"
              name="svguse:/icons.svg#icon-menu-restaurant"
            ></q-icon>
            <h1 class="text-title-3 titulo">Lista de pedidos</h1>
          </div>
          <q-list class="mt-24">
              <CardItemPedido v-for="n in 5" :key="n" />
    
          </q-list>
        </base-card>
        <base-card>
          <div class="flex items-center">
            <q-icon
              size="1.5rem"
              name="svguse:/icons.svg#icon-menu-restaurant"
            ></q-icon>
            <h1 class="text-title-3 titulo">Detalhes do pedido</h1>
          </div>
          <q-card-actions class="mt-24 justify-end">
          <OButton size="lg" class="flex-1" secondary @click="closeModal">Recusar pedido</OButton>
          <OButton size="lg" class="flex-1" primary type="submit">Aceitar pedido</OButton>
        </q-card-actions>
        </base-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseCard from 'components/Card/BaseCard.vue'
import CardItemPedido from 'components/GestorPedidos/CardItemPedido.vue'
import OButton from 'components/Button/OButton.vue';
import {ref} from 'vue';

</script>

<style lang="sass" scoped>

body
  --top-size-gestor-pedidos: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.gestor-pedidos-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))

  

</style>
