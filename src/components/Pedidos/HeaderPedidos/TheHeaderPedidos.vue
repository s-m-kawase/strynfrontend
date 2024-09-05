<template>
  <div class="bg-white p-24">
    <div class="flex items-center justify-between">
      <div class="col-1">
        <div class="flex items-center">
          <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-menu-restaurant"
          ></q-icon>
          <h1 class="text-title-2 titulo">Pedidos</h1>
        </div>
        <p class="subtitulo text-title-6 mt-6">
          Veja os pedidos que a sua loja recebeu na Stryn.
        </p>
      </div>
    </div>
    <the-filtro-pedidos @exportar="$emit('exportar')" @buscar-pedidos="$emit('buscar-pedidos')" @limpar-filtros="$emit('limpar-filtros')"  />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import TheFiltroPedidos from './TheFiltroPedidos.vue'
</script>

<style lang="sass">
.q-table__bottom
  justify-content: center
  font-size: .75rem
  font-weight: 300
.botao-adicionar
  .q-btn__content
    font-size: 1.5rem
</style>
