<template>
  <div class="gestor-pedidos-page-container ">
    <div class="main-container">
      <div class="gestor-pedidos-wrapper" style="min-height: 80vh;">
        <section class="section-card col-1">
          <div class="section-card-titulo" v-show="$q.screen.gt.md">
            <q-icon
              size="1.5rem"
              name="svguse:/icons.svg#icon-menu-restaurant"
            ></q-icon>
            <h1 class="text-title-3 titulo">Lista de pedidos</h1>
          </div>
          <q-list class="mt-24">
            <CardItemPedido v-for="pedido in pedidos" :pedido="pedido" :key="pedido.id" />
          </q-list>
        </section>
        <section class="section-card col-2" v-if="$q.screen.gt.sm">
          <div class="section-card-titulo">
            <q-icon
              size="1.5rem"
              name="svguse:/icons.svg#icon-search-text-loupe"
            ></q-icon>
            <h1 class="text-title-3 titulo">Detalhes do pedido</h1>
          </div>
          <PedidoDetalhes />
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref,onMounted,provide } from 'vue'
import { storeToRefs } from 'pinia';
import BaseCard from 'components/Card/BaseCard.vue'
import CardItemPedido from 'components/GestorPedidos/CardItemPedido.vue'
import PedidoDetalhes from 'components/GestorPedidos/PedidoDetalhes.vue';
import { useGestorPedidosStore } from 'stores/gestorPedidos/gestorPedidos.store';

const { pedidos } = storeToRefs(useGestorPedidosStore())

const {getPedidos} = useGestorPedidosStore();

provide('pedidos', pedidos)


onMounted(async () => {
  await getPedidos();
});
</script>

<style lang="sass" scoped>

body
  --top-size-gestor-pedidos: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.gestor-pedidos-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  padding-top: 3rem
  @media (max-width: 1023px)
    padding-top: 1.25rem
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))

.gestor-pedidos-wrapper
  display: grid
  grid-template-columns: 1fr 1fr
  grid-gap: 1rem
  @media (max-width: 1023px)
    grid-template-columns: 1fr
    grid-gap: 0

  .section-card
    padding: 1.5rem
    background: rgb(var(--white))
    border: 1px solid rgba(var(--neutral-30))
    border-radius: 6px
    box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.06)
    &.col-1
      @media (max-width: 1023px)
        background: transparent
        border: none
        box-shadow: none
        padding: 0
 
    &-titulo
      display: flex
      align-items: center



</style>
